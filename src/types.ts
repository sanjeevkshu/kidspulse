export type DisciplineId = 'tech' | 'health' | 'skills' | 'arts';

export interface DesignToken {
  name: string;
  key: string;
  value: string;
  type: 'color' | 'font' | 'spacing' | 'radius';
  desc: string;
}

export interface SliderQuestion {
  id: string;
  label: string;
  leftText: string;
  rightText: string;
  leftDesc: string;
  rightDesc: string;
  theme: 'rhythm' | 'social' | 'creative';
}

export interface DiagnosticState {
  // 1 to 100 values
  sliders: { [key: string]: number };
  currentStep: number; // 0: Start, 1: Rhythm, 2: Social, 3: Creative, 4: Compiled Poster
  userName: string;
  locked: boolean;
}

export const FONT_PAIRINGS = [
  {
    name: "The Modern Classic (Inter + Playfair)",
    body: "Inter",
    heading: "Playfair Display",
    desc: "Sleek sans-serif base paired with sophisticated high-contrast serif headlines."
  },
  {
    name: "The Progressive Grotesk (Space Grotesk + Merriweather)",
    body: "Inter", // substitute if we stick to the core, or space grotesk
    heading: "Georgia", // default fallback
    desc: "Tech-forward crisp geometric headings with soft readable editorial serifs."
  },
  {
    name: "The Technical Organic (JetBrains Mono + Lora)",
    body: "JetBrains Mono",
    heading: "Playfair Display",
    desc: "Nod to code infrastructure combined with elegant hand-crafted text curves."
  }
];

export const SLIDERS: SliderQuestion[] = [
  // ACT 1: DAILY RHYTHM
  {
    id: 'q1_wakeup',
    label: 'The Wake-Up Call',
    leftText: 'Analog Sun & Stretch',
    leftDesc: 'Waking up naturally to morning sunbeams, sensory awareness, and slow breathing.',
    rightText: 'Digital Snooze & Scroll',
    rightDesc: 'Triggering standard snoozes, instant phone blares, and high-velocity email checks.',
    theme: 'rhythm'
  },
  {
    id: 'q2_commute',
    label: 'The Transit Gateway',
    leftText: 'Mindful Daydreaming',
    leftDesc: 'Daydreaming by the window pane, observing faces, random thoughts, acoustic noise.',
    rightText: 'Accelerated Stream (1.5x)',
    rightDesc: 'Streaming audio tracks, simultaneous news podcasts at high-velocity playback.',
    theme: 'rhythm'
  },
  {
    id: 'q3_winddown',
    label: 'The Nightfall ReleaseKeys',
    leftText: 'Physical Cozy Pages',
    leftDesc: 'Decompressing under warm linen with heavy paper stock and the pure smell of binding ink.',
    rightText: 'Algorithmic Infinite Feed',
    rightDesc: 'Sliding through infinite social feeds tailored exactly to keep your retinal neural paths awake.',
    theme: 'rhythm'
  },
  // ACT 2: SOCIAL CONNECTION
  {
    id: 'q4_catchup',
    label: 'Social Resonance',
    leftText: 'Café Coffee Rambles',
    leftDesc: 'Over two hours of raw unfiltered conversation, long pauses, hand gestures, and hot drip roast.',
    rightText: 'Instant Emoji Chords',
    rightDesc: 'Flicking emojis, lightning reactions, and multiple active group chats.',
    theme: 'social'
  },
  {
    id: 'q5_memory',
    label: 'Memory Retention',
    leftText: 'A Single Polaroid Blur',
    leftDesc: 'A single analog shot, waiting in suspense to dry, accepting the beautifully flawed moment.',
    rightText: '40 Continuous Multi-Angles',
    rightDesc: 'Snapping burst files, fine-tuning spatial depth, backing up standard raw folders to cloud storage.',
    theme: 'social'
  },
  {
    id: 'q6_celebration',
    label: 'Life Milestones',
    leftText: 'Messy Handwritten Card',
    leftDesc: 'A piece of thick cardstock, charcoal scratches, custom cursive, and raw fingerprint smudges.',
    rightText: 'AI-Synthesized Tribute',
    rightDesc: 'A beautifully formatted automated birthday video clip, generated via template in seconds.',
    theme: 'social'
  },
  // ACT 3: CREATIVE SPARK
  {
    id: 'q7_brainstorm',
    label: 'Cognitive Blueprinting',
    leftText: 'Ink-Stained Chaotic Board',
    leftDesc: 'Sticky notes, pencil shavings, physical blueprints pinned to cork boards with pushpins.',
    rightText: 'Infinite Scalable Pixel Canvas',
    rightDesc: 'A vector whiteboard, multi-user real-time shapes, auto-alignment, and cloud syncing.',
    theme: 'creative'
  },
  {
    id: 'q8_focus',
    label: 'Mind Solitude',
    leftText: 'Pin-Drop Forest Silence',
    leftDesc: 'Total silence, only rustic wind, real bird calls, and pure analog environment quiet.',
    rightText: 'Algorithmic Binaural Lofi',
    rightDesc: 'Continuous lofi beats, focus synthesizers, sound masking, and neuro-sonic audio paths.',
    theme: 'creative'
  },
  {
    id: 'q9_masterpiece',
    label: 'Output Resolution',
    leftText: 'Tactile Physical Press',
    leftDesc: 'Feeling the actual stamp of a wooden block, weighted linen sheets, and real ink smell.',
    rightText: 'Global Instant Broadcast',
    rightDesc: 'One tap to deploy code assets, and instantly notify lists of users across oceans.',
    theme: 'creative'
  }
];

export interface BrandAsset {
  id: string;
  name: string;
  type: string;
  category: string;
  description: string;
  downloadUrl: string;
}
