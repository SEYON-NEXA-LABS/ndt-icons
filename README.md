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
npm install github:SEYON-NEXA-LABS/ndt-icons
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

### NDT Probes & Defects (src/probes.tsx) (6)

| Icon | Component | SVG |
| :---: | :--- | :--- |
| <img src="./svgs/probe-straight.svg" width="48" height="48" alt="ProbeStraightIcon" /> | `ProbeStraightIcon` | `svgs/probe-straight.svg` |
| <img src="./svgs/probe-angle.svg" width="48" height="48" alt="ProbeAngleIcon" /> | `ProbeAngleIcon` | `svgs/probe-angle.svg` |
| <img src="./svgs/paut-array.svg" width="48" height="48" alt="PautArrayIcon" /> | `PautArrayIcon` | `svgs/paut-array.svg` |
| <img src="./svgs/tofd-pair.svg" width="48" height="48" alt="TofdPairIcon" /> | `TofdPairIcon` | `svgs/tofd-pair.svg` |
| <img src="./svgs/weld-vgroove.svg" width="48" height="48" alt="WeldVGrooveIcon" /> | `WeldVGrooveIcon` | `svgs/weld-vgroove.svg` |
| <img src="./svgs/defect-crack.svg" width="48" height="48" alt="DefectCrackIcon" /> | `DefectCrackIcon` | `svgs/defect-crack.svg` |

### ISO 14617 / ISA-5.1 Valves (src/valves.tsx) (12)

| Icon | Component | SVG |
| :---: | :--- | :--- |
| <img src="./svgs/valve-gate.svg" width="48" height="48" alt="ValveGateIcon" /> | `ValveGateIcon` | `svgs/valve-gate.svg` |
| <img src="./svgs/valve-globe.svg" width="48" height="48" alt="ValveGlobeIcon" /> | `ValveGlobeIcon` | `svgs/valve-globe.svg` |
| <img src="./svgs/valve-ball.svg" width="48" height="48" alt="ValveBallIcon" /> | `ValveBallIcon` | `svgs/valve-ball.svg` |
| <img src="./svgs/valve-check.svg" width="48" height="48" alt="ValveCheckIcon" /> | `ValveCheckIcon` | `svgs/valve-check.svg` |
| <img src="./svgs/valve-butterfly.svg" width="48" height="48" alt="ValveButterflyIcon" /> | `ValveButterflyIcon` | `svgs/valve-butterfly.svg` |
| <img src="./svgs/valve-control.svg" width="48" height="48" alt="ValveControlIcon" /> | `ValveControlIcon` | `svgs/valve-control.svg` |
| <img src="./svgs/valve-safety-relief.svg" width="48" height="48" alt="ValveSafetyReliefIcon" /> | `ValveSafetyReliefIcon` | `svgs/valve-safety-relief.svg` |
| <img src="./svgs/valve-needle.svg" width="48" height="48" alt="ValveNeedleIcon" /> | `ValveNeedleIcon` | `svgs/valve-needle.svg` |
| <img src="./svgs/valve-plug.svg" width="48" height="48" alt="ValvePlugIcon" /> | `ValvePlugIcon` | `svgs/valve-plug.svg` |
| <img src="./svgs/valve-diaphragm.svg" width="48" height="48" alt="ValveDiaphragmIcon" /> | `ValveDiaphragmIcon` | `svgs/valve-diaphragm.svg` |
| <img src="./svgs/valve-three-way.svg" width="48" height="48" alt="ValveThreeWayIcon" /> | `ValveThreeWayIcon` | `svgs/valve-three-way.svg` |
| <img src="./svgs/valve-balancing.svg" width="48" height="48" alt="ValveBalancingIcon" /> | `ValveBalancingIcon` | `svgs/valve-balancing.svg` |

### Piping & Fittings (src/piping.tsx) (25)

| Icon | Component | SVG |
| :---: | :--- | :--- |
| <img src="./svgs/flange-weld-neck.svg" width="48" height="48" alt="FlangeWeldNeckIcon" /> | `FlangeWeldNeckIcon` | `svgs/flange-weld-neck.svg` |
| <img src="./svgs/reducer-concentric.svg" width="48" height="48" alt="ReducerConcentricIcon" /> | `ReducerConcentricIcon` | `svgs/reducer-concentric.svg` |
| <img src="./svgs/reducer-eccentric.svg" width="48" height="48" alt="ReducerEccentricIcon" /> | `ReducerEccentricIcon` | `svgs/reducer-eccentric.svg` |
| <img src="./svgs/tee-equal.svg" width="48" height="48" alt="TeeEqualIcon" /> | `TeeEqualIcon` | `svgs/tee-equal.svg` |
| <img src="./svgs/spectacle-blind.svg" width="48" height="48" alt="SpectacleBlindIcon" /> | `SpectacleBlindIcon` | `svgs/spectacle-blind.svg` |
| <img src="./svgs/strainer-y.svg" width="48" height="48" alt="StrainerYIcon" /> | `StrainerYIcon` | `svgs/strainer-y.svg` |
| <img src="./svgs/orifice-plate.svg" width="48" height="48" alt="OrificePlateIcon" /> | `OrificePlateIcon` | `svgs/orifice-plate.svg` |
| <img src="./svgs/elbow90.svg" width="48" height="48" alt="Elbow90Icon" /> | `Elbow90Icon` | `svgs/elbow90.svg` |
| <img src="./svgs/elbow45.svg" width="48" height="48" alt="Elbow45Icon" /> | `Elbow45Icon` | `svgs/elbow45.svg` |
| <img src="./svgs/pipe-cap.svg" width="48" height="48" alt="PipeCapIcon" /> | `PipeCapIcon` | `svgs/pipe-cap.svg` |
| <img src="./svgs/pipe-support-hanger.svg" width="48" height="48" alt="PipeSupportHangerIcon" /> | `PipeSupportHangerIcon` | `svgs/pipe-support-hanger.svg` |
| <img src="./svgs/flow-arrow.svg" width="48" height="48" alt="FlowArrowIcon" /> | `FlowArrowIcon` | `svgs/flow-arrow.svg` |
| <img src="./svgs/cml-thickness-point.svg" width="48" height="48" alt="CmlThicknessPointIcon" /> | `CmlThicknessPointIcon` | `svgs/cml-thickness-point.svg` |
| <img src="./svgs/isometric-grid.svg" width="48" height="48" alt="IsometricGridIcon" /> | `IsometricGridIcon` | `svgs/isometric-grid.svg` |
| <img src="./svgs/pipe-spool.svg" width="48" height="48" alt="PipeSpoolIcon" /> | `PipeSpoolIcon` | `svgs/pipe-spool.svg` |
| <img src="./svgs/steam-trap.svg" width="48" height="48" alt="SteamTrapIcon" /> | `SteamTrapIcon` | `svgs/steam-trap.svg` |
| <img src="./svgs/expansion-joint.svg" width="48" height="48" alt="ExpansionJointIcon" /> | `ExpansionJointIcon` | `svgs/expansion-joint.svg` |
| <img src="./svgs/rupture-disc.svg" width="48" height="48" alt="RuptureDiscIcon" /> | `RuptureDiscIcon` | `svgs/rupture-disc.svg` |
| <img src="./svgs/flame-arrestor.svg" width="48" height="48" alt="FlameArrestorIcon" /> | `FlameArrestorIcon` | `svgs/flame-arrestor.svg` |
| <img src="./svgs/union-pipe.svg" width="48" height="48" alt="UnionPipeIcon" /> | `UnionPipeIcon` | `svgs/union-pipe.svg` |
| <img src="./svgs/running-trap.svg" width="48" height="48" alt="RunningTrapIcon" /> | `RunningTrapIcon` | `svgs/running-trap.svg` |
| <img src="./svgs/blind-flange.svg" width="48" height="48" alt="BlindFlangeIcon" /> | `BlindFlangeIcon` | `svgs/blind-flange.svg` |
| <img src="./svgs/pipe-anchor.svg" width="48" height="48" alt="PipeAnchorIcon" /> | `PipeAnchorIcon` | `svgs/pipe-anchor.svg` |
| <img src="./svgs/pipe-guide.svg" width="48" height="48" alt="PipeGuideIcon" /> | `PipeGuideIcon` | `svgs/pipe-guide.svg` |
| <img src="./svgs/slope-down.svg" width="48" height="48" alt="SlopeDownIcon" /> | `SlopeDownIcon` | `svgs/slope-down.svg` |

### Process Equipment & ISA-5.1 Instruments (src/equipment.tsx) (10)

| Icon | Component | SVG |
| :---: | :--- | :--- |
| <img src="./svgs/vessel-pressure.svg" width="48" height="48" alt="VesselPressureIcon" /> | `VesselPressureIcon` | `svgs/vessel-pressure.svg` |
| <img src="./svgs/heat-exchanger-shell-tube.svg" width="48" height="48" alt="HeatExchangerShellTubeIcon" /> | `HeatExchangerShellTubeIcon` | `svgs/heat-exchanger-shell-tube.svg` |
| <img src="./svgs/storage-tank.svg" width="48" height="48" alt="StorageTankIcon" /> | `StorageTankIcon` | `svgs/storage-tank.svg` |
| <img src="./svgs/pump-centrifugal.svg" width="48" height="48" alt="PumpCentrifugalIcon" /> | `PumpCentrifugalIcon` | `svgs/pump-centrifugal.svg` |
| <img src="./svgs/instrument-field.svg" width="48" height="48" alt="InstrumentFieldIcon" /> | `InstrumentFieldIcon` | `svgs/instrument-field.svg` |
| <img src="./svgs/instrument-panel.svg" width="48" height="48" alt="InstrumentPanelIcon" /> | `InstrumentPanelIcon` | `svgs/instrument-panel.svg` |
| <img src="./svgs/thermowell.svg" width="48" height="48" alt="ThermowellIcon" /> | `ThermowellIcon` | `svgs/thermowell.svg` |
| <img src="./svgs/pressure-tap.svg" width="48" height="48" alt="PressureTapIcon" /> | `PressureTapIcon` | `svgs/pressure-tap.svg` |
| <img src="./svgs/injection-quill.svg" width="48" height="48" alt="InjectionQuillIcon" /> | `InjectionQuillIcon` | `svgs/injection-quill.svg` |
| <img src="./svgs/corrosion-probe.svg" width="48" height="48" alt="CorrosionProbeIcon" /> | `CorrosionProbeIcon` | `svgs/corrosion-probe.svg` |

### AWS A2.4 / ISO 2553 Welding Symbols (src/welding.tsx) (17)

| Icon | Component | SVG |
| :---: | :--- | :--- |
| <img src="./svgs/weld-fillet.svg" width="48" height="48" alt="WeldFilletIcon" /> | `WeldFilletIcon` | `svgs/weld-fillet.svg` |
| <img src="./svgs/weld-square-groove.svg" width="48" height="48" alt="WeldSquareGrooveIcon" /> | `WeldSquareGrooveIcon` | `svgs/weld-square-groove.svg` |
| <img src="./svgs/weld-double-v.svg" width="48" height="48" alt="WeldDoubleVIcon" /> | `WeldDoubleVIcon` | `svgs/weld-double-v.svg` |
| <img src="./svgs/weld-bevel-groove.svg" width="48" height="48" alt="WeldBevelGrooveIcon" /> | `WeldBevelGrooveIcon` | `svgs/weld-bevel-groove.svg` |
| <img src="./svgs/weld-ugroove.svg" width="48" height="48" alt="WeldUGrooveIcon" /> | `WeldUGrooveIcon` | `svgs/weld-ugroove.svg` |
| <img src="./svgs/weld-jgroove.svg" width="48" height="48" alt="WeldJGrooveIcon" /> | `WeldJGrooveIcon` | `svgs/weld-jgroove.svg` |
| <img src="./svgs/weld-flare-v.svg" width="48" height="48" alt="WeldFlareVIcon" /> | `WeldFlareVIcon` | `svgs/weld-flare-v.svg` |
| <img src="./svgs/weld-plug-slot.svg" width="48" height="48" alt="WeldPlugSlotIcon" /> | `WeldPlugSlotIcon` | `svgs/weld-plug-slot.svg` |
| <img src="./svgs/weld-spot.svg" width="48" height="48" alt="WeldSpotIcon" /> | `WeldSpotIcon` | `svgs/weld-spot.svg` |
| <img src="./svgs/weld-seam.svg" width="48" height="48" alt="WeldSeamIcon" /> | `WeldSeamIcon` | `svgs/weld-seam.svg` |
| <img src="./svgs/weld-surfacing.svg" width="48" height="48" alt="WeldSurfacingIcon" /> | `WeldSurfacingIcon` | `svgs/weld-surfacing.svg` |
| <img src="./svgs/weld-backing.svg" width="48" height="48" alt="WeldBackingIcon" /> | `WeldBackingIcon` | `svgs/weld-backing.svg` |
| <img src="./svgs/weld-all-around.svg" width="48" height="48" alt="WeldAllAroundIcon" /> | `WeldAllAroundIcon` | `svgs/weld-all-around.svg` |
| <img src="./svgs/weld-field.svg" width="48" height="48" alt="WeldFieldIcon" /> | `WeldFieldIcon` | `svgs/weld-field.svg` |
| <img src="./svgs/weld-flush-contour.svg" width="48" height="48" alt="WeldFlushContourIcon" /> | `WeldFlushContourIcon` | `svgs/weld-flush-contour.svg` |
| <img src="./svgs/weld-convex-contour.svg" width="48" height="48" alt="WeldConvexContourIcon" /> | `WeldConvexContourIcon` | `svgs/weld-convex-contour.svg` |
| <img src="./svgs/weld-concave-contour.svg" width="48" height="48" alt="WeldConcaveContourIcon" /> | `WeldConcaveContourIcon` | `svgs/weld-concave-contour.svg` |
