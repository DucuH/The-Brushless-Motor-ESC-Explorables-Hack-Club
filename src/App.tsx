import { useEffect, useMemo, useRef, useState } from "react";
import { Inspector } from "./components/Inspector";
import { MotorVisual } from "./components/MotorVisual";
import { Scope } from "./components/Scope";
import { getReadouts, getStep, scaleMultiplier } from "./lib/physics";
import type { Chapter, CommutationMode, FaultKey, Faults, Part, TimeScale } from "./types";

const chapters: Array<[Chapter, string]> = [
  ["stator", "Phases"],
  ["learn", "Learn the Basics"],
];

export default function App() {
  const [chapter, setChapter] = useState<Chapter>("stator");
  const [activePart, setActivePart] = useState<Part>("Stator Core");
  const [throttle, setThrottle] = useState(.68);
  const [mode, setMode] = useState<CommutationMode>("Trap");
  const [timeScale, setTimeScale] = useState<TimeScale>("Live");
  const [paused, setPaused] = useState(false);
  const [selectedFault, setSelectedFault] = useState<FaultKey | "none">("none");
  const [simTime, setSimTime] = useState(0); 
  const lastFrame = useRef(performance.now());

  useEffect(() => {
    let frame = 0;
    const tick = (now: number) => {
      const dt = Math.min((now - lastFrame.current) / 1000, .05);
      lastFrame.current = now;
      if (!paused) {
        setSimTime((value) => value + dt * scaleMultiplier(timeScale));
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [paused, timeScale]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.code === "Space") {
        event.preventDefault();
        setPaused((value) => !value);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const step = getStep(simTime, throttle);
  const angle = simTime * (1.2 + throttle * 7.5);
  const faults = useMemo<Faults>(() => ({
    openA: selectedFault === "openA",
    desync: selectedFault === "desync",
    stall: selectedFault === "stall",
    overtemp: selectedFault === "overtemp",
  }), [selectedFault]);
  const readouts = useMemo(() => getReadouts(throttle, mode, faults), [throttle, mode, faults]);

  const reset = () => {
    setThrottle(.68); setMode("Trap"); setTimeScale("Live");
    setSelectedFault("none");
    setPaused(false); setSimTime(0);
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark">M</span>
          <div><h1>The Brushless Motor & ESC</h1><p>Interactive field lab · 7 pole pairs</p></div>
        </div>
        <label className="chapter-select">
          <span>CHAPTER</span>
          <select value={chapter} onChange={(event) => setChapter(event.target.value as Chapter)}>
            {chapters.map(([id, label]) => <option key={id} value={id}>{label}</option>)}
          </select>
        </label>
        
      </header>

      <main className="main-grid">
        <section className="visual-pane">
          <div className="canvas-toolbar">
            <span>DASHBOARD</span>
          </div>
          <div className="motor-wrap">
            <MotorVisual angle={angle} step={step} activePart={activePart} onPartChange={setActivePart} showFields={true} showTorque={true} showCurrent={true} />
          </div>
          <div className="scope-wrap">
            <Scope step={step} angle={angle} mode={mode} paused={paused} />
          </div>
        </section>

        <Inspector
          chapter={chapter}
          activePart={activePart}
          throttle={throttle}
          setThrottle={setThrottle}
          mode={mode}
          setMode={setMode}
          timeScale={timeScale}
          setTimeScale={setTimeScale}
          selectedFault={selectedFault}
          setSelectedFault={setSelectedFault}
          paused={paused}
          setPaused={setPaused}
          reset={reset}
          readouts={readouts}
        />
      </main>
    </div>
  );
}
