import type { Chapter, CommutationMode, FaultKey, Part, TimeScale } from "../types";

interface Props {
  chapter: Chapter;
  activePart: Part;
  throttle: number;
  setThrottle: (value: number) => void;
  mode: CommutationMode;
  setMode: (value: CommutationMode) => void;
  timeScale: TimeScale;
  setTimeScale: (value: TimeScale) => void;
  selectedFault: FaultKey | "none";
  setSelectedFault: (value: FaultKey | "none") => void;
  paused: boolean;
  setPaused: (value: boolean) => void;
  reset: () => void;
  readouts: {
    electricalRpm: number;
    mechanicalRpm: number;
    duty: number;
    thermal: number;
    efficiency: number;
  };
}

const chapterCopy: Record<Chapter, string> = {
  stator: "Three phase windings are distributed around a laminated core. The ESC energizes pairs to create a rotating magnetic field.",
  commutation: "Six switching states advance the field one step at a time.",
  faults: "Fault injection exposes how phase loss, timing slip, stalls, and heat change torque, speed, and efficiency.",
  learn: "Start with the motor's physical parts, then follow the electrical sequence that turns magnetic force into rotation.",
};

const partCopy: Record<Part, string> = {
  "Stator Core": "The laminated core concentrates flux while limiting eddy-current loss.",
  "Phase A Windings": "Phase A carries one third of the rotating-field sequence.",
  "Phase B Windings": "Phase B is offset 120° from Phase A.",
  "Phase C Windings": "Phase C completes the balanced three-phase system.",
  "Permanent Magnets": "Alternating north/south poles follow the stator field.",
  "Air Gap": "A narrow air gap keeps magnetic reluctance low and torque responsive.",
  "ESC MOSFET Bridge": "Six MOSFETs switch phase pairs under PWM control.",
  "Rotor Bell": "The outer bell carries magnets and rotates around the fixed stator.",
};

export function Inspector(props: Props) {
  const faultLabels: Array<[FaultKey | "none", string]> = [
    ["none", "No fault"],
    ["openA", "Open phase A"],
    ["desync", "Timing slip"],
    ["stall", "Stalled rotor"],
    ["overtemp", "Overtemp"],
  ];
  const learningCards = [
    ["BLDC basics", "A fixed stator and rotating permanent magnets produce torque without brushes."],
    ["Three phases", "A, B, and C windings are spaced 120° apart and create a rotating field."],
    ["Commutation", "The ESC switches phase pairs in six steps for one electrical revolution."],
    ["Pole pairs", "Mechanical RPM is electrical RPM divided by pole pairs."],
  ];
  return (
    <aside className="inspector">
      <div className="inspector-copy">
        <p className="eyebrow">CHAPTER NOTE</p>
        <p className="chapter-copy">{chapterCopy[props.chapter]}</p>
        <div className="part-callout">
          <span className="part-dot" />
          <div>
            <strong>{props.activePart}</strong>
            <p>{partCopy[props.activePart]}</p>
          </div>
        </div>
      </div>

      {props.chapter === "learn" ? (
        <div className="learning-guide">
          <p className="eyebrow">FIELD GUIDE</p>
          <div className="learning-grid">
            {learningCards.map(([title, copy]) => (
              <article key={title}>
                <strong>{title}</strong>
                <p>{copy}</p>
              </article>
            ))}
          </div>
          <p className="learning-tip"><b>Try this:</b> Return to the motor chapters, hover the cutaway, and connect each term to the part it describes.</p>
        </div>
      ) : (
        <>
      <div className="control-grid">
        <label className="control">
          <span><b>Speed / throttle</b><output>{props.throttle * 100 | 0}%</output></span>
          <input type="range" min="0" max="1" step=".01" value={props.throttle} onChange={(e) => props.setThrottle(+e.target.value)} />
        </label>
        <label className="control">
          <span><b>Playback speed</b></span>
          <select value={props.timeScale} onChange={(event) => props.setTimeScale(event.target.value as TimeScale)}>
            <option value="Live">Live</option>
            <option value="0.25x">0.25x slow motion</option>
            <option value="0.05x">0.05x slow motion</option>
          </select>
        </label>
      </div>

      <div className="simple-controls">
        <label>
          <span>Commutation</span>
          <select value={props.mode} onChange={(event) => props.setMode(event.target.value as CommutationMode)}>
            <option value="Trap">Trap</option>
            <option value="Sine">Sine</option>
            <option value="FOC-feel">FOC-feel</option>
          </select>
        </label>
        <label>
          <span>Fault</span>
          <select value={props.selectedFault} onChange={(event) => props.setSelectedFault(event.target.value as FaultKey | "none")}>
            {faultLabels.map(([key, label]) => <option key={key} value={key}>{label}</option>)}
          </select>
        </label>
      </div>
        </>
      )}

      <div className="readouts">
        <div><span>Electrical RPM</span><strong>{props.readouts.electricalRpm.toLocaleString()}</strong></div>
        <div><span>Mechanical RPM</span><strong>{props.readouts.mechanicalRpm.toLocaleString()}</strong></div>
        <div><span>Duty cycle</span><strong>{props.readouts.duty}%</strong></div>
        <div><span>Thermal</span><strong>{props.readouts.thermal}°C</strong></div>
        <div className="efficiency"><span>Efficiency</span><strong>{props.readouts.efficiency}%</strong></div>
      </div>

      <div className="actions">
        <button onClick={() => props.setPaused(!props.paused)}>{props.paused ? "Play" : "Pause"} <kbd>Space</kbd></button>
        <button onClick={props.reset}>Reset to Nominal</button>
      </div>
    </aside>
  );
}
