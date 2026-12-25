# The Brushless Motor & ESC

An interactive, browser-based explorable for learning how a brushless DC motor and its electronic speed controller work together.

The app pairs a live motor cutaway with a three-phase waveform scope, concise explanations, and controls for changing speed, commutation, playback rate, and simulated faults.

## What You Can Explore

- **Phases** - inspect the stator core, three phase windings, rotor bell, magnets, air gap, and ESC MOSFET bridge
- **Learn the Basics** - review short explanations of BLDC motors, phases, commutation, pole pairs, and related concepts
- **Live commutation scope** - follow the six-step switching sequence across phases A, B, and C
- **Fault lab** - test an open phase, timing slip, stalled rotor, or overtemperature
- **Telemetry** - monitor electrical RPM, mechanical RPM, duty cycle, temperature, and efficiency

## Controls

| Control | Purpose |
| --- | --- |
| Speed / throttle | Changes motor speed and duty cycle |
| Playback speed | Runs the simulation at Live, 0.25x, or 0.05x speed |
| Commutation | Switches between Trap, Sine, and FOC-feel modes |
| Fault | Applies one simulated fault at a time |
| Pause / Play | Stops or resumes the simulation |
| Reset to Nominal | Restores the default simulation state |

Press **Space** to pause or play the simulation.

## Run Locally

### Requirements

- [Node.js](https://nodejs.org/) 18 or newer
- npm

### Installation

```powershell
git clone https://github.com/DucuH/The-Brushless-Motor-ESC-Explorables-Hack-Club.git
cd The-Brushless-Motor-ESC-Explorables-Hack-Club
npm install
npm run dev
```

Open the local address printed by Vite, usually:

```text
http://localhost:5173
```

## Production Build

```powershell
npm run build
npm run preview
```

The production files are generated in `dist/`.

## GitHub Pages

The repository includes a GitHub Actions workflow that builds and deploys the app after every push to `main`.

After pushing the workflow, enable GitHub Pages in the repository:

1. Open **Settings -> Pages**
2. Under **Build and deployment**, select **GitHub Actions**
3. Open the **Actions** tab and run the deployment workflow if it did not start automatically

The live site will be available at:

```text
https://ducuh.github.io/The-Brushless-Motor-ESC-Explorables-Hack-Club/
```

## Technology

- React 18
- TypeScript
- Vite
- Tailwind CSS
- SVG-based motor visualization
- `requestAnimationFrame` simulation loop

## Project Structure

```text
src/
  components/
    Inspector.tsx       Inspector controls and explanations
    MotorVisual.tsx     Interactive SVG motor cutaway
    Scope.tsx           Three-phase waveform scope
  lib/
    physics.ts          Commutation logic and telemetry math
  App.tsx               Application state and simulation loop
  index.css             Flat industrial interface styling
  types.ts              Shared TypeScript types
```

## Notes

The model is intentionally simplified for learning. The values are illustrative rather than a replacement for motor datasheets or a full electromagnetic simulation.

## License

This project is currently provided without a license file. Add a license before using the project in a way that requires redistribution terms.
