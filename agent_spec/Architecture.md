# Agent Specification: Architecture

## 1. System Topology & Decoupled States
The Continuous Learning Progressive (CLP) platform architecture is engineered around a zero-dependency local component loop with server-ready projection hooks. The architecture protects browser environment isolation while enabling deterministic telemetry projections.

```
       +-------------------------------------------------------+
       |                     App.tsx                           |
       |  (Global Orchestrator: State Lift, Theme & Context)   |
       +-----------------------------------+-------------------+
                                           |
                    +----------------------+----------------------+
                    |                                             |
                    v                                             v
       +------------+------------+                  +-------------+-------------+
       |   KidsDashboard.tsx     |                  |     SituationCanvas.tsx   |
       |  (Profile & Sub Navs)   |                  |    (Direct Spatial Engine)|
       +-------------------------+                  +---------------------------+
```

## 2. Architectural Boundaries
1. **Unidirectional Gravity Lift**:
   * All child scout profiles, completed scenarios, and acquired GP (Growth Position Points) remain structural in `App.tsx` state.
   * State changes cascade down through pure functional props. No third-party global state managers or mutation side-effects are permitted.
2. **Modular Isolated Canvas Lifecycle**:
   * Handlers for canvas operations (e.g., ray calculations, vector physics, crank gear ratios) must be executed side-effect free inside individual sandbox states.
   * Sub-components communicating completion signals only notify the master orchestrator upon meeting formal target precision (e.g. angle index exact match < 5%).

## 3. Persistent Scaled Scoring Formula
All development scores (GP) are compiled using a deterministic difficulty-multiplier coefficient based directly on target age-group brackets:
$$GP_{final} = \frac{\text{Challenge Base Points}}{\text{Calibration Ratio}} \times (Age \times \delta)$$

This architecture guarantees modular regression proof environments, ready to transition seamlessly to Firestore synchronization.
