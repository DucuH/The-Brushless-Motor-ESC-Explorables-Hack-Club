export type Chapter = "stator" | "commutation" | "faults" | "learn";
export type Part =
  | "Stator Core"
  | "Phase A Windings"
  | "Phase B Windings"
  | "Phase C Windings"
  | "Permanent Magnets"
  | "Air Gap"
  | "ESC MOSFET Bridge"
  | "Rotor Bell";
export type CommutationMode = "Trap" | "Sine" | "FOC-feel";
export type TimeScale = "Live" | "0.25x" | "0.05x";
export type FaultKey = "openA" | "desync" | "stall" | "overtemp";

export interface Faults {
  openA: boolean;
  desync: boolean;
  stall: boolean;
  overtemp: boolean;
}
