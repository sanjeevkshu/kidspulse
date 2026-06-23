/**
 * Continuous Learning Progressive (CLP) - Markdown Backed CMS Store
 * Fully authorable markdown files representing editorial sections & simulation pedagogy.
 */

export const LANDING_CMS = {
  whoWeAreHero: `
# The Mindful Guild For Tactile Intelligence

We are a dedicated group of field scientists, pediatric neurologists, and master artisans working to restore the balance of human development.
  `,

  whoWeAreEditorial: `
Our era has traded the physical coordinates of reality for abstract glass screens. When a child swipes a continuous feed, they activate rapid-reward circuitry but bypass the crucial proprioceptive and spatial-logical loops that guided our ancestors out of caves and into the stars.

We built the **Continuous Learning Progressive (CLP)** database of cognitive scenarios to assess and safely recalibrate these core baselines. Our collective does not build apps to keep children hooked; we build interactive cognitive scaffolds to help teachers and parents evaluate a child’s active connection to the gravity, light, ecology, and social networks of the real world.
  `,

  aboutInitiativeOverview: `
# Continuous Learning Progressive (CLP) Model

The CLP calibration system is designed as an alternative to traditional verbal-abstract intelligence tests (such as standard digital block designs, IQ questionnaire tools, or abstract number repetition).

We calibrate **tactile, sensory, eco-aligned, and cooperative capacities** through high-fidelity physical simulation.

### Core Curriculums:
1. **Bio Ecosystem Identification (Taxonomy & Shadows)**: Calibrates seasonal awareness, solar shadow tracking, and vegetable/root categorization.
2. **Mechanical Physics & Gearing**: Evaluates speed-ratios, weight counterbalance, and tactile leverage feedback.
3. **Auditory Sensory Processing**: Measures deep sequence-listening, volume/tone distinction, and nature frequency matching.
4. **Relational Social Equilibrium**: Assesses cooperative community distribution, hospitality rules, and elder honorable priorities.
  `,

  aboutGuidelines: `
### Parental / Educator Integration Guidelines
- **Zero-Coercion Exploration**: Do not spoon-feed answers to the child. Let them adjust sliders and observe mechanical gravity balance outcomes in real-time.
- **Cross-Category Recommendations**: Once a child handles a specific challenge, the system recommends adjacent exercises in the same category to lock in the neural pathways.
- **Micro-Contrast Control**: Switch visual contrasts using the toggle in the header to preserve eye-safety during late-afternoon assessment sessions.
  `
};

export const FOUNDERS_CMS = [
  {
    icon: "🔬",
    name: "Dr. Helen S. Thome",
    role: "Developmental Neuro-Cognition, PhD",
    email: "thome@clp-research.org",
    bio: `
Pioneered research on "Touchscreen Atrophy Spectrum." Helen maps spatial grid-cell alignment in micro-environments to verify kinetic intelligence retention.
    `
  },
  {
    icon: "🧭",
    name: "George Vance",
    role: "Biomechanical Field Guide, MSc",
    email: "vance@clp-research.org",
    bio: `
Believes physical wood, clay, rope, and steel friction are the absolute finest teachers of mathematical gravity. George devises our raw environment simulation rigs.
    `
  },
  {
    icon: "🌱",
    name: "Dr. Linnea Chen",
    role: "Eco-Pedagogy & Circadian Systems",
    email: "chen@clp-research.org",
    bio: `
Tracks sleep biological profiles when exposed to sunlight shadow transitions. Linnea structures the tactile botany and family hospitality modules.
    `
  }
];

export const SIMULATION_CMS_MAP: Record<string, string> = {
  // 1. Bio Ecosystem
  'sc_sun_shadow': `
### Botanical Guidance & Shadow Alignment
*At high noon, the sun reaches its zenith directly overhead, rendering the shortest possible shadow pointing due North.*

**Why this matters:**
This calibration test measures a child's understanding of **circadian light rhythms** vs. flat digital clocks. Understanding the sun\\'s solar movement is a historic building block of spatial intelligence and geographical navigation.
  `,
  'sc_sun_shadow_jr': `
### Solar Coordinate Integration
*As children grow, they transition from sensory recognition to geometric angular awareness.*

**Why this matters:**
This Jr. Pioneer challenge requires calibrating shadow coordinate paths against the changing celestial arc. It exercises spatial rotation without GPS assistance.
  `,

  // 2. Family Relations
  'sc_fam_1': `
### Sourdough Split - Hospitality Dynamics
*Traditional arithmetic teaches dividing 1.0 by 3 clinical parts. Human family systems require mindful hospitality.*

**Why this matters:**
Prioritizing center pieces to elders represents **social cohesion** and respect hierarchy. This test measures emotional equilibrium and intergenerational logic, which algorithms fail to capture.
  `,
  'sc_fam_2': `
### Family Reunion Harmony
*Seating quiet, soft-spoken grandparents next to patient story-listeners fosters human connections.*

**Why this matters:**
This physical arrangement problem tests relational logic—understanding complex family needs, sensory comfort matching, and spatial placement.
  `,

  // 3. Mechanical Physics
  'sc_gears_young': `
### Gear-Ratio Torque Bridge
*Physical tooth gears translate spinning kinetic motion into mechanical leverage to lift real weight.*

**Why this matters:**
This exercise tests applied force-prediction. By putting the **medium gear** in place, the path connects properly, activating mechanical kinetic understanding.
  `,

  // 4. Sensory Volume
  'sc_sounds': `
### Auditory Harmony & Ecosystem Signals
*Re-aligning the mind to identify individual animal signals from dense ecosystem acoustics.*

**Why this matters:**
Algorithmic music is highly compressed, causing auditory fatigue. Repeating distinct wildlife frequencies (Owl, Frog, Woodpecker) assesses sensory buffer memory.
  `,

  // 5. Proportional scale
  'sc_balance_jr': `
### Dual-Pan Weight Equalizer
*Leverage and weight equivalence operate on raw mathematical torque (Force × Distance).*

**Why this matters:**
Balancing weight bars fosters quantitative volume logic, far superior to typing abstract numbers in a computer box.
  `,

  // 6. Leaves taxonomy
  'sc_leaves_all': `
### Structural Botany Taxonomy
*Observing morphology allows classification of diverse natural structures.*

**Why this matters:**
Identifying compound vein paths calibrates visual pattern recognition on natural materials rather than cartoon icons.
  `
};
