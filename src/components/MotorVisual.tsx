import type { Part } from "../types";
import { COMMUTATION_STEPS } from "../lib/physics";

interface Props {
  angle: number;
  step: number;
  activePart: Part;
  onPartChange: (part: Part) => void;
  showFields: boolean;
  showTorque: boolean;
  showCurrent: boolean;
}

const phaseColors = ["#c8684a", "#2f7f87", "#c79a3b"];

export function MotorVisual({
  angle,
  step,
  activePart,
  onPartChange,
  showFields,
  showTorque,
  showCurrent,
}: Props) {
  const phaseState = COMMUTATION_STEPS[step];
  const isActive = (part: Part) => activePart === part;
  const activeHighlight = () => {
    if (activePart === "ESC MOSFET Bridge") {
      return <rect x="75" y="690" width="610" height="78" fill="none" stroke="#d17a5f" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />;
    }
    if (activePart === "Rotor Bell") {
      return <circle cx="380" cy="380" r="302" fill="none" stroke="#d17a5f" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />;
    }
    if (activePart === "Air Gap") {
      return <circle cx="380" cy="380" r="232" fill="none" stroke="#d17a5f" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />;
    }
    if (activePart === "Stator Core") {
      return <circle cx="380" cy="380" r="214" fill="none" stroke="#d17a5f" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />;
    }
    if (activePart === "Permanent Magnets") {
      return <circle cx="380" cy="380" r="122" fill="none" stroke="#d17a5f" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />;
    }
    const phaseIndex = ["Phase A Windings", "Phase B Windings", "Phase C Windings"].indexOf(activePart);
    if (phaseIndex >= 0) {
      return <circle cx="380" cy="380" r="154" fill="none" stroke={phaseColors[phaseIndex]} strokeWidth="1.5" strokeDasharray="5 6" vectorEffect="non-scaling-stroke" />;
    }
    return null;
  };
  const partProps = (part: Part) => ({
    role: "button",
    tabIndex: 0,
    onMouseEnter: () => onPartChange(part),
    onFocus: () => onPartChange(part),
    onClick: () => onPartChange(part),
    onKeyDown: (event: React.KeyboardEvent) => {
      if (event.key === "Enter" || event.key === " ") onPartChange(part);
    },
  });

  return (
    <svg className="motor-svg" viewBox="0 0 760 790" aria-label="Interactive outrunner brushless motor cutaway">
      <defs>
        <pattern id="core-hatch" width="8" height="8" patternUnits="userSpaceOnUse">
          <rect width="8" height="8" fill="#252a2e" />
          <path d="M-2 2 L2-2 M0 8 L8 0 M6 10 L10 6" stroke="#3a4046" strokeWidth="1" />
        </pattern>
        <pattern id="steel-hatch" width="10" height="10" patternUnits="userSpaceOnUse">
          <rect width="10" height="10" fill="#1c2024" />
          <path d="M0 10 L10 0" stroke="#343a40" strokeWidth="1" />
        </pattern>
      </defs>

      <g opacity=".55" stroke="#3a4046" fill="none">
        {[120, 178, 236, 294].map((r) => <circle key={r} cx="380" cy="380" r={r} />)}
        {[0, 45, 90, 135].map((deg) => (
          <line key={deg} x1="380" y1="380" x2={380 + Math.cos((deg * Math.PI) / 180) * 330} y2={380 + Math.sin((deg * Math.PI) / 180) * 330} />
        ))}
      </g>

      <g {...partProps("Rotor Bell")} className={isActive("Rotor Bell") ? "part-active" : "part"}>
        <g transform={`rotate(${angle * 180 / Math.PI} 380 380)`}>
          <circle cx="380" cy="380" r="298" fill="url(#steel-hatch)" stroke="#6b747c" strokeWidth="2" />
          <circle cx="380" cy="380" r="275" fill="#111315" stroke="#3a4046" strokeWidth="1" />
          {Array.from({ length: 14 }, (_, i) => {
            const a = (i * Math.PI * 2) / 14;
            const x = 380 + Math.cos(a) * 264;
            const y = 380 + Math.sin(a) * 264;
            return (
              <g key={i} transform={`translate(${x} ${y}) rotate(${(a * 180) / Math.PI + 90})`}>
                <rect x="-24" y="-13" width="48" height="26" fill={i % 2 ? "#343a40" : "#824637"} stroke="#a9b0b6" strokeWidth="1" />
                <text textAnchor="middle" dominantBaseline="middle" fill="#f1f3f5" fontSize="10" fontFamily="IBM Plex Mono, monospace">{i % 2 ? "S" : "N"}</text>
              </g>
            );
          })}
        </g>
      </g>

      <g {...partProps("Air Gap")} className={isActive("Air Gap") ? "part-active" : "part"}>
        <circle cx="380" cy="380" r="232" fill="none" stroke="#69737b" strokeWidth="7" opacity=".5" strokeDasharray="3 8" />
      </g>

      <g {...partProps("Stator Core")} className={isActive("Stator Core") ? "part-active" : "part"}>
        <circle cx="380" cy="380" r="214" fill="url(#core-hatch)" stroke="#778087" strokeWidth="2" />
        <circle cx="380" cy="380" r="72" fill="#111315" stroke="#59636b" strokeWidth="2" />
      </g>

      {[0, 1, 2].map((phase) => {
        const state = phase === 0 ? phaseState.a : phase === 1 ? phaseState.b : phaseState.c;
        const color = phaseColors[phase];
        const phaseName = ["Phase A Windings", "Phase B Windings", "Phase C Windings"][phase] as Part;
        return (
          <g key={phase} {...partProps(phaseName)} className={isActive(phaseName) ? "part-active" : "part"}>
            {Array.from({ length: 6 }, (_, i) => {
              const a = (i * Math.PI * 2) / 6 + phase * (Math.PI * 2) / 18;
              const x = 380 + Math.cos(a) * 154;
              const y = 380 + Math.sin(a) * 154;
              return (
                <g key={i} transform={`translate(${x} ${y}) rotate(${(a * 180) / Math.PI + 90})`}>
                  <rect x="-23" y="-35" width="46" height="70" fill={state === 0 ? "#202428" : color} opacity={state === 0 ? ".75" : "1"} stroke={color} strokeWidth="2" />
                  <path d="M-13-24 Q0-12 13-24 M-13-12 Q0 0 13-12 M-13 0 Q0 12 13 0 M-13 12 Q0 24 13 12" fill="none" stroke="#111315" strokeWidth="2" opacity=".8" />
                </g>
              );
            })}
            {showCurrent && state !== 0 && (
              <circle cx={380 + Math.cos(phase * 2.094) * 154} cy={380 + Math.sin(phase * 2.094) * 154} r="6" fill={color} />
            )}
          </g>
        );
      })}

      <g {...partProps("Permanent Magnets")} className={isActive("Permanent Magnets") ? "part-active" : "part"}>
        <circle cx="380" cy="380" r="122" fill="none" stroke="#824637" strokeWidth="16" strokeDasharray="28 8" opacity=".7" />
      </g>

      {showFields && (
        <g fill="none" stroke="#8a9198" strokeWidth="1" opacity=".55" pointerEvents="none">
          {[0, 60, 120, 180, 240, 300].map((deg) => {
            const a = (deg * Math.PI) / 180;
            return <path key={deg} d={`M${380 + Math.cos(a) * 118} ${380 + Math.sin(a) * 118} Q${380 + Math.cos(a + .7) * 205} ${380 + Math.sin(a + .7) * 205} ${380 + Math.cos(a) * 295} ${380 + Math.sin(a) * 295}`} />
          })}
        </g>
      )}

      {showTorque && (
        <g pointerEvents="none" fill="none" stroke="#e4e7e9" strokeWidth="2" strokeLinecap="round" opacity=".8">
          <path d="M468 276 A135 135 0 0 1 516 406" />
          <path d="M516 406 l-16-12 M516 406 l-18 5" />
        </g>
      )}

      <g {...partProps("ESC MOSFET Bridge")} className={isActive("ESC MOSFET Bridge") ? "part-active" : "part"} transform="translate(75 690)">
        <rect width="610" height="78" fill="#15181b" stroke="#3a4046" />
        {["A", "B", "C"].map((name, i) => (
          <g key={name} transform={`translate(${i * 196 + 18} 12)`}>
            <rect width="164" height="52" fill="#111315" stroke={phaseColors[i]} />
            <text x="14" y="22" fill={phaseColors[i]} fontSize="12" fontFamily="IBM Plex Mono, monospace">PHASE {name}</text>
            <text x="14" y="40" fill="#8a9198" fontSize="10" fontFamily="IBM Plex Mono, monospace">{i === 0 ? phaseState.a : i === 1 ? phaseState.b : phaseState.c} · MOSFET</text>
          </g>
        ))}
      </g>

      <g pointerEvents="none" aria-hidden="true">
        {activeHighlight()}
      </g>
    </svg>
  );
}
