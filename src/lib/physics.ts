import type { CommutationMode, Faults, TimeScale } from "../types";

export const POLE_PAIRS = 7;
export const COMMUTATION_STEPS = [
  { a: 1, b: -1, c: 0 },
  { a: 1, b: 0, c: -1 },
  { a: 0, b: 1, c: -1 },
  { a: -1, b: 1, c: 0 },
  { a: -1, b: 0, c: 1 },
  { a: 0, b: -1, c: 1 },
] as const;

export function scaleMultiplier(scale: TimeScale) {
  return scale === "Live" ? 1 : scale === "0.25x" ? 0.25 : 0.05;
}

export function getStep(time: number, throttle: number, offset = 0) {
  const cycle = time * (0.7 + throttle * 5.8);
  return ((Math.floor(cycle) + offset) % 6 + 6) % 6;
}

export function phaseValue(
  phase: number,
  angle: number,
  mode: CommutationMode,
  step: number,
) {
  const phaseAngle = angle + phase * (Math.PI * 2) / 3;
  const sine = Math.sin(phaseAngle);
  if (mode === "Trap") {
    const state = COMMUTATION_STEPS[step];
    return state[phase === 0 ? "a" : phase === 1 ? "b" : "c"];
  }
  if (mode === "Sine") return sine;
  return Math.sin(phaseAngle) * 0.78 + Math.sin(phaseAngle * 3) * 0.22;
}

export function getReadouts(
  throttle: number,
  mode: CommutationMode,
  faults: Faults,
) {
  const faultPenalty = faults.openA ? 0.78 : 1;
  const desyncPenalty = faults.desync ? 0.72 : 1;
  const stallPenalty = faults.stall ? 0.08 : 1;
  const electricalRpm = Math.round(
    throttle * 7200 * faultPenalty * desyncPenalty * stallPenalty,
  );
  const mechanicalRpm = Math.round(electricalRpm / POLE_PAIRS);
  const duty = Math.round(throttle * 100);
  const thermal = faults.overtemp ? 92 : 38 + throttle * 32;
  const baseEfficiency =
    mode === "FOC-feel" ? 94 : mode === "Sine" ? 91 : 87;
  // Simplified prop-load model: output vs. fixed, iron and copper losses
  const speed = electricalRpm / 7200;
  const output = speed ** 3;
  const losses = 0.005 + 0.03 * speed ** 2 + 0.08 * speed ** 4;
  const loadFactor = output / (output + losses) / 0.9;
  const efficiencyAdjusted = Math.round(
    baseEfficiency * loadFactor - (faults.openA ? 11 : 0) - (faults.desync ? 14 : 0),
  );
  return {
    electricalRpm,
    mechanicalRpm,
    duty,
    thermal: Math.round(thermal),
    efficiency: Math.max(0, efficiencyAdjusted),
  };
}