# `@ndtexchange/icons` — Engineering Domain Organization

Icons in `packages/ndt-icons/src/` are organized by **engineering domain** rather than individual ISO part numbers, so developers can easily browse, import, and maintain symbols.

| File | Engineering Domain | What Belongs Inside | Standard Alignment | Status |
| --- | --- | --- | --- | --- |
| `general.tsx` | **General Diagram Symbols** | Flow arrows, bidirectional flow, junctions, crossings, variability, adjustability, rotation, linear motion, oscillation, interlocks, alarms, ground/earth, boundaries, thermal insulation | ISO 14617-2:2025 | Active |
| `piping.tsx` | **Piping & Connections** | Elbows, tees, reducers, flanges, blind/spectacle flanges, expansion joints, strainers, flame arrestors, couplings, flexible hoses, nozzles | ISO 14617 Part 3 / ASME B31.3 | Active |
| `valves.tsx` | **Valves, Dampers & Actuators** | Gate, globe, ball, check, butterfly, relief/PSV, control, diaphragm, needle, plug, 3-way valves, manual/pneumatic/hydraulic/solenoid actuators | ISO 14617 Parts 4 & 8 | Active |
| `instrumentation.tsx` | **Instrumentation & Control** | Pressure/temp/flow/level gauges, transmitters, controllers, recorders, switches, orifice plates, thermowells, sensors, signal lines | ISO 14617 Parts 5 & 6 / ISA-5.1 | Active |
| `equipment.tsx` | **Process & Rotating Equipment** | Vessels, columns, storage tanks, heat exchangers, pumps, compressors, fans, mixers/agitators, filters, separators, cooling towers | ISO 14617 Parts 9 & 11 | Active |
| `welding.tsx` | **Welding & Joint Symbols** | Fillet, V-groove, U-groove, bevel, J-groove, square butt, flare, plug/slot, weld-all-around, field weld | AWS A2.4 / ISO 2553 | Active |
| `probes.tsx` | **NDT Probes & Indications** | Straight/angle beam UT, PAUT arrays, TOFD pairs, eddy current coils, RT sources, crack/LOF/porosity/corrosion defects, CML points | NDT Exchange / ASME Sec V | Active |

## Notes

- **ISO 14617-1** (*General information and indexes*) defines rules and indexes only — it does not contain drawable graphical symbols.
- All icons use `baseProps(size)` from `src/shared.ts` (`viewBox="0 0 24 24"`, single-stroke `strokeWidth={1.75}`, `currentColor`).
