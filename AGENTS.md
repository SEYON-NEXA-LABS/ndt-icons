# @ndtexchange/icons — Agent Guidelines

## Icon Design Rules
- **Single-Stroke, No Fill:** Every icon MUST use `baseProps(size)` (`viewBox="0 0 24 24"`, `fill="none"`, `stroke="currentColor"`, `strokeWidth={1.75}`, `strokeLinecap="round"`, `strokeLinejoin="round"`).
- **Smooth Transitions (Zero Sharp Edges):** Never use raw `<polygon>` elements or sharp `0`-radius rectangles. Use `<path>` with smooth `Q` / `A` corners and `<rect>` with `rx >= 1.25`.
- **Standard Reference Only:** Use ISO 14617 / ISA-5.1 / ASME Y14.5 conventions as reference geometry, but author every SVG cleanly in this package's uniform style.

## File Organization
- `src/shared.ts` — `NdtIconProps`, `baseProps`, `downloadIconAsSvg`
- `src/probes.tsx` — NDT probes, welds & defects
- `src/valves.tsx` — ISO 14617 / ISA-5.1 valves
- `src/piping.tsx` — Piping fittings, elbows, reducers, supports & CML
- `src/equipment.tsx` — Vessels, tanks, heat exchangers, pumps & ISA-5.1 instruments
- `src/index.tsx` — Barrel re-exports only

## Verification
- After adding or editing any icon, run `npm run export:svgs` to regenerate `svgs/*.svg` and `npm run typecheck` to verify TypeScript.
