import { COMMUTATION_STEPS } from "../lib/physics";
import type { CommutationMode } from "../types";

interface Props {
  step: number;
  angle: number;
  mode: CommutationMode;
  paused: boolean;
}

const COLORS = ["#c8684a", "#2f7f87", "#c79a3b"];

export function Scope({ step, angle, mode, paused }: Props) {
  const width = 760;
  const height = 112;
  const mid = 56;
  const points = (phase: number) =>
    Array.from({ length: 80 }, (_, i) => {
      const x = (i / 79) * width;
      const phaseAngle = angle + (i / 79) * Math.PI * 4 + phase * (Math.PI * 2) / 3;
      let y = Math.sin(phaseAngle);
      if (mode === "Trap") {
        const localStep = (Math.floor(i / 13.333) + step) % 6;
        const state = COMMUTATION_STEPS[localStep];
        y = state[phase === 0 ? "a" : phase === 1 ? "b" : "c"];
      }
      return `${x},${mid - y * 24}`;
    }).join(" ");

  return (
    <div className="scope">
      <div className="scope-label">
        <span>3-Phase Commutation</span>
        <span className={paused ? "scope-status paused" : "scope-status live"}>
          {paused ? "PAUSED" : "LIVE"}
        </span>
      </div>
      <svg viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" aria-label="Three-phase waveform scope">
        {[28, 56, 84].map((y) => (
          <line key={y} x1="0" y1={y} x2={width} y2={y} stroke="#262a30" strokeWidth="1" />
        ))}
        {COLORS.map((color, phase) => (
          <polyline key={color} points={points(phase)} fill="none" stroke={color} strokeWidth="2" vectorEffect="non-scaling-stroke" />
        ))}
        <line x1={width * 0.68} y1="10" x2={width * 0.68} y2="102" stroke="#dce0e3" strokeWidth="1" strokeDasharray="4 5" opacity=".7" />
        <circle cx={width * 0.68} cy={mid} r="3" fill="#dce0e3" />
      </svg>
      <div className="scope-footer">
        <span>STEP {step + 1}/6</span>
        <span>BEMF ZERO-CROSS</span>
      </div>
    </div>
  );
}
