import { KidScenario, BenchmarkCompare } from '../types/kids';

export const BENCHMARKS: BenchmarkCompare[] = [
  {
    metric: "Spatial Navigation & Orientation",
    traditionalName: "Spatial Rotation & Maze Tests",
    traditionalFocus: "Drawing pencil lines on printed papers or turning abstract plastic blocks.",
    clpRecalibration: "Direct sunlight shadow tracking and biological markers navigation (moss alignment).",
    todayRisk: "Over-reliance on automatic GPS turn signals, causing spatial memory atrophy.",
    humanSkillTarget: "Environmental mental-mapping, celestial awareness, and circadian alignment.",
    kidTargetAge: "Ages 4 - 10"
  },
  {
    metric: "Mechanical Physics & Engineering",
    traditionalName: "Block Design & Assembly Indices",
    traditionalFocus: "Replicating static mosaics using pre-colored wooden cubes.",
    clpRecalibration: "Completing physical gear trains, evaluating mechanical ratios, and cranking friction levers.",
    todayRisk: "Viewing flat screen swiping, thinking machines can assemble and craft with zero effort.",
    humanSkillTarget: "Applied hand-to-medium coordination, resistance-feedback cognition, and physical gravity evaluation.",
    kidTargetAge: "Ages 5 - 10"
  },
  {
    metric: "Auditory Processing & Memory",
    traditionalName: "Digit Span & Auditory Memory Indices",
    traditionalFocus: "Repeating back random series of numbers muttered by an examiner.",
    clpRecalibration: "Decoding sound tapestries: tracing frequencies, rhythm sequences, and forest signals.",
    todayRisk: "Constant auditory noise from compressed high-frequency algorithmic audio tracks.",
    humanSkillTarget: "Sensory attention depth, biological frequency decoding, and organic resonance matching.",
    kidTargetAge: "Ages 4 - 8"
  },
  {
    metric: "Quantitative Balance & Resourcefulness",
    traditionalName: "Arithmetic Reasoning Test Subsets",
    traditionalFocus: "Solving standard textbook word math problems with abstract symbols.",
    clpRecalibration: "Leveraging dual-pan mechanical scales, proportional weights barter, and natural density sizing.",
    todayRisk: "Typing everything into mechanical calculators, losing touch of physical numbers size.",
    humanSkillTarget: "Proportional logic, structural gravity awareness, and collaborative transaction value.",
    kidTargetAge: "Ages 6 - 10"
  },
  {
    metric: "Botanical & Biological Classification",
    traditionalName: "Similarities & Picture Completion Scales",
    traditionalFocus: "Selecting cards of corporate items that belong in the same generic bucket.",
    clpRecalibration: "Taxonomy of raw elements: categorizing leaf veins, root systems, and soil conditions.",
    todayRisk: "Scrolling abstract emojis, forgetting real natural structures, plants, and animal behaviors.",
    humanSkillTarget: "Applied morphological deduction, tactile botany, and ecological systemic intelligence.",
    kidTargetAge: "Ages 4 - 10"
  }
];

export const KIDS_SCENARIOS: KidScenario[] = [
  // ==========================================
  // --- 1. HUMAN FAMILY EVENT AND RELATIONS ---
  // ==========================================
  {
    id: 'sc_fam_1',
    title: 'The Autumn Feast Sharing',
    discipline: 'arts',
    category: 'Human Family Event and Relations',
    icon: 'Users',
    description: 'The whole family is sitting around a wooden campfire table. Help Maya divide a freshly baked artisan sourdough loaf so everyone feels highly respected and happy.',
    ageGroup: 'young',
    themeColor: '#437A47',
    cognitiveFocus: 'Social Equilibrium & Mindful Equity Sharing',
    recalibrationContrast: 'Direct calculated algorithms vs. Human respect dynamics & elder honorable hospitality',
    stages: [
      {
        id: 'fam_1_s1',
        title: 'The Honorable Slice',
        illustrationType: 'leaves',
        prompt: 'Your beloved elderly Grandmother, your hungry younger cousin, and your parent are at the table. How do you mindfully share the bread slices?',
        audioPromptText: 'Kindness and respect bind families. Let\'s resolve this sharing challenge.',
        interactiveType: 'click-option',
        options: [
          { id: 'f1_o1', text: 'Give the largest, warmest center slice to Grandmother first as a token of high honor', isCorrect: true, feedback: 'Wonderful! Honoring elders with hospitality is a beautiful pillar of human family relations.', iqScoreBonus: 25 },
          { id: 'f1_o2', text: 'Eat the premium warm center yourself and pass the hard crusts to others', isCorrect: false, feedback: 'Bypassing others raises familial tension. We must think about everyone!', iqScoreBonus: 0 },
          { id: 'f1_o3', text: 'Split the bread purely into molecular identical weights with zero regard to human age or comfort', isCorrect: false, feedback: 'Pure clinical measurement lacks human warmth and family consideration.', iqScoreBonus: 5 }
        ]
      }
    ]
  },
  {
    id: 'sc_fam_2',
    title: 'The Reunion Seating Balance',
    discipline: 'arts',
    category: 'Human Family Event and Relations',
    icon: 'Users',
    description: 'Solve the seating arrangement for the big family reunion where quiet storytellers and cheerful small kids must sit harmoniously together.',
    ageGroup: 'junior',
    themeColor: '#2E5A35',
    cognitiveFocus: 'Relational Intelligence & Spatial Social Arrangements',
    recalibrationContrast: 'Algorithmic social networking feeds vs. Empathetic face-to-face spatial coordination',
    stages: [
      {
        id: 'fam_2_s1',
        title: 'Empathetic Circle Seat',
        illustrationType: 'balance',
        prompt: 'To create a warm fire circle, who is the best person to seat adjacent to Grandpa Lee, who has beautiful stories to tell but speaks softly?',
        audioPromptText: 'Listen closely to what each family member needs to feel connected.',
        interactiveType: 'click-option',
        options: [
          { id: 'f2_o1', text: 'Aiden, the attentive junior scout who loves listening to old woodsman lore', isCorrect: true, feedback: 'Splendid! This sparks an invaluable bond and provides Grandpa with a dedicated, loving listener.', iqScoreBonus: 30 },
          { id: 'f2_o2', text: 'A noisy ticking mechanical windup gear machine', isCorrect: false, feedback: 'This would drown out his voice entirely!', iqScoreBonus: 0 },
          { id: 'f2_o3', text: 'Leave the adjacent wooden bench completely empty to minimize sound', isCorrect: false, feedback: 'Elders flourish when flanked with cheerful intergenerational companionship.', iqScoreBonus: 5 }
        ]
      }
    ]
  },
  {
    id: 'sc_fam_3',
    title: 'The Sibling Secret Gift',
    discipline: 'arts',
    category: 'Human Family Event and Relations',
    icon: 'Users',
    description: 'Your younger brother is sad because his clay boat broke. Choose a mindful gesture to teach emotional resilience and kinship.',
    ageGroup: 'young',
    themeColor: '#3C763D',
    cognitiveFocus: 'Empathetic Calibrations & Resilient Kinship Support',
    recalibrationContrast: 'Materialistic toy replacement vs. Mindful shared repair & hand-crafted sympathy',
    stages: [
      {
        id: 'fam_3_s1',
        title: 'Emotional Support',
        illustrationType: 'leaves',
        prompt: 'How can you best support your sad brother to help him feel better about his broken boat?',
        audioPromptText: 'Brothers and sisters stand together. How can you help him mend?',
        interactiveType: 'click-option',
        options: [
          { id: 'f3_o1', text: 'Help him gather pine needles and sticky pine sap to cooperatively repair the boat', isCorrect: true, feedback: 'Outstanding. Co-repairing builds high resilience and strengthens emotional siblings bonds!', iqScoreBonus: 25 },
          { id: 'f3_o2', text: 'Tell him to stop complaining and play with his screen games alone', isCorrect: false, feedback: 'Dismissing sibling sadness erodes mutual trust and family support systems.', iqScoreBonus: 0 },
          { id: 'f3_o3', text: 'Throw the broken clay toy into the river and promise to buy a plastic one', isCorrect: false, feedback: 'Replacing hand-made toys with plastic discourages care and creative problem-solving.', iqScoreBonus: 5 }
        ]
      }
    ]
  },
  {
    id: 'sc_fam_4',
    title: 'Ancestry Storytelling Circle',
    discipline: 'arts',
    category: 'Human Family Event and Relations',
    icon: 'Users',
    description: 'At the annual campfire gathering, coordinate the ancestral story-sharing circle based on respecting generation gaps and historic age hierarchy.',
    ageGroup: 'junior',
    themeColor: '#1E4620',
    cognitiveFocus: 'Generational Sensitivity & Cultural Respect',
    recalibrationContrast: 'Disordered group shouting vs. Systematic chronological respect flow',
    stages: [
      {
        id: 'fam_4_s1',
        title: 'Storytelling Flow',
        illustrationType: 'leaves',
        prompt: 'To establish a beautiful narrative flow, in what sequence should family members share ancient migration stories?',
        audioPromptText: 'Historical memories are passed down through wisdom lines. Think about the sequence.',
        interactiveType: 'click-option',
        options: [
          { id: 'f4_o1', text: 'Start with senior elders, then parents, then juniors, tracking the historic chronological timeline', isCorrect: true, feedback: 'Fabulous! This honors the wisdom chain and teaches youth the deep roots of their line.', iqScoreBonus: 30 },
          { id: 'f4_o2', text: 'Let everyone shout out of order, prioritizing whoever has the loudest voice', isCorrect: false, feedback: 'Shouting cascades into confusion, causing elders and quiet members to stay silent.', iqScoreBonus: 0 },
          { id: 'f4_o3', text: 'Exclude the young children completely from the storytelling circle to maintain silence', isCorrect: false, feedback: 'Kids should listen! Excluding them cuts the vital thread of generational oral histories.', iqScoreBonus: 5 }
        ]
      }
    ]
  },
  {
    id: 'sc_fam_5',
    title: 'The Birthday Picnic Division',
    discipline: 'arts',
    category: 'Human Family Event and Relations',
    icon: 'Users',
    description: 'Help split a heavy basket of fresh field wild strawberries evenly between the twin siblings in a way that values mutual helper roles.',
    ageGroup: 'young',
    themeColor: '#2E5A35',
    cognitiveFocus: 'Proportional Sharing & Peer Harmony',
    recalibrationContrast: 'Competitive grabbing vs. Cooperative peer distribution & gratitude',
    stages: [
      {
        id: 'fam_5_s1',
        title: 'Berry Balancing',
        illustrationType: 'balance',
        prompt: 'How do you divide the strawberry harvest for the twins so they both feel appreciated and ready to work in harmony?',
        audioPromptText: 'A balanced harvest brings a happy family. Find the harmonious resolution.',
        interactiveType: 'click-option',
        options: [
          { id: 'f5_o1', text: 'Let them count out the berries together, thanking each other for gathering them', isCorrect: true, feedback: 'Exemplary. Integrating cooperative counting with mutual gratitude prevents sibling rivalry!', iqScoreBonus: 25 },
          { id: 'f5_o2', text: 'Give the entire basket to the sibling who runs faster to reward physical strength', isCorrect: false, feedback: 'This causes sibling jealousy and discourages mutual helpfulness.', iqScoreBonus: 0 },
          { id: 'f5_o3', text: 'Dump the berries onto the floor and let them scramble to grab as many as possible', isCorrect: false, feedback: 'This teaches aggressive hoarding instead of respectful sharing.', iqScoreBonus: 0 }
        ]
      }
    ]
  },

  // ==========================
  // --- 2. BIO ECOSYSTEM ---
  // ==========================
  {
    id: 'sc_bio_1',
    title: 'The Secret of the Sun Dial',
    discipline: 'health',
    category: 'Bio Ecosystem',
    icon: 'Sun',
    description: 'You are walking in the mossy oak woods and want to find which way is North. Learn to read the direction of tree shadows to navigate home safely, just like ancient explorers!',
    ageGroup: 'young',
    themeColor: '#1E4620',
    cognitiveFocus: 'Solar Shadow Tracking & Spatial Mapping',
    recalibrationContrast: 'GPS app routing dependency vs. Natural Solar Guidance intelligence',
    stages: [
      {
        id: 'bio_1_s1',
        title: 'Shadow Alignment',
        illustrationType: 'sun-shadow',
        prompt: 'Look at the giant dial on the ground! The Sun is shining on the wooden stick. Can you adjust the Sun Dial slider to make the shadow point directly to the Mossy Stone (North)?',
        audioPromptText: 'Let\'s orient our path using natural shadows! Slide the sun to paint the correct direction.',
        interactiveType: 'drag-lever',
        gameConfig: {
          sliderMin: 6,
          sliderMax: 18,
          correctValue: 12,
          promptTarget: 'Move the slider until the shadow lines up directly with the green mossy stone at the top.',
          mossAngle: 'North'
        }
      }
    ]
  },
  {
    id: 'sc_bio_2',
    title: 'The Scout Compass Riddle',
    discipline: 'arts',
    category: 'Bio Ecosystem',
    icon: 'Compass',
    description: 'A more complex navigation puzzle. Read Moss growth patterns and tree shadow scales to guide your path out of a canyon!',
    ageGroup: 'junior',
    themeColor: '#437A47',
    cognitiveFocus: 'Trigonometric Space Alignment & Botanical Indicators',
    recalibrationContrast: 'Digital screen-mapping dependency vs. Circadian Compass instinct',
    stages: [
      {
        id: 'bio_2_s1',
        title: 'Moss Clue Navigation',
        illustrationType: 'sun-shadow',
        prompt: 'You notice that green wet moss only grows on the North side of the trees. If the morning shadow of the stick points West, and the moss is on your left, which direction should you walk to go towards the river (East)?',
        audioPromptText: 'Listen to the natural compass. Look closely at the tree trunk!',
        interactiveType: 'click-option',
        options: [
          { id: 'b2_o1', text: 'Turn 180 Degrees Away from the Moss', isCorrect: false, feedback: 'Not quite! Walking away from North will head towards South, not East.', iqScoreBonus: 0 },
          { id: 'b2_o2', text: 'Turn 90 Degrees Clockwise from the Moss Side', isCorrect: true, feedback: 'Brilliant! Since the Moss is North, a 90-degree turn clockwise leads you directly East! Nature was your compass!', iqScoreBonus: 25 },
          { id: 'b2_o3', text: 'Walk directly towards the Mossy Trunk', isCorrect: false, feedback: 'That will head North, where the weather gets chilly.', iqScoreBonus: 0 }
        ]
      }
    ]
  },
  {
    id: 'sc_bio_3',
    title: 'Birds of the Deep Woods',
    discipline: 'health',
    category: 'Bio Ecosystem',
    icon: 'Radio',
    description: 'Calm down your eyes and activate your ears. Tracing birds and insect frequencies to crack the wooden gate combo code!',
    ageGroup: 'young',
    themeColor: '#1E4620',
    cognitiveFocus: 'Auditory Memory Span & Sound Frequency Isolation',
    recalibrationContrast: 'High-frequency alert sirens vs. Natural harmonic rhythm recollection',
    stages: [
      {
        id: 'bio_3_s1',
        title: 'Chorus Lock Code',
        illustrationType: 'sounds',
        prompt: 'Listen to the bird calls. The lock will play a sensory song pattern. Can you repeat the bird sequence exactly to open the lock?',
        audioPromptText: 'Listen carefully. Close your eyes and catch the forest melody.',
        interactiveType: 'tap-sequence',
        gameConfig: {
          sequence: ['owl', 'frog', 'woodpecker'],
          availableSounds: [
            { id: 'owl', label: '🦉 Wise Owl (Low Hoot)', path: 'hoot' },
            { id: 'frog', label: '🐸 Mud Frog (Deep Croak)', path: 'croak' },
            { id: 'woodpecker', label: '🐦 Woodpecker (Fast Tap)', path: 'tap' }
          ]
        }
      }
    ]
  },
  {
    id: 'sc_bio_4',
    title: 'The Sensory Forester',
    discipline: 'arts',
    category: 'Bio Ecosystem',
    icon: 'Leaf',
    description: 'Be a botanical detective! Sort leaf veins and organic properties, learning to recognize forest species instead of looking them up online.',
    ageGroup: 'junior',
    themeColor: '#437A47',
    cognitiveFocus: 'Morphological Taxonomy & Visual Recognition',
    recalibrationContrast: 'Algorithmic computer-vision vs. Biological pattern analysis and tactile features',
    stages: [
      {
        id: 'bio_4_s1',
        title: 'Veins & Outlines Matching',
        illustrationType: 'leaves',
        prompt: 'You have three leaves in your hand: an Oak Leaf (wavy rounded lobes), a Maple Leaf (pointed hand-like segments), and a Pine branch (thin needles). Can you categorize the Oak Leaf correctly?',
        audioPromptText: 'Look at the beautiful structures painted by nature!',
        interactiveType: 'classify-leaves',
        options: [
          { id: 'b4_o1', text: 'Wavy Lobes (Oak Group)', isCorrect: true, feedback: 'Incredibly smart! Lobed edges look like mini soft clouds, which guides water to the oak trunk.', iqScoreBonus: 25 },
          { id: 'b4_o2', text: 'Pointed Stars (Maple Group)', isCorrect: false, feedback: 'Pointy edges belong to maple trees, which drop wing-like helical seeds.', iqScoreBonus: 0 },
          { id: 'b4_o3', text: 'Needle Bunches (Pine Group)', isCorrect: false, feedback: 'Pine leaves are needle-thin to survive ice and snow.', iqScoreBonus: 0 }
        ]
      }
    ]
  },
  {
    id: 'sc_bio_5',
    title: 'Soil Moisture Detective',
    discipline: 'health',
    category: 'Bio Ecosystem',
    icon: 'Leaf',
    description: 'Analyze diverse forest soils to choose where seeds will receive optimal natural nourishment during dry seasons.',
    ageGroup: 'young',
    themeColor: '#1E4620',
    cognitiveFocus: 'Geological Material Sizing & Moisture Content',
    recalibrationContrast: 'Chemical soil analysis devices vs. Tactile moisture and soil density inspection',
    stages: [
      {
        id: 'bio_5_s1',
        title: 'Selecting Fertile Soil',
        illustrationType: 'leaves',
        prompt: 'To plant wild acorn seeds, you have loose dry sand, crumbly rich dark loam, and hard packed stone clay. Which soil holds moisture best for young roots?',
        audioPromptText: 'Squeeze the damp soil in your hands to feel the moisture holding power.',
        interactiveType: 'click-option',
        options: [
          { id: 'b5_o1', text: 'Damp, dark crumbly loam soil rich in broken-down forest leaves', isCorrect: true, feedback: 'Fabulous! Loam contains rich organic humus that retains water perfectly like a natural sponge.', iqScoreBonus: 25 },
          { id: 'b5_o2', text: 'Coarse pale river sand that drops all water instantly', isCorrect: false, feedback: 'Sand fails to capture moisture, causing fragile seeds to dry up and fade.', iqScoreBonus: 0 },
          { id: 'b5_o3', text: 'Rock-hard baked dry red clay that roots cannot penetrate', isCorrect: false, feedback: 'Dry clay acts like concrete, blocking water ingress and choking delicate roots.', iqScoreBonus: 5 }
        ]
      }
    ]
  },

  // ===================================
  // --- 3. DAY TO DAY LIFE SCENARIOS ---
  // ===================================
  {
    id: 'sc_day_1',
    title: 'The Walk of Safe Crossings',
    discipline: 'health',
    category: 'Day to Day Life Scenarios',
    icon: 'Compass',
    description: 'Learn the natural spatial orientation rules for walking along forest margins and trails where vehicles or animal riders might cross paths.',
    ageGroup: 'young',
    themeColor: '#1E4620',
    cognitiveFocus: 'Tactile Environmental Safety & Reaction Instinct',
    recalibrationContrast: 'Digital hazard maps vs. Constant ocular sensory peripheral monitoring',
    stages: [
      {
        id: 'day_1_s1',
        title: 'Walk Side Choice',
        illustrationType: 'sun-shadow',
        prompt: 'When walking down a curved dirt country road without sidewalks, which side should you stand on to keep safe from oncoming riders?',
        audioPromptText: 'Think about active visibility between self and the rider.',
        interactiveType: 'click-option',
        options: [
          { id: 'd1_o1', text: 'The side facing oncoming traffic so you can make absolute eye contact', isCorrect: true, feedback: 'Perfect! Always walk facing the oncoming flow. Your eyes are your natural shield!', iqScoreBonus: 25 },
          { id: 'd1_o2', text: 'The side with your back turned down so you walk in the same direction', isCorrect: false, feedback: 'Too risky! If your back is turned, you cannot observe the trajectory of approaching hazards.', iqScoreBonus: 0 },
          { id: 'd1_o3', text: 'In the center of the road where the dirt is flat and smooth', isCorrect: false, feedback: 'Walking in the exact center compromises safe passing buffers.', iqScoreBonus: 0 }
        ]
      }
    ]
  },
  {
    id: 'sc_day_2',
    title: 'The Lost Key Gravitational Logic',
    discipline: 'skills',
    category: 'Day to Day Life Scenarios',
    icon: 'Key',
    description: 'Solve a mechanical mystery. Maya misplaced her vintage heavy brass house key during her daily country chores. Apply gravity and chronology to search logically.',
    ageGroup: 'junior',
    themeColor: '#2E5A35',
    cognitiveFocus: 'Chronological Logic & Density Physics Tracking',
    recalibrationContrast: 'Bluetooth tracker alarms vs. Logical gravitational reconstruction of lost mass',
    stages: [
      {
        id: 'day_2_s1',
        title: 'Sinking Mass Trail',
        illustrationType: 'leaves',
        prompt: 'Maya first gathered dry Oak leaves, then stepped heavily through the marshy swamp boots washer, and lastly crawled on the soft pine-needle terrace. Where did the heaviest brass key sink?',
        audioPromptText: 'Heavy objects possess immense gravity and sink quickly in soft states.',
        interactiveType: 'click-option',
        options: [
          { id: 'd2_o1', text: 'Deep in the soft mud where she washed her boots, because heavy brass drops immediately under friction', isCorrect: true, feedback: 'Incredible analytical reasoning! The boots-washing water loosened the pocket, and heavy brass sank straight down into the soft mud.', iqScoreBonus: 30 },
          { id: 'd2_o2', text: 'Resting light as air on top of the dry oak leaves', isCorrect: false, feedback: 'Brass behaves with high density; it would slice through loose dry leaf stacks.', iqScoreBonus: 0 },
          { id: 'd2_o3', text: 'Suspended midway inside a bush on pine-needle stalks', isCorrect: false, feedback: 'A metal key has no hooks and will fall to the soil floor.', iqScoreBonus: 5 }
        ]
      }
    ]
  },
  {
    id: 'sc_day_3',
    title: 'Mindful Water Carrying',
    discipline: 'health',
    category: 'Day to Day Life Scenarios',
    icon: 'Calendar',
    description: 'Learn to walk with perfect posture and balance while carrying a full wooden jar of clear mountain stream water back to camp.',
    ageGroup: 'young',
    themeColor: '#1E4620',
    cognitiveFocus: 'Fluid Equilibrium & Centered Posture Control',
    recalibrationContrast: 'Apathetic rushing vs. Calibrated kinetic strides & muscle awareness',
    stages: [
      {
        id: 'day_3_s1',
        title: 'Fluid Balance Move',
        illustrationType: 'balance',
        prompt: 'To carry 5 liters of water in a clay pot over muddy stones, how should your feet and eyes move?',
        audioPromptText: 'Unify physical focus. Let your body act as a steady balance scale.',
        interactiveType: 'click-option',
        options: [
          { id: 'd3_o1', text: 'Keep knees slightly bent, step heel-to-toe with smooth strides, looking three steps ahead', isCorrect: true, feedback: 'Outstanding balance! Bending knees lowers your center of gravity, and heel-to-toe steps absorb shock, preventing water sloshing.', iqScoreBonus: 25 },
          { id: 'd3_o2', text: 'Sprint as fast as possible on tiptoes to finish the chore before water leaks', isCorrect: false, feedback: 'Sprinting causes erratic splashing and often ends in a painful tumble.', iqScoreBonus: 0 },
          { id: 'd3_o3', text: 'Stare completely at your feet and walk sideways with stiff locked legs', isCorrect: false, feedback: 'Sidewalking with locked joints amplifies bumps, sloshing more water out of the pot.', iqScoreBonus: 5 }
        ]
      }
    ]
  },
  {
    id: 'sc_day_4',
    title: 'Campfire Embers Safety',
    discipline: 'skills',
    category: 'Day to Day Life Scenarios',
    icon: 'Calendar',
    description: 'Help ensure the overnight campsite stays perfectly safe. Learn how to correctly secure hot charcoal embers in the forest.',
    ageGroup: 'junior',
    themeColor: '#2E5A35',
    cognitiveFocus: 'Kinetic Heat Dousing & Boundary Prevention',
    recalibrationContrast: 'Pushing digital water buttons vs. Real-world thermodynamic fire control',
    stages: [
      {
        id: 'day_4_s1',
        title: 'Cooling the Coals',
        illustrationType: 'leaves',
        prompt: 'The campfire has burnt down to glowing red charcoal. You have no water left in your clay jar. Which natural resource stops fire flare-ups reliably?',
        audioPromptText: 'Fires require oxygen and heat. How can we smother the fuel source safely?',
        interactiveType: 'click-option',
        options: [
          { id: 'd4_o1', text: 'Dampen and shovel cold river sand over the coals and stir until no heat radiates', isCorrect: true, feedback: 'Brilliant! Sand deprives the fire of oxygen and acts as a heat sink, sealing embers in a safe vault.', iqScoreBonus: 30 },
          { id: 'd4_o2', text: 'Pile dry birch tree bark on top to block the air breeze', isCorrect: false, feedback: 'Oh no! Dry birch bark contains natural flammable oils and will cause a dangerous fire flare-up!', iqScoreBonus: 0 },
          { id: 'd4_o3', text: 'Furl a giant blanket of dry oak leaves and scatter them across the hot ash', isCorrect: false, feedback: 'Dry leaves are highly flammable kindling and will restart the fire campfire.', iqScoreBonus: 5 }
        ]
      }
    ]
  },
  {
    id: 'sc_day_5',
    title: 'The Dark Room Adaptation',
    discipline: 'health',
    category: 'Day to Day Life Scenarios',
    icon: 'Calendar',
    description: 'Learn how human eyes adapt to night environments when moving from a bright glowing hearth into the starlit orchard woods.',
    ageGroup: 'young',
    themeColor: '#1E4620',
    cognitiveFocus: 'Circadian Optic Adaptation & Sensory Attunement',
    recalibrationContrast: 'Instantly flashing phone torches vs. Patient biological night-vision development',
    stages: [
      {
        id: 'day_5_s1',
        title: 'Developing Night Vision',
        illustrationType: 'sun-shadow',
        prompt: 'As you step out into the dark orchard to fetch firewood, everything looks pitch-black. What is the correct way to adjust your eyes?',
        audioPromptText: 'Night eyes require quiet patience. Give your biology time to shift.',
        interactiveType: 'click-option',
        options: [
          { id: 'd5_o1', text: 'Keep eyes relaxed, avoid bright torches, and wait three minutes in dim light for pupils to expand', isCorrect: true, feedback: 'Splendid nightcraft! This allows rods in your retina to produce visual chemicals, unlocking natural night vision.', iqScoreBonus: 25 },
          { id: 'd5_o2', text: 'Stare directly into a hot candle flame to shock your eyelids open wide', isCorrect: false, feedback: 'Staring at fire burns away night adaptation and blinds you under deep night shadows.', iqScoreBonus: 0 },
          { id: 'd5_o3', text: 'Squeeze your eyes shut as tight as possible and sprint blindly down the trail', isCorrect: false, feedback: 'Running blindly through dark orchards with shut eyes invites dangerous collisions.', iqScoreBonus: 5 }
        ]
      }
    ]
  },

  // ============================================
  // --- 4. GENERAL PUBLIC HEALTH AND CARE ---
  // ============================================
  {
    id: 'sc_heal_1',
    title: 'The Natural Purifier',
    discipline: 'health',
    category: 'General Public Health and Care',
    icon: 'HeartPulse',
    description: 'You are helping setup a pure environment. Learn the physical logic of solar thermal purification using basic raw earth assets.',
    ageGroup: 'young',
    themeColor: '#1E4620',
    cognitiveFocus: 'Thermodynamics & Biological Sanitation',
    recalibrationContrast: 'Commercial plastic filters vs. Clay and direct solar thermal sterilization',
    stages: [
      {
        id: 'heal_1_s1',
        title: 'Solar Thermal Setup',
        illustrationType: 'sun-shadow',
        prompt: 'To keep clean spring water safe from biological pathogens using only sunlight, how should we expose our dark earthenware vessel?',
        audioPromptText: 'How can the raw sun kill harmful microorganisms?',
        interactiveType: 'click-option',
        options: [
          { id: 'h1_o1', text: 'Place the open earthenware vessel on hot black river rocks under six hours of full direct sunshine', isCorrect: true, feedback: 'Exactly! The dark rocks absorb thermal heat and synergize with UV sun exposure to pasteurize water safely!', iqScoreBonus: 25 },
          { id: 'h1_o2', text: 'Bury the vessel in cold wet mud under dense tree canopy shadow', isCorrect: false, feedback: 'Cold, damp shade encourages bacteria to thrive rather than sanitize.', iqScoreBonus: 0 },
          { id: 'h1_o3', text: 'Wrap the water container in plastic wrap and leave it indoors', isCorrect: false, feedback: 'Does not heat up sufficiently to neutralize natural pathogens.', iqScoreBonus: 0 }
        ]
      }
    ]
  },
  {
    id: 'sc_heal_2',
    title: 'Under-Stream Hand Washing',
    discipline: 'health',
    category: 'General Public Health and Care',
    icon: 'HeartPulse',
    description: 'Learn safe, effective, ecological hygiene habits using running spring river flows and natural clay soap blocks.',
    ageGroup: 'young',
    themeColor: '#1E4620',
    cognitiveFocus: 'Biological Sanitation Habits & Cadence Timing',
    recalibrationContrast: 'Chemical sanitizers vs. Thorough friction cleansing in clear flowing streams',
    stages: [
      {
        id: 'heal_2_s1',
        title: 'Water Stream Scrub',
        illustrationType: 'sounds',
        prompt: 'How long and with what motion should you scrub your dirty fingers under the mountain brook flow to wash away soil bacteria?',
        audioPromptText: 'Let\'s match our hand movements to nature\'s rhythmic sounds.',
        interactiveType: 'click-option',
        options: [
          { id: 'h2_o1', text: 'Rub fingers, palms, and wrists thoroughly with clay soap for three complete bird-song hoot cycles (20 seconds)', isCorrect: true, feedback: 'Perfect sanitary habit! The physical friction and natural clay wash away microscopic organisms safely.', iqScoreBonus: 25 },
          { id: 'h2_o2', text: 'Dip your fingertips in the cold water for a split second and wipe them on dirty trousers', isCorrect: false, feedback: 'A quick dip leaves dirt and harmful leaf mold intact. Always use friction!', iqScoreBonus: 0 },
          { id: 'h2_o3', text: 'Pour highly concentrated white bleach directly onto dry open skin scars', isCorrect: false, feedback: 'Chemical bleach is highly caustic and severely burns healthy skin tissue! Avoid this completely!', iqScoreBonus: 0 }
        ]
      }
    ]
  },
  {
    id: 'sc_heal_3',
    title: 'Natural Herbs Identification',
    discipline: 'health',
    category: 'General Public Health and Care',
    icon: 'HeartPulse',
    description: 'Become a natural healer! Differentiate beneficial soothing herbs from toxic prickly nettles in the wild forest clearing.',
    ageGroup: 'junior',
    themeColor: '#437A47',
    cognitiveFocus: 'Morphological Botanical Identification',
    recalibrationContrast: 'Pharmacy pill box labels vs. Real sensory evaluation of wild herbal structures',
    stages: [
      {
        id: 'heal_3_s1',
        title: 'Analyzing Leaves',
        illustrationType: 'leaves',
        prompt: 'Your sister has a tickly cough. Under the willow bush, which leaf matches the healing, soothing wild lemonbalm?',
        audioPromptText: 'Observe the leaf margins and aroma patterns carefully.',
        interactiveType: 'click-option',
        options: [
          { id: 'h3_o1', text: 'Green serrated square-stemed leaves with a warm citrus, lemony aroma upon crush', isCorrect: true, feedback: 'Magnificent field botany! Lemonbalm has distinct minty, lemon essential oils that soothe cough linings.', iqScoreBonus: 30 },
          { id: 'h3_o2', text: 'Dull red leaves lined with tiny crystal formic-acid injection needles', isCorrect: false, feedback: 'That is stinging nettle! Touching it will trigger a sharp burning rash and aggravate soreness!', iqScoreBonus: 0 },
          { id: 'h3_o3', text: 'Slimy milk sap-filled round weeds growing out of bog stagnancies', isCorrect: false, feedback: 'Stagnant weeds harbor bad bacteria and should never be consumed raw.', iqScoreBonus: 5 }
        ]
      }
    ]
  },
  {
    id: 'sc_heal_4',
    title: 'Organic Toothbrush Twig',
    discipline: 'health',
    category: 'General Public Health and Care',
    icon: 'HeartPulse',
    description: 'Discover how forest dwellers keep teeth sparkling clean and gums hard using fibrous medicinal twigs.',
    ageGroup: 'junior',
    themeColor: '#4C8E51',
    cognitiveFocus: 'Mechanical Dentistry & Material Density Selection',
    recalibrationContrast: 'Synthetic plastic brushes vs. Organic fibrous brush twig mechanics',
    stages: [
      {
        id: 'heal_4_s1',
        title: 'Mouth Hygiene Twigs',
        illustrationType: 'leaves',
        prompt: 'To construct an organic chew-toothbrush, which wood branch yields tender fibers without introducing wood-splinter risks?',
        audioPromptText: 'Choose the soft wood that releases useful cleaning fibers when chewed.',
        interactiveType: 'click-option',
        options: [
          { id: 'h4_o1', text: 'Fresh licorice root or birch twigs, chewed gently until brush-like fibers peel', isCorrect: true, feedback: 'Excellent dental science! Chewing these releases mild antibacterial sap and creates a soft, natural brush.', iqScoreBonus: 30 },
          { id: 'h4_o2', text: 'Dry, brittle oak branches that shatter into sharp needles upon bite', isCorrect: false, feedback: 'Ouch! Brittle oak shatters, driving sharp splinters deep into tender gums!', iqScoreBonus: 0 },
          { id: 'h4_o3', text: 'Fibrous green poison ivy vine strips soaked in creek mud', isCorrect: false, feedback: 'Poison ivy has severe urushiol oils that trigger horrific swelling across the entire mouth!', iqScoreBonus: 0 }
        ]
      }
    ]
  },
  {
    id: 'sc_heal_5',
    title: 'Circadian Sleep Window',
    discipline: 'health',
    category: 'General Public Health and Care',
    icon: 'HeartPulse',
    description: 'Learn to realign your sleeping patterns to seasonal starlight, keeping energy levels high and healthy.',
    ageGroup: 'young',
    themeColor: '#1E4620',
    cognitiveFocus: 'Circadian Biology & Natural Light Rhythms',
    recalibrationContrast: 'Late night active blue screens vs. Circadian rest alignment via stellar cues',
    stages: [
      {
        id: 'heal_5_s1',
        title: 'Finding Your Rest Cycle',
        illustrationType: 'sun-shadow',
        prompt: 'When twilight fades and the forest owls begin their evening calls, what is the healthiest way to plan your rest?',
        audioPromptText: 'Circadian rhythm matches biological release of melatonin under stars.',
        interactiveType: 'click-option',
        options: [
          { id: 'h5_o1', text: 'Let the fire simmer low, shut out direct candles, and lay down to rest with twilight chill', isCorrect: true, feedback: 'Brilliant! Syncing sleep with twilight releases natural relaxation hormones for deep, cellular recovery.', iqScoreBonus: 25 },
          { id: 'h5_o2', text: 'Light five giant oil torches and practice active running indoors until midnight', isCorrect: false, feedback: 'Bright lights and active runs trick your brain into thinking it is noon, causing morning fatigue.', iqScoreBonus: 0 },
          { id: 'h5_o3', text: 'Sleep only during the daytime hours and play active games with night animals', isCorrect: false, feedback: 'Day sleeping disrupts metabolic cycles, leaving you sluggish and weak.', iqScoreBonus: 5 }
        ]
      }
    ]
  },

  // ===============================
  // --- 5. SOCIAL HELPERS ---
  // ===============================
  {
    id: 'sc_help_1',
    title: 'The Carpenter\'s Timber Selection',
    discipline: 'skills',
    category: 'Social Helpers',
    icon: 'Hammer',
    description: 'Help our helpful community helper, Master Carpenter Jerry, choose and verify materials to construct the safe footholds of our town forest bridges.',
    ageGroup: 'young',
    themeColor: '#437A47',
    cognitiveFocus: 'Structural Material Grain & Mechanical Integrity',
    recalibrationContrast: 'Selecting visual blocks vs. Assessing real wood fiber load tolerances',
    stages: [
      {
        id: 'help_1_s1',
        title: 'Selecting Sturdy Timber',
        illustrationType: 'leaves',
        prompt: 'Carpenter Jerry needs wood that resists cracking under heavy steps. Which material is most reliable?',
        audioPromptText: 'Wood grain tells the story of its resilience.',
        interactiveType: 'click-option',
        options: [
          { id: 'hlp_1_o1', text: 'Air-seasoned, dry horizontal Oak heartwood beams', isCorrect: true, feedback: 'Brilliant! Oak has tight-ring hardwood cellulose that bears extraordinary structural weight!', iqScoreBonus: 25 },
          { id: 'hlp_1_o2', text: 'Wet rot-permeated pine branches picked from swamp waterways', isCorrect: false, feedback: 'Rot-permeated fibers cave in easily and break.', iqScoreBonus: 0 },
          { id: 'hlp_1_o3', text: 'Brittle hollow dry bamboo stems displaying large splits', isCorrect: false, feedback: 'Bamboo with splits loses vertical compression strength and fails.', iqScoreBonus: 0 }
        ]
      }
    ]
  },
  {
    id: 'sc_help_2',
    title: 'The Mason\'s Mortar Mix',
    discipline: 'skills',
    category: 'Social Helpers',
    icon: 'Hammer',
    description: 'Help the helpful stonemason, Brenda, mix custom binders to construct rainproof stone hearths for community shelters.',
    ageGroup: 'junior',
    themeColor: '#2E5A35',
    cognitiveFocus: 'Aggregates Mix & Cohesive Material Binders',
    recalibrationContrast: 'Plastic mold stamping vs. Hand-crusted aggregate physical chemistry',
    stages: [
      {
        id: 'help_2_s1',
        title: 'Stonemason Binder Formula',
        illustrationType: 'balance',
        prompt: 'To anchor heavy basalt boulder blocks together, which aggregate mortar recipe will dry hard without cracking?',
        audioPromptText: 'Sticky earth clay must hold the coarse grains of sand in place.',
        interactiveType: 'click-option',
        options: [
          { id: 'hlp_2_o1', text: 'Three parts coarse river sand, one part sticky clay paste, and a dash of lime powder binder', isCorrect: true, feedback: 'Spectacular mason chemistry! Fine clay binds the sharp sand edges, creating a rock-solid, weather-proof joint.', iqScoreBonus: 30 },
          { id: 'hlp_2_o2', text: 'Silt from marshy rivers mixed with rotten leaves and twigs', isCorrect: false, feedback: 'Organic rot dissolves and crumbles away, causing stone walls to collapse.', iqScoreBonus: 0 },
          { id: 'hlp_2_o3', text: 'Pure spring river water poured over dry dust with zero sand content', isCorrect: false, feedback: 'Water on dust creates mud that dries and blows away in the wind, providing zero holding power.', iqScoreBonus: 5 }
        ]
      }
    ]
  },
  {
    id: 'sc_help_3',
    title: 'The Weaver\'s Fiber Strength',
    discipline: 'skills',
    category: 'Social Helpers',
    icon: 'Hammer',
    description: 'Join Weaver Simon to test natural cordages for climbing lines and strong hammocks.',
    ageGroup: 'young',
    themeColor: '#3C763D',
    cognitiveFocus: 'Braid Mechanics & Tensile Strength Calculation',
    recalibrationContrast: 'Accepting commercial synthetic rope labels vs. Estimating natural fiber friction',
    stages: [
      {
        id: 'help_3_s1',
        title: 'Braiding Strong Cord',
        illustrationType: 'leaves',
        prompt: 'To weave a secure rope line for descending orchard trees, which fiber preparation holds massive loads safely?',
        audioPromptText: 'Multiple interlocking fibers spread tension, boosting total strength.',
        interactiveType: 'click-option',
        options: [
          { id: 'hlp_3_o1', text: 'Triple-braided, tightly twisted green nettle hemp fiber rope', isCorrect: true, feedback: 'Outstanding weaving logic! Internally twisted braids lock fibers under tension, multiplying support capacity.', iqScoreBonus: 25 },
          { id: 'hlp_3_o2', text: 'Single straight strands of dry garden grass tied end-to-end', isCorrect: false, feedback: 'Dry grass has zero tensile elasticity and snaps instantly under the slightest tug.', iqScoreBonus: 0 },
          { id: 'hlp_3_o3', text: 'Smooth, slimy river eelgrass weed draped loosely over branches', isCorrect: false, feedback: 'Eelgrass lacks strong cellulose fibers and slides right off the branch under weight.', iqScoreBonus: 5 }
        ]
      }
    ]
  },
  {
    id: 'sc_help_4',
    title: 'The Blacksmith\'s Cool Water',
    discipline: 'skills',
    category: 'Social Helpers',
    icon: 'Hammer',
    description: 'Blacksmith Ken needs to cool hot forged plow iron. Help him identify safety warnings by tracking metal color transformations.',
    ageGroup: 'junior',
    themeColor: '#437A47',
    cognitiveFocus: 'Thermal Radiation & Chemical Oxidation Colors',
    recalibrationContrast: 'Digital automated oven temperature charts vs. Real-time optical color heat assessment',
    stages: [
      {
        id: 'help_4_s1',
        title: 'Reading Hot Steel Glow',
        illustrationType: 'gears',
        prompt: 'At what point is the newly hammered plow iron soft enough to be reshaped on the anvil, and what color represents extreme hazard?',
        audioPromptText: 'Steel radiates light frequencies as its molecules speed up in heat frames.',
        interactiveType: 'click-option',
        options: [
          { id: 'hlp_4_o1', text: 'Forging iron of bright yellow-orange glow, and avoid touching deep dark heat black iron (which is still 500 degrees)', isCorrect: true, feedback: 'Extraordinary blacksmith wisdom! Black-looking iron can still be incredibly hot and cause severe steam burns on contact.', iqScoreBonus: 30 },
          { id: 'hlp_4_o2', text: 'Only hammer iron when it is cold, and touch bright red hot bars directly with bare hands', isCorrect: false, feedback: 'Red hot metal causes severe, tissue-damaging third-degree burns on skin!', iqScoreBonus: 0 },
          { id: 'hlp_4_o3', text: 'Put your finger in the water trough to test heat after iron is submersed', isCorrect: false, feedback: 'The boiling water will steam on touch, causing severe scalding!', iqScoreBonus: 5 }
        ]
      }
    ]
  },
  {
    id: 'sc_help_5',
    title: 'The Baker\'s Yeast Rise',
    discipline: 'skills',
    category: 'Social Helpers',
    icon: 'Hammer',
    description: 'Baker Tom is crafting high-nutritional sourdough loaves. Help him protect wild yeasts from temperature shock.',
    ageGroup: 'young',
    themeColor: '#2A5D2F',
    cognitiveFocus: 'Biological Fermantation & Thermal Micro-environments',
    recalibrationContrast: 'Packaged additive chemical rising vs. Sourdough temperature moderation',
    stages: [
      {
        id: 'help_5_s1',
        title: 'Keeping Sourdough Warm',
        illustrationType: 'leaves',
        prompt: 'To make the bread dough rise beautifully overnight with fluffy bubbles, where is the optimal place to store the mixing bowl?',
        audioPromptText: 'Yeast cells are living workers that digest flour in cozy, medium warmth.',
        interactiveType: 'click-option',
        options: [
          { id: 'hlp_5_o1', text: 'In a wooden drawer near the stone chimney with moderate ambient draft (24 degrees)', isCorrect: true, feedback: 'Perfection! Warm air near the hearth fuels active yeast fermentation, yielding gorgeous, airy bread.', iqScoreBonus: 25 },
          { id: 'hlp_5_o2', text: 'Resting directly on top of red-hot fireplace embers (500 degrees)', isCorrect: false, feedback: 'Ouch! Extreme heat kills the microscopic yeasts instantly, baking the dough flat before it can rise.', iqScoreBonus: 0 },
          { id: 'hlp_5_o3', text: 'Outside in the freezing frost on damp orchard stone steps', isCorrect: false, feedback: 'Freezing temperatures put yeast cells to sleep, leaving the dough flat and heavy.', iqScoreBonus: 5 }
        ]
      }
    ]
  },

  // ===============================================
  // --- 6. GOVERNMENT BODIES AND SERVICES ---
  // ===============================================
  {
    id: 'sc_gov_1',
    title: 'The Civic Book Caretaker',
    discipline: 'arts',
    category: 'Government Bodies and Services',
    icon: 'Building',
    description: 'Be a civic helper at your local public community library! Discover the strict physical science of conserving historic paper documents from damage.',
    ageGroup: 'junior',
    themeColor: '#9C6A28',
    cognitiveFocus: 'Civic Duty, Common Property Preservation & Humidity Control',
    recalibrationContrast: 'Digital swipe metadata vs. Stewardship of fragile, historic public property',
    stages: [
      {
        id: 'gov_1_s1',
        title: 'Curing Fragile Pages',
        illustrationType: 'leaves',
        prompt: 'A rare communal heritage handbook is damp and growing moss and mildew. How should we process and save it?',
        audioPromptText: 'Books are shared public heritage. Let\'s cherish them.',
        interactiveType: 'click-option',
        options: [
          { id: 'gov_1_o1', text: 'Air it open flat in an indirect breezy, dry attic space with clean blotting pages', isCorrect: true, feedback: 'Incredible care! Indirect air circulation gently evaporates excess dampness without scorching paper cellulose.', iqScoreBonus: 30 },
          { id: 'gov_1_o2', text: 'Slam it inside a microwave oven on standard heating roast settings', isCorrect: false, feedback: 'Heat cookery is extremely destructive! It will scorch the paper and singe the historic binding.', iqScoreBonus: 0 },
          { id: 'gov_1_o3', text: 'Seal the damp sheets inside an airtight plastic box to block oxygen', isCorrect: false, feedback: 'This traps the moisture inside, speeding up mildew growth!', iqScoreBonus: 5 }
        ]
      }
    ]
  },
  {
    id: 'sc_gov_2',
    title: 'The Forest Ranger\'s Warden',
    discipline: 'health',
    category: 'Government Bodies and Services',
    icon: 'Building',
    description: 'Ranger Pete scouts horizons for ecological forest fire warning alerts. Help spot early signals cooperatively.',
    ageGroup: 'young',
    themeColor: '#1E4620',
    cognitiveFocus: 'Visual Scanning Patterns & Early Warning Signs',
    recalibrationContrast: 'Satellite alert feeds vs. Immediate visual horizon atmospheric reading',
    stages: [
      {
        id: 'gov_2_s1',
        title: 'Spotting Forest Smoke',
        illustrationType: 'sun-shadow',
        prompt: 'While scanning the tree horizon, you notice a hazy column rising above the trees. What type of column indicates active fire hazard?',
        audioPromptText: 'Look at the shape and color of the rising column to determine what it is.',
        interactiveType: 'click-option',
        options: [
          { id: 'g2_o1', text: 'Thick, white-grey rising plumes that double in width over 30 seconds', isCorrect: true, feedback: 'Superb! Rapidly growing white-grey plumes indicate steam and smoke from roasting wood fibers. Inform Ranger Pete immediately!', iqScoreBonus: 25 },
          { id: 'g2_o2', text: 'A thin, slow-moving column of blue morning river fog that stays level over valleys', isCorrect: false, feedback: 'That is clean river humidity, not smoke! It drifts low over the cool water valleys.', iqScoreBonus: 0 },
          { id: 'g2_o3', text: 'Spirals of pollen dust blown horizontal by high winds', isCorrect: false, feedback: 'Pollen drifts flat across the fields without climbing vertically into plumes.', iqScoreBonus: 5 }
        ]
      }
    ]
  },
  {
    id: 'sc_gov_3',
    title: 'Water Reservoir Warden',
    discipline: 'health',
    category: 'Government Bodies and Services',
    icon: 'Building',
    description: 'Protect the central village drinking pool from agricultural runoff and downstream contaminants.',
    ageGroup: 'junior',
    themeColor: '#1E4620',
    cognitiveFocus: 'Watershed Sanitation & Containment Science',
    recalibrationContrast: 'Relying strictly on automated water test displays vs. Active watershed patrol',
    stages: [
      {
        id: 'gov_3_s1',
        title: 'Protecting the Intake',
        illustrationType: 'leaves',
        prompt: 'To keep clean drinking water safe for 50 families, which activity must be actively re-routed away from the main intake spring?',
        audioPromptText: 'Keep pollutants upstream from the central intake filter beds.',
        interactiveType: 'click-option',
        options: [
          { id: 'g3_o1', text: 'Moving sheep herds and compost piles downstream from the intake spring pool', isCorrect: true, feedback: 'Magnificent watershed protection! Placing animals and manure downstream prevents dangerous contaminants from entering drinking taps.', iqScoreBonus: 30 },
          { id: 'g3_o2', text: 'Raking dry leaves out of downstream dry creeks during autumn', isCorrect: false, feedback: 'Leaves are natural woodland elements and do not pollute fresh spring water.', iqScoreBonus: 0 },
          { id: 'g3_o3', text: 'Dumping heavy raw manure directly into the center of the intake spring to "fertilize" the moss', isCorrect: false, feedback: 'No! Dumping manure directly into drinking water sources triggers toxic water conditions and causes severe illnesses!', iqScoreBonus: 0 }
        ]
      }
    ]
  },
  {
    id: 'sc_gov_4',
    title: 'The Common Path Cleanser',
    discipline: 'arts',
    category: 'Government Bodies and Services',
    icon: 'Building',
    description: 'Join cooperative efforts to sweep public stone stairs, keeping them safe from slick moss and wet leaf fall hazards.',
    ageGroup: 'young',
    themeColor: '#2E5A35',
    cognitiveFocus: 'Civic Cooperation & Joint Effort Allocation',
    recalibrationContrast: 'Demanding paid janitors vs. Taking personal care of shared community spaces',
    stages: [
      {
        id: 'gov_4_s1',
        title: 'Sweeping Public Steps',
        illustrationType: 'leaves',
        prompt: 'If the stone steps to the local community hall are covered in slick moss and wet pine needles, what should we do?',
        audioPromptText: 'Our stairs connect everyone. Let\'s make sure they are safe to walk on.',
        interactiveType: 'click-option',
        options: [
          { id: 'g4_o1', text: 'Grab birch twig brooms, sweep away leaves, and scrub the moss off with coarse dry sand', isCorrect: true, feedback: 'Outstanding civic spirit! Sweeping wet pine needles and scrubbing away moss prevents painful slips for elders.', iqScoreBonus: 25 },
          { id: 'g4_o2', text: 'Ignore the stairs and hope random strangers clean up the path', isCorrect: false, feedback: 'Ignoring public paths allows slick hazards to grow, putting elders at risk.', iqScoreBonus: 0 },
          { id: 'g4_o3', text: 'Pour slick cooking oil over the moss to make it look "shiny"', isCorrect: false, feedback: 'Yikes! Slick oil makes wet moss even more slippery, creating a highly dangerous hazard!', iqScoreBonus: 0 }
        ]
      }
    ]
  },
  {
    id: 'sc_gov_5',
    title: 'The Town Crier\'s Call',
    discipline: 'arts',
    category: 'Government Bodies and Services',
    icon: 'Building',
    description: 'Deliver vital weather updates across the open village market place. Learn how acoustic angles help voice projection travel further.',
    ageGroup: 'junior',
    themeColor: '#83BD88',
    cognitiveFocus: 'Acoustic Directionality & Respiratory Support',
    recalibrationContrast: 'Electronic megaphone amplification vs. Core natural vocal projection',
    stages: [
      {
        id: 'gov_5_s1',
        title: 'Projecting Your Voice',
        illustrationType: 'sounds',
        prompt: 'To broadcast the harvest storm alert to 100 people across a windy square, how should you stand and hold your breath?',
        audioPromptText: 'Acoustic waves need straight paths and a strong physical base.',
        interactiveType: 'click-option',
        options: [
          { id: 'g5_o1', text: 'Stand tall on the stone bench, take a deep diaphragmatic breath, and project vocals straight with cupped dry palms', isCorrect: true, feedback: 'Excellent acoustic logic! Standing tall lifts your voice above the crowds, and cupping hands focuses sound waves like a horn.', iqScoreBonus: 30 },
          { id: 'g5_o2', text: 'Turn your face straight into a stone wall and mumble down into your coat pockets', isCorrect: false, feedback: 'Mumbling into stone walls reflects sound waves right back into your face, leaving crowds in the dark.', iqScoreBonus: 0 },
          { id: 'g5_o3', text: 'Take short shallow gasp gulps and shriek as high as possible until your voice cracks', isCorrect: false, feedback: 'Shrieking strains vocal cords and distorts words, making warnings impossible to understand.', iqScoreBonus: 5 }
        ]
      }
    ]
  },

  // ===============================
  // --- 7. BASIC SCIENCE ---
  // ===============================
  {
    id: 'sc_sci_1',
    title: 'The Spring-Water Crank',
    discipline: 'skills',
    category: 'Basic Science',
    icon: 'Settings',
    description: 'The forest animals are thirsty! Help connect wooden gears to the crankshaft so we can pull up a clean barrel of well water using mechanical effort.',
    ageGroup: 'young',
    themeColor: '#8B3A33',
    cognitiveFocus: 'Kinematic Rotation & Mechanical Logic',
    recalibrationContrast: 'Automated electric pumps vs. Direct physical torque & gearing leverage',
    stages: [
      {
        id: 'sci_1_s1',
        title: 'Placing the Missing Link',
        illustrationType: 'gears',
        prompt: 'Look at the gap between the brass axle and the crank! To make the water bucket lift, we need to plug in a gear that connects both. Which gear fits perfectly inside to turn the setup?',
        audioPromptText: 'Help us find the perfect gear ratio to make the crank turn easily!',
        interactiveType: 'click-option',
        options: [
          { id: 's1_o1', text: 'Small Toothed Gear (Needs high speed, doesn\'t reach)', isCorrect: false, feedback: 'Too tiny! It rotates on its own but cannot bridge the connection.', iqScoreBonus: 5 },
          { id: 's1_o2', text: 'Medium Wooden Gear (Spans the exact grid distance)', isCorrect: true, feedback: 'Absolute perfection! The teeth mesh together beautifully, transferring the torque to the lift-drum.', iqScoreBonus: 25 },
          { id: 's1_o3', text: 'Giant Heavy Gear (Too big, jams the crankshaft)', isCorrect: false, feedback: 'This gear is too massive! It crashes into the frame and jams the rotation.', iqScoreBonus: 5 }
        ]
      }
    ]
  },
  {
    id: 'sc_sci_2',
    title: 'The Gravity Siphon Flow',
    discipline: 'skills',
    category: 'Basic Science',
    icon: 'Settings',
    description: 'Learn the physics of hydrostatic siphons. Help fluid flow over obstacles without using any active pump systems.',
    ageGroup: 'junior',
    themeColor: '#8B3A33',
    cognitiveFocus: 'Hydrostatic pressure & Gravity siphon logic',
    recalibrationContrast: 'Electrical battery-powered pumps vs. Atmospheric vacuum pressure & gravitational flow',
    stages: [
      {
        id: 'sci_2_s1',
        title: 'Starting the Siphon',
        illustrationType: 'gears',
        prompt: 'You have a full leather bucket on a mountain ledge, and an empty jar 3 meters down on the path. To start the vacuum flow through a clay tube, where must the empty outlet end rest?',
        audioPromptText: 'Gravity drives siphons. Think about the relative heights of the water levels.',
        interactiveType: 'click-option',
        options: [
          { id: 's2_o1', text: 'The outlet end must sit lower than the starting surface level of the bucket water', isCorrect: true, feedback: 'Fabulous! Atmospheric pressure pushes water up, and gravity pulls it down the tube outlet, keeping the siphon flowing!', iqScoreBonus: 30 },
          { id: 's2_o2', text: 'The outlet end must be held high above the ledge, pointing up towards cloud cover', isCorrect: false, feedback: 'No! If the outlet is higher, the water runs backward, preventing a siphon vacuum.', iqScoreBonus: 0 },
          { id: 's2_o3', text: 'Keep both tube ends at the exact same water height on flat clay beds', isCorrect: false, feedback: 'Zero height difference yields zero flow pressure. You need a slope!', iqScoreBonus: 5 }
        ]
      }
    ]
  },
  {
    id: 'sc_sci_3',
    title: 'Dynamic Friction Drag',
    discipline: 'skills',
    category: 'Basic Science',
    icon: 'Settings',
    description: 'Learn the principles of kinetic friction by exploring the best way to transport massive oak log timbers across different terrains.',
    ageGroup: 'young',
    themeColor: '#8B3A33',
    cognitiveFocus: 'Friction Coefficients & Surface Resistance',
    recalibrationContrast: 'Relying strictly on fossil fuel haulers vs. Selecting optimal surfaces for natural kinetic glide',
    stages: [
      {
        id: 'sci_3_s1',
        title: 'Dragging Heavy Logs',
        illustrationType: 'balance',
        prompt: 'To drag heavy oak logs back to the village with the least amount of pull force, what is the best surface to utilize?',
        audioPromptText: 'Look for surfaces that offer the least resistance to sliding motion.',
        interactiveType: 'click-option',
        options: [
          { id: 's3_o1', text: 'Over smooth, slick winter ice or packed frozen snow trails', isCorrect: true, feedback: 'Brilliant! Sledding over slick snow reduces the friction coefficient significantly, allowing heavy logs to glide with ease.', iqScoreBonus: 25 },
          { id: 's3_o2', text: 'Across coarse gravel paths lined with sharp jagged limestone shards', isCorrect: false, feedback: 'Gravel has high surface roughness, creating massive friction that jams and stops the log!', iqScoreBonus: 0 },
          { id: 's3_o3', text: 'Through high grass meadows filled with sticky, deep clay river mud', isCorrect: false, feedback: 'Deep mud creates immense suction which acts like visual glue, anchoring the timber firmly.', iqScoreBonus: 5 }
        ]
      }
    ]
  },
  {
    id: 'sc_sci_4',
    title: 'The Heat Conduction Spoon',
    discipline: 'skills',
    category: 'Basic Science',
    icon: 'Settings',
    description: 'Test how hot thermal energy travels through different kitchen utensil materials when stirring boiling winter stew.',
    ageGroup: 'junior',
    themeColor: '#8B3A33',
    cognitiveFocus: 'Thermal Conductivities & Atomic Vibration Transfer',
    recalibrationContrast: 'Setting digital thermal dials vs. Estimating material heat conduction patterns',
    stages: [
      {
        id: 'sci_4_s1',
        title: 'Thermal Energy Transfer',
        illustrationType: 'gears',
        prompt: 'The stew bowl has been boiling on the campfire for two hours. Which stir spoon will remain safe to touch with bare hands?',
        audioPromptText: 'Evaluate how quickly atomic heat vibrations climb through different solid materials.',
        interactiveType: 'click-option',
        options: [
          { id: 's4_o1', text: 'A carved wooden pine spoon, because wood is a poor thermal conductor', isCorrect: true, feedback: 'Spectacular thermal physics! Wood wood has a cellular structure that prevents heat waves from traveling quickly to your hands.', iqScoreBonus: 30 },
          { id: 's4_o2', text: 'A solid silver family heirloom spoon, because metals are excellent thermal conductors', isCorrect: false, feedback: 'Ouch! Silver possesses high atomic density and heats up almost instantly, causing severe blisters!', iqScoreBonus: 0 },
          { id: 's4_o3', text: 'A heavy solid copper spoon resting deep inside the core coals', isCorrect: false, feedback: 'Copper conducts heat incredibly fast, heating up in seconds to hazardous levels.', iqScoreBonus: 5 }
        ]
      }
    ]
  },
  {
    id: 'sc_sci_5',
    title: 'Wind Vane Momentum',
    discipline: 'skills',
    category: 'Basic Science',
    icon: 'Settings',
    description: 'Observe natural atmospheric motion. Learn how wind speed can be gauged by watching grass blades and seed drift lines.',
    ageGroup: 'young',
    themeColor: '#8B3A33',
    cognitiveFocus: 'Atmospheric Kinetic Force & Wind Vector Estimation',
    recalibrationContrast: 'Digital weather application feeds vs. Active sensory observation',
    stages: [
      {
        id: 'sci_5_s1',
        title: 'Reading Wind Vectors',
        illustrationType: 'sun-shadow',
        prompt: 'To know if the incoming gale is strong enough to snap young apple saplings, what indicator should you look for?',
        audioPromptText: 'Look at the visual markers of wind impact on forest leaves.',
        interactiveType: 'click-option',
        options: [
          { id: 's5_o1', text: 'Oak tree main limbs tossing vigorously, and loose dry pine needles whistling/drifting flat over soil', isCorrect: true, feedback: 'Splendid observation! Limb-drift marks gale-force wind vectors, warning you to secure saplings immediately.', iqScoreBonus: 25 },
          { id: 's5_o2', text: 'Small dandelions floating stationary and completely upright in quiet air currents', isCorrect: false, feedback: 'Stationary drifting indicates a light morning breeze of under three knots, posing no threat to apple saplings.', iqScoreBonus: 0 },
          { id: 's5_o3', text: 'Leaves staying completely static with zero vibration of pine twigs', isCorrect: false, feedback: 'Static leaves indicate a complete dead calm, with zero kinetic energy in the air.', iqScoreBonus: 5 }
        ]
      }
    ]
  },

  // ===============================================
  // --- 8. DAILY APPLIED MATH & ECONOMICS ---
  // ===============================================
  {
    id: 'sc_math_1',
    title: 'The River Balance Beam',
    discipline: 'skills',
    category: 'Daily Applied Math & Economics',
    icon: 'Scale',
    description: 'The ancient merchant will ferry you across the river in his timber canoe, but only if you balance his iron dual-pan scale using stones and clay jars.',
    ageGroup: 'junior',
    themeColor: '#8B3A33',
    cognitiveFocus: 'Arithmetic leverage & Proportional Mass',
    recalibrationContrast: 'Digital mass sensors vs. Mechanical leverage, gravity vectors & weights density',
    stages: [
      {
        id: 'bal_1_s1',
        title: 'The Scale Equilibrium',
        illustrationType: 'balance',
        prompt: 'The left pan holds a 6kg Golden Jar. The right pan has a 2kg wooden box. Can you balance the scale by placing the correct clay weights and stones on the right pan?',
        audioPromptText: 'Balance the weights like a true progressive merchant!',
        interactiveType: 'balance-scale',
        gameConfig: {
          leftTotal: 6,
          rightBase: 2,
          stoneWeight: 3,
          clayWeight: 1,
          correctFormula: '1 stone (3) + 1 clay (1) = 4kg (total of 2 + 4 = 6kg)'
        }
      }
    ]
  },
  {
    id: 'sc_math_2',
    title: 'The Forest Currency Barter',
    discipline: 'skills',
    category: 'Daily Applied Math & Economics',
    icon: 'Scale',
    description: 'Explore the foundations of early economic trade. Exchange wild pinecones and acorn harvests for beeswax candles.',
    ageGroup: 'young',
    themeColor: '#8B3A33',
    cognitiveFocus: 'Basic Exchange Arithmetic & Commutative Values',
    recalibrationContrast: 'Tapping electronic credit cards vs. Active mental value exchange transactions',
    stages: [
      {
        id: 'math_2_s1',
        title: 'Acquiring Beeswax Candle',
        illustrationType: 'balance',
        prompt: 'The honey gatherer offers 1 golden beeswax candle in exchange for exactly 3 shiny pinecones. If you have 6 pinecones, how many candles can you secure fairly?',
        audioPromptText: 'Divide your total pinecones by the cost of one single candle.',
        interactiveType: 'click-option',
        options: [
          { id: 'm2_o1', text: 'Exactly 2 beeswax candles, because 6 divided by 3 is 2', isCorrect: true, feedback: 'Splendid trade! You double the exchange units fairly, leaving both traders fully satisfied.', iqScoreBonus: 25 },
          { id: 'm2_o2', text: 'All 10 candles in the shop by running away with them', isCorrect: false, feedback: 'That is stealing, not fair trade! It damages trust in your community.', iqScoreBonus: 0 },
          { id: 'm2_o3', text: 'Half a candle, and let him keep your entire 6 pinecone stack', isCorrect: false, feedback: 'That is a losing deal for you! Fair trade is built on mutual and equal exchange.', iqScoreBonus: 5 }
        ]
      }
    ]
  },
  {
    id: 'sc_math_3',
    title: 'Fruit Harvest Portioning',
    discipline: 'skills',
    category: 'Daily Applied Math & Economics',
    icon: 'Scale',
    description: 'Help the trade scouts organize basket masses. Learn to divide heavy walnuts and light dried cherries evenly without digital weight metrics.',
    ageGroup: 'junior',
    themeColor: '#8B3A33',
    cognitiveFocus: 'Proportional Estimation & Comparative Volumes',
    recalibrationContrast: 'Digital screen kitchen scales vs. Volumetric comparative density scaling',
    stages: [
      {
        id: 'math_3_s1',
        title: 'Dividing the Baskets',
        illustrationType: 'balance',
        prompt: 'To balance a 1kg sack of dense walnuts, what volume of light, fluffy dried flower cherries must you scoop into the opposing basket pan?',
        audioPromptText: 'Remember, fluffy lightweight items require much more volume to match dense objects.',
        interactiveType: 'click-option',
        options: [
          { id: 'm3_o1', text: 'A giant, overflowing 3-liter oak basket of light fluffy cherries', isCorrect: true, feedback: 'Brilliant volumetric density logic! Cherries have a lot of air gaps, so they need far more space to match the heavy walnuts.', iqScoreBonus: 30 },
          { id: 'm3_o2', text: 'Exactly 1 single lone dried cherry', isCorrect: false, feedback: 'A single cherry is far too light and won\'t budge the heavy scale.', iqScoreBonus: 0 },
          { id: 'm3_o3', text: 'Make them identical volume, giving both 1 tiny teaspoon scoop', isCorrect: false, feedback: 'If volumes are equal but densities differ, the heavy walnut pan drops straight to the bottom.', iqScoreBonus: 5 }
        ]
      }
    ]
  },
  {
    id: 'sc_math_4',
    title: 'The Rope Measurement Grid',
    discipline: 'skills',
    category: 'Daily Applied Math & Economics',
    icon: 'Scale',
    description: 'Learn ancient geometric survey methods. Measure field perimeters using knot intervals on hemp lines.',
    ageGroup: 'young',
    themeColor: '#8B3A33',
    cognitiveFocus: 'Continuous Linear Counting & Grid Perimeters',
    recalibrationContrast: 'Laser measurement gadgets vs. Active physical footstep / knot pacing coordinates',
    stages: [
      {
        id: 'math_4_s1',
        title: 'Surveying Field Borders',
        illustrationType: 'sun-shadow',
        prompt: 'If a garden bed is 4 steps long and 2 steps wide, how many total steps of rope are needed to wrap all the way around its perimeter?',
        audioPromptText: 'Add up the lengths of all four sides of our rectangular layout.',
        interactiveType: 'click-option',
        options: [
          { id: 'm4_o1', text: 'Exactly 12 steps of rope (4 + 2 + 4 + 2)', isCorrect: true, feedback: 'Amazing calculation! Adding all four sides gives the exact perimeter boundary.', iqScoreBonus: 25 },
          { id: 'm4_o2', text: 'Only 6 steps of rope (4 + 2)', isCorrect: false, feedback: 'That is only two sides! A complete perimeter requires wrapping around all four borders.', iqScoreBonus: 0 },
          { id: 'm4_o3', text: '80 steps of rope', isCorrect: false, feedback: 'Way too much! You would have a massive leftover coil, cluttering the garden paths.', iqScoreBonus: 5 }
        ]
      }
    ]
  },
  {
    id: 'sc_math_5',
    title: 'Flipped Leaf Probability',
    discipline: 'skills',
    category: 'Daily Applied Math & Economics',
    icon: 'Scale',
    description: 'Master forecasting and probability by studying how fluttering silver maple leaves land on the soil floor.',
    ageGroup: 'junior',
    themeColor: '#8B3A33',
    cognitiveFocus: 'Predictive Probability & Statistical Runs',
    recalibrationContrast: 'Electronic random number generators vs. Natural aero-dynamic density likelihood',
    stages: [
      {
        id: 'math_5_s1',
        title: 'Estimating Landings',
        illustrationType: 'leaves',
        prompt: 'Maple leaves have a heavy stem end and a light, aerodynamic leafy end. If you drop 10 dry leaves from a high tree house, which outcome is most likely to track natural gravity?',
        audioPromptText: 'Heavy stems are pulled down faster by gravity. Think about how they land.',
        interactiveType: 'click-option',
        options: [
          { id: 'm5_o1', text: 'The heavy stems land pointing downward on the soil in the majority of drops', isCorrect: true, feedback: 'Incredible physics forecasting! The high center of mass in the stem acts like a weighted shuttlecock, steering it downward.', iqScoreBonus: 30 },
          { id: 'm5_o2', text: 'The leaf sails land perfectly balanced upright on their tip margins every time', isCorrect: false, feedback: 'That is extremely unlikely! Wind and gravity make balancing on tiny tips almost impossible.', iqScoreBonus: 0 },
          { id: 'm5_o3', text: 'The leaves defy gravity and hover indefinitely up in the air', isCorrect: false, feedback: 'Unless there is a massive tornado updraft, gravity will bring them down to earth.', iqScoreBonus: 5 }
        ]
      }
    ]
  }
];
