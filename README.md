# @ndtexchange/icons

Open-source, single-stroke React SVG icon library for **Non-Destructive Testing (NDT)**, **ISO 14617 / ISA-5.1 P&ID**, **Piping Isometric CAD**, and **Asset Integrity** engineering tools.

Built for [NDT Exchange](https://ndtexchange.com) — used in our free browser-based [Piping Isometric Studio](https://ndtexchange.com/ecosystem/piping-isometric-studio) and engineering calculators.

## Features
- **53+ Engineering Icons** across 4 categories:
  - **NDT Probes & Defects (`probes.tsx`):** 0° Straight Beam, Angle Beam, PAUT Array, TOFD Pair, V-Groove Weld, Crack
  - **ISO 14617 / ISA-5.1 Valves (`valves.tsx`):** Gate, Globe, Ball, Check, Butterfly, Control, Safety Relief, Needle, Plug, Diaphragm, 3-Way, Balancing
  - **Piping & Fittings (`piping.tsx`):** Weld Neck Flange, Blind Flange, Concentric/Eccentric Reducers, Equal Tee, Spectacle Blind, Y-Strainer, Orifice Plate, 90°/45° Elbows, Pipe Cap, Pipe Support Hanger, Flow Arrow, CML Thickness Point, Isometric Grid, Pipe Spool, Running Trap, Steam Trap, Expansion Joint, Rupture Disc, Flame Arrestor, Union
  - **Process Equipment & Instruments (`equipment.tsx`):** Pressure Vessel, Shell & Tube Heat Exchanger, Storage Tank, Centrifugal Pump, Field/Panel Instruments, Thermowell, Pressure Tap, Injection Quill, Corrosion Probe
- **Single-Stroke, Smooth-Corner Style:** `24x24` `viewBox`, `fill="none"`, `stroke="currentColor"`, `strokeWidth={1.75}`
- **Static `.svg` Export:** Run `npm run export:svgs` to generate standalone `.svg` files in `svgs/`, or use `downloadIconAsSvg()` in the browser.

## Installation
```bash
npm install github:<your-username>/ndt-icons
```

## Usage
```tsx
import { Elbow90Icon, ValveGateIcon, PautArrayIcon } from '@ndtexchange/icons';

export function Toolbar() {
  return (
    <div className="flex gap-2">
      <Elbow90Icon size={20} />
      <ValveGateIcon size={20} />
      <PautArrayIcon size={20} />
    </div>
  );
}
```

## Links
- **Platform:** [NDT Exchange](https://ndtexchange.com)
- **Piping Isometric Studio:** [ndtexchange.com/ecosystem/piping-isometric-studio](https://ndtexchange.com/ecosystem/piping-isometric-studio)
- **License:** MIT

## Icon Gallery

| Icon | Name | SVG |
| :---: | :--- | :--- |
| <img src="./svgs/blind-flange.svg" width="28" height="28" alt="blind-flange" /> | `blind-flange` | `svgs/blind-flange.svg` |
| <img src="./svgs/cml-thickness-point.svg" width="28" height="28" alt="cml-thickness-point" /> | `cml-thickness-point` | `svgs/cml-thickness-point.svg` |
| <img src="./svgs/corrosion-probe.svg" width="28" height="28" alt="corrosion-probe" /> | `corrosion-probe` | `svgs/corrosion-probe.svg` |
| <img src="./svgs/defect-crack.svg" width="28" height="28" alt="defect-crack" /> | `defect-crack` | `svgs/defect-crack.svg` |
| <img src="./svgs/elbow45.svg" width="28" height="28" alt="elbow45" /> | `elbow45` | `svgs/elbow45.svg` |
| <img src="./svgs/elbow90.svg" width="28" height="28" alt="elbow90" /> | `elbow90` | `svgs/elbow90.svg` |
| <img src="./svgs/expansion-joint.svg" width="28" height="28" alt="expansion-joint" /> | `expansion-joint` | `svgs/expansion-joint.svg` |
| <img src="./svgs/flame-arrestor.svg" width="28" height="28" alt="flame-arrestor" /> | `flame-arrestor` | `svgs/flame-arrestor.svg` |
| <img src="./svgs/flange-weld-neck.svg" width="28" height="28" alt="flange-weld-neck" /> | `flange-weld-neck` | `svgs/flange-weld-neck.svg` |
| <img src="./svgs/flow-arrow.svg" width="28" height="28" alt="flow-arrow" /> | `flow-arrow` | `svgs/flow-arrow.svg` |
| <img src="./svgs/heat-exchanger-shell-tube.svg" width="28" height="28" alt="heat-exchanger-shell-tube" /> | `heat-exchanger-shell-tube` | `svgs/heat-exchanger-shell-tube.svg` |
| <img src="./svgs/injection-quill.svg" width="28" height="28" alt="injection-quill" /> | `injection-quill` | `svgs/injection-quill.svg` |
| <img src="./svgs/instrument-field.svg" width="28" height="28" alt="instrument-field" /> | `instrument-field` | `svgs/instrument-field.svg` |
| <img src="./svgs/instrument-panel.svg" width="28" height="28" alt="instrument-panel" /> | `instrument-panel` | `svgs/instrument-panel.svg` |
| <img src="./svgs/isometric-grid.svg" width="28" height="28" alt="isometric-grid" /> | `isometric-grid` | `svgs/isometric-grid.svg` |
| <img src="./svgs/orifice-plate.svg" width="28" height="28" alt="orifice-plate" /> | `orifice-plate` | `svgs/orifice-plate.svg` |
| <img src="./svgs/paut-array.svg" width="28" height="28" alt="paut-array" /> | `paut-array` | `svgs/paut-array.svg` |
| <img src="./svgs/pipe-anchor.svg" width="28" height="28" alt="pipe-anchor" /> | `pipe-anchor` | `svgs/pipe-anchor.svg` |
| <img src="./svgs/pipe-cap.svg" width="28" height="28" alt="pipe-cap" /> | `pipe-cap` | `svgs/pipe-cap.svg` |
| <img src="./svgs/pipe-guide.svg" width="28" height="28" alt="pipe-guide" /> | `pipe-guide` | `svgs/pipe-guide.svg` |
| <img src="./svgs/pipe-spool.svg" width="28" height="28" alt="pipe-spool" /> | `pipe-spool` | `svgs/pipe-spool.svg` |
| <img src="./svgs/pipe-support-hanger.svg" width="28" height="28" alt="pipe-support-hanger" /> | `pipe-support-hanger` | `svgs/pipe-support-hanger.svg` |
| <img src="./svgs/pressure-tap.svg" width="28" height="28" alt="pressure-tap" /> | `pressure-tap` | `svgs/pressure-tap.svg` |
| <img src="./svgs/probe-angle.svg" width="28" height="28" alt="probe-angle" /> | `probe-angle` | `svgs/probe-angle.svg` |
| <img src="./svgs/probe-straight.svg" width="28" height="28" alt="probe-straight" /> | `probe-straight` | `svgs/probe-straight.svg` |
| <img src="./svgs/pump-centrifugal.svg" width="28" height="28" alt="pump-centrifugal" /> | `pump-centrifugal` | `svgs/pump-centrifugal.svg` |
| <img src="./svgs/reducer-concentric.svg" width="28" height="28" alt="reducer-concentric" /> | `reducer-concentric` | `svgs/reducer-concentric.svg` |
| <img src="./svgs/reducer-eccentric.svg" width="28" height="28" alt="reducer-eccentric" /> | `reducer-eccentric` | `svgs/reducer-eccentric.svg` |
| <img src="./svgs/running-trap.svg" width="28" height="28" alt="running-trap" /> | `running-trap` | `svgs/running-trap.svg` |
| <img src="./svgs/rupture-disc.svg" width="28" height="28" alt="rupture-disc" /> | `rupture-disc` | `svgs/rupture-disc.svg` |
| <img src="./svgs/slope-down.svg" width="28" height="28" alt="slope-down" /> | `slope-down` | `svgs/slope-down.svg` |
| <img src="./svgs/spectacle-blind.svg" width="28" height="28" alt="spectacle-blind" /> | `spectacle-blind` | `svgs/spectacle-blind.svg` |
| <img src="./svgs/steam-trap.svg" width="28" height="28" alt="steam-trap" /> | `steam-trap` | `svgs/steam-trap.svg` |
| <img src="./svgs/storage-tank.svg" width="28" height="28" alt="storage-tank" /> | `storage-tank` | `svgs/storage-tank.svg` |
| <img src="./svgs/strainer-y.svg" width="28" height="28" alt="strainer-y" /> | `strainer-y` | `svgs/strainer-y.svg` |
| <img src="./svgs/tee-equal.svg" width="28" height="28" alt="tee-equal" /> | `tee-equal` | `svgs/tee-equal.svg` |
| <img src="./svgs/thermowell.svg" width="28" height="28" alt="thermowell" /> | `thermowell` | `svgs/thermowell.svg` |
| <img src="./svgs/tofd-pair.svg" width="28" height="28" alt="tofd-pair" /> | `tofd-pair` | `svgs/tofd-pair.svg` |
| <img src="./svgs/union-pipe.svg" width="28" height="28" alt="union-pipe" /> | `union-pipe` | `svgs/union-pipe.svg` |
| <img src="./svgs/valve-balancing.svg" width="28" height="28" alt="valve-balancing" /> | `valve-balancing` | `svgs/valve-balancing.svg` |
| <img src="./svgs/valve-ball.svg" width="28" height="28" alt="valve-ball" /> | `valve-ball` | `svgs/valve-ball.svg` |
| <img src="./svgs/valve-butterfly.svg" width="28" height="28" alt="valve-butterfly" /> | `valve-butterfly` | `svgs/valve-butterfly.svg` |
| <img src="./svgs/valve-check.svg" width="28" height="28" alt="valve-check" /> | `valve-check` | `svgs/valve-check.svg` |
| <img src="./svgs/valve-control.svg" width="28" height="28" alt="valve-control" /> | `valve-control` | `svgs/valve-control.svg` |
| <img src="./svgs/valve-diaphragm.svg" width="28" height="28" alt="valve-diaphragm" /> | `valve-diaphragm` | `svgs/valve-diaphragm.svg` |
| <img src="./svgs/valve-gate.svg" width="28" height="28" alt="valve-gate" /> | `valve-gate` | `svgs/valve-gate.svg` |
| <img src="./svgs/valve-globe.svg" width="28" height="28" alt="valve-globe" /> | `valve-globe` | `svgs/valve-globe.svg` |
| <img src="./svgs/valve-needle.svg" width="28" height="28" alt="valve-needle" /> | `valve-needle` | `svgs/valve-needle.svg` |
| <img src="./svgs/valve-plug.svg" width="28" height="28" alt="valve-plug" /> | `valve-plug` | `svgs/valve-plug.svg` |
| <img src="./svgs/valve-safety-relief.svg" width="28" height="28" alt="valve-safety-relief" /> | `valve-safety-relief` | `svgs/valve-safety-relief.svg` |
| <img src="./svgs/valve-three-way.svg" width="28" height="28" alt="valve-three-way" /> | `valve-three-way` | `svgs/valve-three-way.svg` |
| <img src="./svgs/vessel-pressure.svg" width="28" height="28" alt="vessel-pressure" /> | `vessel-pressure` | `svgs/vessel-pressure.svg` |
| <img src="./svgs/weld-vgroove.svg" width="28" height="28" alt="weld-vgroove" /> | `weld-vgroove` | `svgs/weld-vgroove.svg` |
