# @ndtexchange/icons

Open-source, single-stroke React SVG icon library for **Non-Destructive Testing (NDT)**, **ISO 14617-2:2025 / ISA-5.1 P&ID**, **Piping Isometric CAD**, and **Asset Integrity** engineering tools.

Built for [NDT Exchange](https://ndtexchange.com) — used in our free browser-based [Piping Isometric Studio](https://ndtexchange.com/ecosystem/piping-isometric-studio) and engineering calculators.

## Features
- **154 Engineering Icons** across 10 domain modules (see [`DOMAINS.md`](./DOMAINS.md)):
  - **General Diagram Symbols (`general.tsx`):** 20 core **ISO 14617-2:2025** symbols (flow direction, junctions, crossings, adjustability, variability, rotation, motion, actuation, signal line, indicator, alarm, interlock, ground/earth, enclosure, thermal insulation)
  - **Instrumentation & Control (`instrumentation.tsx`):** 12 **ISO 14617 Parts 5 & 6 / ISA-5.1** symbols (pressure gauge, temperature sensor, flow meter, level indicator, transmitter, controller, recorder, switch, orifice flow, flanged thermowell, analyzer, pneumatic signal)
  - **NDT Probes & Hardware (`probes.tsx`):** 0° Straight Beam, Angle Beam, PAUT Array, TOFD Pair, V-Groove Weld, Crack, ECT Bobbin Coil, MPI Yoke, PT Dye Penetrant, RT Gamma Camera, X-Ray Tube, Radiation Trefoil, MFL Floor Scanner, UT Thickness Gauge, IIW V1/V2 Calibration Block, IRIS Rotary Head
  - **Defects & Damage Mechanisms (`defects.tsx`):** Porosity, Slag Inclusion, Lack of Fusion, Incomplete Penetration, Undercut, Pitting, Lamination, Erosion/Thinning, Dent/Gouge, Blister
  - **Industrial Assets & Field Ops (`assets.tsx`):** U-Tube Bundle, Floating Head Exchanger, Boiler Waterwall, Floating Roof Tank, Horton Sphere, Pipeline Riser, Offshore Jacket, Wind Turbine, RVI Drone, Rope Access Technician
  - **QA, Safety & Reporting (`qa-safety.tsx`):** ITP Hold Point, Witness Point, Level III Seal, QR Asset Tag, Permit-to-Work, Hard Hat, Gas Detector, Confined Space, Calibration Certificate, Signed Report
  - **ISO 14617 / ISA-5.1 Valves (`valves.tsx`):** Gate, Globe, Ball, Check, Swing Check, Butterfly, Control, Safety Relief, Needle, Plug, Diaphragm, 3-Way, Balancing, OS&Y, Motorized/Solenoid, Angle, ESD Shutdown
  - **Piping & Fittings (`piping.tsx`):** Weld Neck Flange, Blind Flange, Concentric/Eccentric Reducers, Equal Tee, Tee Outlet Up/Down, Pipe Cross, Spectacle Blind, Y-Strainer, Orifice Plate, 90°/45°/Up/Down Elbows, Pipe Cap, Pipe Support Hanger, Spring Hanger, Drain Point, Flow Arrow, CML Thickness Point, Isometric Grid, Pipe Spool, Running Trap, Steam Trap, Expansion Joint, Rupture Disc, Flame Arrestor, Union, Pipe Anchor, Pipe Guide, Slope Down
  - **Process Equipment & Instruments (`equipment.tsx`):** Pressure Vessel, Shell & Tube Heat Exchanger, Storage Tank, Centrifugal Pump, Field/Panel Instruments, Thermowell, Pressure Tap, Injection Quill, Corrosion Probe
  - **Welding Symbols (`welding.tsx`):** 17 AWS A2.4 / ISO 2553 welding & joint symbols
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

### General Diagram Symbols — ISO 14617-2:2025 (src/general.tsx) (20)

| Icon | Component | SVG |
| :---: | :--- | :--- |
| <img src="./svgs/iso-flow-direction.svg" width="48" height="48" alt="IsoFlowDirectionIcon" /> | `IsoFlowDirectionIcon` | `svgs/iso-flow-direction.svg` |
| <img src="./svgs/iso-flow-bidirectional.svg" width="48" height="48" alt="IsoFlowBidirectionalIcon" /> | `IsoFlowBidirectionalIcon` | `svgs/iso-flow-bidirectional.svg` |
| <img src="./svgs/iso-flow-mass-energy.svg" width="48" height="48" alt="IsoFlowMassEnergyIcon" /> | `IsoFlowMassEnergyIcon` | `svgs/iso-flow-mass-energy.svg` |
| <img src="./svgs/iso-junction-connected.svg" width="48" height="48" alt="IsoJunctionConnectedIcon" /> | `IsoJunctionConnectedIcon` | `svgs/iso-junction-connected.svg` |
| <img src="./svgs/iso-crossing-unconnected.svg" width="48" height="48" alt="IsoCrossingUnconnectedIcon" /> | `IsoCrossingUnconnectedIcon` | `svgs/iso-crossing-unconnected.svg` |
| <img src="./svgs/iso-adjustability.svg" width="48" height="48" alt="IsoAdjustabilityIcon" /> | `IsoAdjustabilityIcon` | `svgs/iso-adjustability.svg` |
| <img src="./svgs/iso-variability-preset.svg" width="48" height="48" alt="IsoVariabilityPresetIcon" /> | `IsoVariabilityPresetIcon` | `svgs/iso-variability-preset.svg` |
| <img src="./svgs/iso-rotation-cw.svg" width="48" height="48" alt="IsoRotationCwIcon" /> | `IsoRotationCwIcon` | `svgs/iso-rotation-cw.svg` |
| <img src="./svgs/iso-rotation-bidirectional.svg" width="48" height="48" alt="IsoRotationBidirectionalIcon" /> | `IsoRotationBidirectionalIcon` | `svgs/iso-rotation-bidirectional.svg` |
| <img src="./svgs/iso-linear-motion.svg" width="48" height="48" alt="IsoLinearMotionIcon" /> | `IsoLinearMotionIcon` | `svgs/iso-linear-motion.svg` |
| <img src="./svgs/iso-oscillation.svg" width="48" height="48" alt="IsoOscillationIcon" /> | `IsoOscillationIcon` | `svgs/iso-oscillation.svg` |
| <img src="./svgs/iso-mechanical-link.svg" width="48" height="48" alt="IsoMechanicalLinkIcon" /> | `IsoMechanicalLinkIcon` | `svgs/iso-mechanical-link.svg` |
| <img src="./svgs/iso-manual-actuator.svg" width="48" height="48" alt="IsoManualActuatorIcon" /> | `IsoManualActuatorIcon` | `svgs/iso-manual-actuator.svg` |
| <img src="./svgs/iso-signal-line.svg" width="48" height="48" alt="IsoSignalLineIcon" /> | `IsoSignalLineIcon` | `svgs/iso-signal-line.svg` |
| <img src="./svgs/iso-indicator.svg" width="48" height="48" alt="IsoIndicatorIcon" /> | `IsoIndicatorIcon` | `svgs/iso-indicator.svg` |
| <img src="./svgs/iso-alarm.svg" width="48" height="48" alt="IsoAlarmIcon" /> | `IsoAlarmIcon` | `svgs/iso-alarm.svg` |
| <img src="./svgs/iso-safety-interlock.svg" width="48" height="48" alt="IsoSafetyInterlockIcon" /> | `IsoSafetyInterlockIcon` | `svgs/iso-safety-interlock.svg` |
| <img src="./svgs/iso-ground-earth.svg" width="48" height="48" alt="IsoGroundEarthIcon" /> | `IsoGroundEarthIcon` | `svgs/iso-ground-earth.svg` |
| <img src="./svgs/iso-boundary-enclosure.svg" width="48" height="48" alt="IsoBoundaryEnclosureIcon" /> | `IsoBoundaryEnclosureIcon` | `svgs/iso-boundary-enclosure.svg` |
| <img src="./svgs/iso-thermal-insulation.svg" width="48" height="48" alt="IsoThermalInsulationIcon" /> | `IsoThermalInsulationIcon` | `svgs/iso-thermal-insulation.svg` |

### Instrumentation & Control — ISO 14617 Parts 5 & 6 / ISA-5.1 (src/instrumentation.tsx) (12)

| Icon | Component | SVG |
| :---: | :--- | :--- |
| <img src="./svgs/inst-pressure-gauge.svg" width="48" height="48" alt="InstPressureGaugeIcon" /> | `InstPressureGaugeIcon` | `svgs/inst-pressure-gauge.svg` |
| <img src="./svgs/inst-temperature-sensor.svg" width="48" height="48" alt="InstTemperatureSensorIcon" /> | `InstTemperatureSensorIcon` | `svgs/inst-temperature-sensor.svg` |
| <img src="./svgs/inst-flow-meter.svg" width="48" height="48" alt="InstFlowMeterIcon" /> | `InstFlowMeterIcon` | `svgs/inst-flow-meter.svg` |
| <img src="./svgs/inst-level-indicator.svg" width="48" height="48" alt="InstLevelIndicatorIcon" /> | `InstLevelIndicatorIcon` | `svgs/inst-level-indicator.svg` |
| <img src="./svgs/inst-transmitter.svg" width="48" height="48" alt="InstTransmitterIcon" /> | `InstTransmitterIcon` | `svgs/inst-transmitter.svg` |
| <img src="./svgs/inst-controller.svg" width="48" height="48" alt="InstControllerIcon" /> | `InstControllerIcon` | `svgs/inst-controller.svg` |
| <img src="./svgs/inst-recorder.svg" width="48" height="48" alt="InstRecorderIcon" /> | `InstRecorderIcon` | `svgs/inst-recorder.svg` |
| <img src="./svgs/inst-switch.svg" width="48" height="48" alt="InstSwitchIcon" /> | `InstSwitchIcon` | `svgs/inst-switch.svg` |
| <img src="./svgs/inst-orifice-flow.svg" width="48" height="48" alt="InstOrificeFlowIcon" /> | `InstOrificeFlowIcon` | `svgs/inst-orifice-flow.svg` |
| <img src="./svgs/inst-thermowell-flanged.svg" width="48" height="48" alt="InstThermowellFlangedIcon" /> | `InstThermowellFlangedIcon` | `svgs/inst-thermowell-flanged.svg` |
| <img src="./svgs/inst-analyzer.svg" width="48" height="48" alt="InstAnalyzerIcon" /> | `InstAnalyzerIcon` | `svgs/inst-analyzer.svg` |
| <img src="./svgs/inst-pneumatic-signal.svg" width="48" height="48" alt="InstPneumaticSignalIcon" /> | `InstPneumaticSignalIcon` | `svgs/inst-pneumatic-signal.svg` |
