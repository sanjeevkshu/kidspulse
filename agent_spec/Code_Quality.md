# Agent Specification: Code Quality & Rigor

## 1. Zero Infinite Render Strict Rule
The following patterns are forbidden to avoid hook feedback loops:
- Updating React Hook states inside standard component bodies without structural triggers.
- Referencing logical reference arrays or objects direct in `useEffect` dependency definitions without stable serialization.
- Hardcoding complex layout widths in state rather than using native `ResizeObserver` callbacks on canvas enclosures.

## 2. Strong Typing Restrictions
- All scenarios must map exactly to predefined category contracts in `./src/types/kids.ts`.
- Mock definitions are forbidden: any interactive task must provide an actual active mathematical simulation loop to determine children's cognitive success indexes.
- No `any` type overrides during system operations.
