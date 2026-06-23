import React, { useState } from 'react';
import { motion } from 'motion/react';
import { KidProfile, KidScenario, KidsAgeGroup } from '../types/kids';
import { KIDS_SCENARIOS } from '../data/kidsScenarios';
import { 
  Brain, Award, Sparkles, User, UserPlus, Flame, Star, 
  ShieldAlert, ArrowRight, Compass, Shield, Users, Leaf, 
  Calendar, HeartPulse, Hammer, Building, Settings, Scale 
} from 'lucide-react';

interface KidsDashboardProps {
  activeProfile: KidProfile | null;
  onSelectProfile: (profile: KidProfile) => void;
  onStartScenario: (scenario: KidScenario) => void;
  isDark: boolean;
  themeTokens: any; // Dynamic designer tokens
  profiles: KidProfile[];
  onUpdateProfiles: (profiles: KidProfile[]) => void;
  activeSubTab?: 'simulations' | 'profiles';
  onSelectSubTab?: (tab: 'simulations' | 'profiles') => void;
}

const AVATARS = [
  { id: 'scout', name: 'Pine Scout', icon: '🌲', label: 'Ecology & Wayfinder' },
  { id: 'tinker', name: 'Brass Tinker', icon: '⚙️', label: 'Mechanical Gears' },
  { id: 'melody', name: 'Meadow Sounder', icon: '🐦', label: 'Auditory Harmonist' },
  { id: 'trader', name: 'River Merchant', icon: '⚖️', label: 'Proportional Barter' },
];

export default function KidsDashboard({
  activeProfile,
  onSelectProfile,
  onStartScenario,
  isDark,
  themeTokens,
  profiles,
  onUpdateProfiles,
  activeSubTab: propActiveSubTab,
  onSelectSubTab: propOnSelectSubTab,
}: KidsDashboardProps) {
  const [internalSubTab, setInternalSubTab] = useState<'simulations' | 'profiles'>('simulations');
  const activeSubTab = propActiveSubTab || internalSubTab;
  const onSelectSubTab = propOnSelectSubTab || setInternalSubTab;

  const [newKidName, setNewKidName] = useState('');
  const [newKidAge, setNewKidAge] = useState(6);
  const [selectedAvatar, setSelectedAvatar] = useState('scout');
  const [isCreating, setIsCreating] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const handleRegisterKid = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newKidName.trim()) return;

    const selectedAvatarIcon = AVATARS.find(a => a.id === selectedAvatar)?.icon || '👶';
    const newProfile: KidProfile = {
      name: newKidName,
      age: newKidAge,
      avatar: selectedAvatarIcon,
      score: 0,
      completedScenarios: [],
      iqMeters: { spatial: 20, mechanical: 20, sensory: 20, resourceful: 20, botanical: 20 }
    };

    onUpdateProfiles([...profiles, newProfile]);
    onSelectProfile(newProfile);
    setIsCreating(false);
    setNewKidName('');
  };

  // Safe categorization based on age selection
  const userAgeGroup: KidsAgeGroup = activeProfile && activeProfile.age >= 7 ? 'junior' : 'young';

  // Available user categories with associated metadata
  const IQ_CATEGORIES = [
    {
      id: 'All',
      name: 'All Categories',
      description: 'Explore all experimental childhood tests distributed across various walks of life.',
      icon: Sparkles,
      color: '#437A47',
    },
    {
      id: 'Human Family Event and Relations',
      name: 'Human Family & Relations',
      description: 'Emotional respect, intergenerational hospitality, and social sharing ratios.',
      icon: Users,
      color: '#35733C',
    },
    {
      id: 'Bio Ecosystem',
      name: 'Bio Ecosystem',
      description: 'Circadian tracking, solar shadow orientation, and taxonomic species matching.',
      icon: Leaf,
      color: '#1E4620',
    },
    {
      id: 'Day to Day Life Scenarios',
      name: 'Day to Day Life',
      description: 'Tactile navigation trails, chronological key tracking, and peripheral hazard safeguards.',
      icon: Calendar,
      color: '#2A5D2F',
    },
    {
      id: 'General Public Health and Care',
      name: 'Public Health & Care',
      description: 'Physical rules of water purification, thermal pasteurization, and clay filters.',
      icon: HeartPulse,
      color: '#4C8E51',
    },
    {
      id: 'Social Helpers',
      name: 'Social Helpers & Crafts',
      description: 'Applied wood grain strength evaluation and carpenter material load tolerances.',
      icon: Hammer,
      color: '#61A367',
    },
    {
      id: 'Government Bodies and Services',
      name: 'Government & Services',
      description: 'Communal library document conservation, forest ranger tasks, and public fire codes.',
      icon: Building,
      color: '#83BD88',
    },
    {
      id: 'Basic Science',
      name: 'Basic Science',
      description: 'Gravity, mechanical gear translations, wood crankshaft limits, and physical inertia.',
      icon: Settings,
      color: '#8B3A33',
    },
    {
      id: 'Daily Applied Math & Economics',
      name: 'Daily Math & Economics',
      description: 'Dual-pan balancing scale limits, resource bartering, and direct unit gravity size.',
      icon: Scale,
      color: '#9C6A28',
    }
  ];

  // Filter visible scenarios by age group AND Category Navigation
  const visibleScenarios = KIDS_SCENARIOS.filter(s => {
    const matchesAge = s.ageGroup === userAgeGroup;
    const matchesCategory = selectedCategory === 'All' || s.category === selectedCategory;
    return matchesAge && matchesCategory;
  });

  return (
    <div className="w-full max-w-6xl mx-auto px-6 py-12 space-y-12">
      
      {/* 1. Welcoming Hero Banner - Cleaned of inner profile widget, now immersive photographic backdrop */}
      <div 
        className="rounded-3xl p-8 md:p-12 border border-emerald-500/20 bg-cover bg-center relative overflow-hidden flex flex-col items-start justify-center gap-6 shadow-lg min-h-[300px] group transition-all duration-500 hover:shadow-xl"
        style={{ 
          backgroundImage: `linear-gradient(rgba(10, 26, 12, 0.72), rgba(10, 26, 12, 0.88)), url('https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=1600&q=80')` 
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/80 via-emerald-950/40 to-transparent mix-blend-multiply opacity-85 pointer-events-none" />
        <div className="absolute inset-0 bg-black/25 opacity-40 pointer-events-none" />
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-emerald-500/15 blur-3xl pointer-events-none" />
        
        <div className="space-y-4 max-w-2xl relative z-10 text-left">
          <span className="font-mono text-[10px] tracking-widest uppercase font-bold text-emerald-300 block px-2.5 py-1 bg-emerald-500/20 rounded w-max border border-emerald-500/25 backdrop-blur-sm">
            Recalibrating IQ Baseline for Next Gen
          </span>
          <h1 className="font-serif text-3.5xl md:text-5.5xl tracking-tight font-serif-heading text-white font-extrabold drop-shadow-sm">
            Junior Human Evolution
          </h1>
          <p className="font-sans font-light text-sm md:text-base leading-relaxed text-emerald-100/90">
            Welcome to the CLP child-centric diagnostic cockpit. We help children from ages 4-10 develop high-depth, applied situational intelligence—reviving the tactile, motor, and spatial craft lost in an automated screen-swipe era.
          </p>
        </div>
      </div>

      {/* 2. Cockpit Navigation Sub-Tabs */}
      <div className="flex border-b border-current/10 gap-6">
        <button
          onClick={() => onSelectSubTab('simulations')}
          className={`pb-3 font-mono text-xs font-bold uppercase tracking-wider flex items-center gap-2 cursor-pointer transition-all border-b-2 ${
            activeSubTab === 'simulations'
              ? 'border-emerald-600 text-[#2A5D2F] dark:text-emerald-300 font-bold'
              : 'border-transparent text-current opacity-60 hover:opacity-90'
          }`}
        >
          <Compass className="w-4 h-4" />
          Active Simulations ({visibleScenarios.length})
        </button>
        <button
          onClick={() => onSelectSubTab('profiles')}
          className={`pb-3 font-mono text-xs font-bold uppercase tracking-wider flex items-center gap-2 cursor-pointer transition-all border-b-2 ${
            activeSubTab === 'profiles'
              ? 'border-emerald-600 text-[#2A5D2F] dark:text-emerald-300 font-bold'
              : 'border-transparent text-current opacity-60 hover:opacity-90'
          }`}
        >
          <User className="w-4 h-4" />
          Scout Profiles &amp; Registration ({profiles.length})
        </button>
      </div>

      {/* 3. Conditional Tab Views */}
      {activeSubTab === 'simulations' ? (
        <div className="space-y-8">
          {!activeProfile ? (
            <div className="p-10 rounded-3xl border-2 border-dashed border-[#1E4620]/25 bg-emerald-500/5 text-center space-y-4 max-w-xl mx-auto my-12 shadow-sm">
              <Brain className="w-12 h-12 mx-auto text-[#2A5D2F] dark:text-emerald-300 animate-pulse" />
              <h3 className="font-serif text-2xl font-bold font-serif-heading text-current">No Active Scout Logged</h3>
              <p className="text-xs opacity-80 leading-relaxed font-light max-w-md mx-auto">
                Continuous Learning Progressive trackers require a logged profile to measure dynamic mechanical ratios and trace geographic situational intelligence markers.
              </p>
              <div className="flex justify-center gap-4 pt-2">
                <button
                  onClick={() => onSelectSubTab('profiles')}
                  className="px-6 py-2.5 bg-[#1E4620] hover:bg-[#3C763D] text-white font-mono text-xs font-bold uppercase rounded-xl transition-all cursor-pointer shadow active:scale-95 text-center"
                >
                  Go to Scout Profiles &amp; Registration &rarr;
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Active Scout Status Strip */}
              <div className="p-4 rounded-2xl bg-emerald-500/5 dark:bg-[#152e18] border border-emerald-500/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs select-none">
                <div className="flex items-center gap-3 text-left">
                  <span className="text-3xl p-2 rounded-xl bg-emerald-500/15 select-none">{activeProfile.avatar}</span>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-bold font-serif text-sm text-[#112415] dark:text-white">{activeProfile.name}</p>
                      <span className="text-[9px] font-mono font-bold bg-[#1E4620] text-emerald-100 dark:bg-emerald-600 px-2 py-0.5 rounded-full uppercase">
                        {activeProfile.age >= 7 ? 'Junior Pioneer' : 'Young Discoverer'}
                      </span>
                    </div>
                    <p className="text-[10px] font-mono opacity-70">Logging evaluation benchmarks for Category: <strong className="text-[#2A5D2F] dark:text-emerald-400">{selectedCategory}</strong></p>
                  </div>
                </div>
                <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
                  <div className="font-mono text-right sm:text-left">
                    <span className="text-[9px] opacity-60 block uppercase">GROWTH LEVEL STACK</span>
                    <span className="font-bold text-[#2A5D2F] dark:text-emerald-300 flex items-center gap-1 font-mono-data">
                      <Flame className="w-3.5 h-3.5 fill-current text-current font-bold" />
                      {activeProfile.score} GP
                    </span>
                  </div>
                  <button
                    onClick={() => onSelectSubTab('profiles')}
                    className="px-3 py-1.5 border border-current/10 rounded-lg hover:bg-current/10 font-mono text-[9px] font-bold uppercase cursor-pointer text-current"
                  >
                    Change Scout
                  </button>
                </div>
              </div>

              {/* Grid content wrapper */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* 2. Visual Recalibrated IQ Progress Map (Left, span 4) */}
          <div className="lg:col-span-4 border border-emerald-500/10 bg-emerald-500/5 rounded-3xl p-6 space-y-6">
            <div className="space-y-1">
              <span className="font-mono text-xs opacity-50 block">CONTINUOUS HUMAN INDEX TRACKER</span>
              <h3 className="font-serif text-2xl font-serif-heading flex items-center gap-2 text-current">
                <Brain className="w-5 h-5 text-[#2A5D2F] dark:text-emerald-300" />
                Evolution IQ Map
              </h3>
              <p className="text-xs font-light opacity-85 leading-relaxed">
                Rather than testing memorized textbook formulas, we measure direct physical lever logic, circadian sun orientation, and natural materials intelligence.
              </p>
            </div>

            {/* Simulated Live Meters */}
            <div className="space-y-5">
              
              {/* Meter 1: Spatial shadow orientation */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-mono">
                  <span className="font-bold opacity-85 text-emerald-900 dark:text-emerald-300">Section IQ: Solar Shadow (Spatial)</span>
                  <span className="font-mono-data font-bold text-[#2A5D2F] dark:text-emerald-300">{activeProfile.iqMeters.spatial}%</span>
                </div>
                <div className="h-2 rounded-full bg-current/10 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${activeProfile.iqMeters.spatial}%` }}
                    transition={{ duration: 0.8 }}
                    className="h-full bg-[#1E4620] dark:bg-emerald-400 rounded-full"
                  />
                </div>
                <span className="text-[9px] opacity-60 font-mono leading-none block">Sun Dial orientation accuracy</span>
              </div>

              {/* Meter 2: Physical Crank Mechanics */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-mono">
                  <span className="font-bold opacity-85 text-emerald-900 dark:text-emerald-300">Section IQ: Crank Mechanical IQ</span>
                  <span className="font-mono-data font-bold text-[#2A5D2F] dark:text-emerald-300">{activeProfile.iqMeters.mechanical}%</span>
                </div>
                <div className="h-2 rounded-full bg-current/10 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${activeProfile.iqMeters.mechanical}%` }}
                    transition={{ duration: 0.8 }}
                    className="h-full bg-[#1E4620] dark:bg-emerald-400 rounded-full"
                  />
                </div>
                <span className="text-[9px] opacity-60 font-mono leading-none block">Kinematic wood gear matching</span>
              </div>

              {/* Meter 3: Auditory Memory */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-mono">
                  <span className="font-bold opacity-85 text-emerald-900 dark:text-emerald-300">Section IQ: Sensory Auditory IQ</span>
                  <span className="font-mono-data font-bold text-[#2A5D2F] dark:text-emerald-300">{activeProfile.iqMeters.sensory}%</span>
                </div>
                <div className="h-2 rounded-full bg-current/10 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${activeProfile.iqMeters.sensory}%` }}
                    transition={{ duration: 0.8 }}
                    className="h-full bg-[#1E4620] dark:bg-emerald-400 rounded-full"
                  />
                </div>
                <span className="text-[9px] opacity-60 font-mono leading-none block">Birdsong harmonic pattern memory</span>
              </div>

              {/* Meter 4: Resourcefulness Weight Barter */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-mono">
                  <span className="font-bold opacity-85 text-emerald-900 dark:text-emerald-300">Section IQ: Proportional Scale IQ</span>
                  <span className="font-mono-data font-bold text-[#2A5D2F] dark:text-emerald-300">{activeProfile.iqMeters.resourceful}%</span>
                </div>
                <div className="h-2 rounded-full bg-current/10 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${activeProfile.iqMeters.resourceful}%` }}
                    transition={{ duration: 0.8 }}
                    className="h-full bg-[#1E4620] dark:bg-emerald-400 rounded-full"
                  />
                </div>
                <span className="text-[9px] opacity-60 font-mono leading-none block">Dual-pan gravity weight barter</span>
              </div>

              {/* Meter 5: Botany classification */}
              <div className="space-y-1">
                <div className="flex justify-between text-xs font-mono">
                  <span className="font-bold opacity-85 text-emerald-900 dark:text-emerald-300">Section IQ: Leaf Vein Morphology</span>
                  <span className="font-mono-data font-bold text-[#2A5D2F] dark:text-emerald-300">{activeProfile.iqMeters.botanical}%</span>
                </div>
                <div className="h-2 rounded-full bg-current/10 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${activeProfile.iqMeters.botanical}%` }}
                    transition={{ duration: 0.8 }}
                    className="h-full bg-[#1E4620] dark:bg-emerald-400 rounded-full"
                  />
                </div>
                <span className="text-[9px] opacity-60 font-mono leading-none block">Foliage veins taxonomic sorting</span>
              </div>

            </div>

            <div className="pt-4 border-t border-current/10 flex items-center gap-2 text-xs font-light text-current opacity-70">
              <Star className="w-4 h-4 text-[#2A5D2F] dark:text-emerald-300 fill-current animate-pulse" />
              <span>Solve simulations to calibrate {activeProfile.name}'s diagnostic stack!</span>
            </div>
          </div>

          {/* 3. Scenario Selection Grid (Right, span 8) */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* INTRICATE "IQ Category Navigations with Intuitive Navigation to Dashboards" */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Compass className="w-5 h-5 text-[#2A5D2F] dark:text-emerald-300" />
                <h3 className="font-serif text-xl font-serif-heading font-bold text-current">IQ Category Navigation</h3>
              </div>
              <p className="text-xs opacity-75">
                Each walks-of-life category targets high-depth cognitive benchmarks. Select a category below to immediately filter and navigate to the associated diagnostics.
              </p>
              
              {/* Highly polished, auto-wrapping compact pill-deck of filters */}
              <div className="flex flex-wrap gap-2 pt-1">
                {IQ_CATEGORIES.map((cat) => {
                  const IconComp = cat.icon;
                  const isSelected = selectedCategory === cat.id;
                  const taskCount = cat.id === 'All' 
                    ? KIDS_SCENARIOS.filter(s => s.ageGroup === userAgeGroup).length
                    : KIDS_SCENARIOS.filter(s => s.ageGroup === userAgeGroup && s.category === cat.id).length;

                  return (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`px-3 py-1.5 rounded-xl border text-[10px] font-medium transition-all duration-150 cursor-pointer flex items-center gap-2 select-none ${
                        isSelected 
                          ? 'border-[#1E4620] bg-[#1E4620] text-white shadow-sm'
                          : 'border-current/10 bg-current/5 hover:bg-current/10 text-current opacity-85 hover:opacity-100'
                      }`}
                    >
                      <IconComp className="w-3.5 h-3.5" />
                      <span className="font-serif font-bold tracking-tight">{cat.name}</span>
                      <span className={`font-mono text-[8.5px] px-1.5 py-0.5 rounded-full ${isSelected ? 'bg-white/20 text-white' : 'bg-current/10'}`}>
                        {taskCount}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Active filter card brief */}
            <div className="p-4 rounded-2xl bg-current/5 border border-current/10 space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-mono text-[#2A5D2F] dark:text-emerald-300 font-bold">
                <span className="w-2 h-2 rounded-full bg-emerald-600" />
                Active Category View: {selectedCategory === 'All' ? 'Showing All Tasks' : selectedCategory}
              </div>
              <p className="text-[10px] font-light opacity-80 pl-3.5">
                Showing {visibleScenarios.length} available simulations calibrated for your ward's age tier ({userAgeGroup === 'young' ? 'Age 4-6 Young Discoverer' : 'Age 7-10 Junior Pioneer'}).
              </p>
            </div>

            {/* Simulations selection board */}
            {visibleScenarios.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {visibleScenarios.map((sc) => {
                  const isCompleted = activeProfile.completedScenarios.includes(sc.id);
                  return (
                    <div
                      key={sc.id}
                      className="rounded-2xl border border-current/10 p-5 font-sans space-y-4 hover:shadow-xl hover:border-emerald-600/35 transition-all flex flex-col justify-between bg-current/[0.02]"
                    >
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span
                            className="font-mono text-[8px] uppercase tracking-wider font-extrabold px-2.5 py-0.5 rounded-full border bg-emerald-500/5 text-[#2A5D2F] border-emerald-500/10 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-500/30"
                          >
                            {sc.category}
                          </span>

                          {isCompleted && (
                            <span className="font-mono text-[8px] text-[#2A5D2F] dark:text-emerald-300 font-bold flex items-center gap-1 bg-emerald-500/10 dark:bg-emerald-950/40 border border-emerald-500/10 dark:border-emerald-500/30 px-2.5 py-0.5 rounded-full">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#2A5D2F] dark:bg-emerald-300 animate-pulse" />
                              Completed
                            </span>
                          )}
                        </div>

                        <h3 className="font-serif text-lg font-bold font-serif-heading leading-tight text-[#112415] dark:text-neutral-100">
                          {sc.title}
                        </h3>
                        <p className="text-xs opacity-75 font-light leading-relaxed line-clamp-3">{sc.description}</p>
                        
                        <div className="pt-2 border-t border-current/5 space-y-1 opacity-85 text-[9px] font-mono leading-relaxed pl-1">
                          <p><strong className="text-[#2A5D2F] dark:text-emerald-300 font-bold">Applied Focus:</strong> {sc.cognitiveFocus}</p>
                          <p><strong className="opacity-60">Contrast Index:</strong> {sc.recalibrationContrast}</p>
                        </div>
                      </div>

                      <button
                        onClick={() => onStartScenario(sc)}
                        className="w-full mt-4 py-3 bg-[#1E4620] dark:bg-[#437A47] hover:bg-[#3C763D] text-white hover:opacity-95 font-mono text-[9px] font-bold tracking-wider rounded-xl flex items-center justify-center gap-1.5 cursor-pointer transition-transform active:scale-[0.98]"
                      >
                        <span>{isCompleted ? 'REPLAY CHALLENGE' : 'LAUNCH SIMULATION'}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-12 border border-dashed border-current/10 rounded-2xl space-y-2">
                <p className="text-xs opacity-65 font-mono">No simulations registered in this category for {userAgeGroup === 'young' ? 'Young Discoverers' : 'Junior Pioneers'}.</p>
                <button
                  onClick={() => setSelectedCategory('All')}
                  className="px-4 py-1.5 bg-emerald-500/10 text-[#2A5D2F] dark:text-emerald-300 font-mono text-[9px] rounded-full hover:bg-emerald-500/15"
                >
                  Clear filters & show all available tasks
                </button>
              </div>
            )}

            <div className="p-4 rounded-xl border border-emerald-500/15 bg-emerald-500/5 text-[10px] font-mono flex items-start gap-2 text-current opacity-85">
              <ShieldAlert className="w-4 h-4 text-[#2A5D2F] dark:text-emerald-300 shrink-0" />
              <span>
                To shift active profiles from Young Discoverer (ages 4-6) to Junior Pioneer (ages 7-10), register a child above with age 7 or higher. The assessment board and categories automatically adapt dynamic scaling parameters!
              </span>
            </div>
          </div>

        </div>
            </>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start text-left animate-fade-in">
          
          {/* COLUMN 1: SELECT EXISTING PROFILES */}
          <div className="lg:col-span-5 border border-current/10 bg-current/5 p-6 rounded-3xl space-y-4">
            <h3 className="font-serif text-xl font-bold font-serif-heading flex items-center gap-2 text-current">
              <Users className="w-5 h-5 text-[#2A5D2F] dark:text-emerald-300" />
              Active Intelligence Scouts
            </h3>
            <p className="text-xs opacity-85 leading-relaxed font-light">
              Select an existing child scout profile to commence targeted cognitive simulations and record progress metrics.
            </p>

            <div className="space-y-2 mt-4 max-h-[400px] overflow-y-auto pr-1">
              {profiles.length > 0 ? (
                profiles.map((p, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      onSelectProfile(p);
                      onSelectSubTab('simulations'); // Auto switch back to games
                    }}
                    className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between cursor-pointer ${
                      activeProfile?.name === p.name
                        ? 'bg-[#1E4620]/15 dark:bg-emerald-500/15 border-emerald-600/50'
                        : 'bg-white dark:bg-[#1E2E21]/50 border-current/10 hover:border-[#437A47]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2.5xl p-2 rounded-xl bg-current/10 select-none">{p.avatar}</span>
                      <div className="text-left">
                        <div className="flex items-center gap-1.5">
                          <p className="font-bold text-current">{p.name}</p>
                          {activeProfile?.name === p.name && (
                            <span className="text-[8px] bg-emerald-750 text-white px-1.5 rounded-full font-mono uppercase font-bold">Active</span>
                          )}
                        </div>
                        <p className="text-[10px] opacity-65 font-mono text-left">
                          Age: {p.age} | {p.age >= 7 ? 'Junior Pioneer' : 'Young Discoverer'}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs px-2 py-0.5 rounded bg-emerald-700/15 text-[#2A5D2F] dark:text-emerald-300 font-bold font-mono-data">
                        {p.score} GP
                      </span>
                    </div>
                  </button>
                ))
              ) : (
                <p className="text-xs text-center py-8 opacity-60">No profiles registered yet.</p>
              )}
            </div>

            {activeProfile && (
              <div className="pt-4 border-t border-current/10 text-center">
                <button
                  onClick={() => onSelectProfile(null as any)}
                  className="text-xs font-mono text-rose-600 dark:text-rose-400 hover:underline cursor-pointer"
                >
                  Unselect Current Scout (Sign Out)
                </button>
              </div>
            )}
          </div>

          {/* COLUMN 2: NEW SCOUT REGISTRATION */}
          <div className="lg:col-span-7 border border-emerald-500/20 bg-emerald-500/5 p-6 rounded-3xl space-y-4 text-left">
            <h3 className="font-serif text-xl font-bold font-serif-heading flex items-center gap-2 text-current">
              <UserPlus className="w-5 h-5 text-[#2A5D2F] dark:text-emerald-300" />
              Register New Scout Profile
            </h3>
            <p className="text-xs opacity-85 leading-relaxed font-light">
              Add a student profile to open age-tailored tests. Ages 4-6 target Young Discoverer modules, and ages 7-10 unlock Junior Pioneer evaluations.
            </p>

            <form onSubmit={handleRegisterKid} className="space-y-4 pt-2">
              <div className="space-y-1">
                <label className="text-[10px] font-mono tracking-wider font-bold opacity-75">CHILD'S DISPLAY NAME</label>
                <input
                  type="text"
                  placeholder="e.g. Maya Chen"
                  maxLength={16}
                  value={newKidName}
                  onChange={(e) => setNewKidName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white dark:bg-[#121c14] border border-current/15 text-xs font-mono focus:outline-none focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 text-current text-left"
                  required
                />
              </div>

              <div className="flex items-center justify-between gap-4 text-xs">
                <div className="space-y-1 text-left">
                  <span className="text-[10px] font-mono tracking-wider font-bold opacity-75">AGE OF CHILD (4-10)</span>
                  <p className="text-[9px] opacity-65 leading-none">Scales cognitive benchmarks</p>
                </div>
                <input
                  type="number"
                  min="4"
                  max="10"
                  value={newKidAge}
                  onChange={(e) => setNewKidAge(parseInt(e.target.value) || 6)}
                  className="w-20 px-3 py-2 bg-white dark:bg-[#121c14] border border-[#1E4620]/20 text-center rounded-xl font-mono font-bold focus:outline-none focus:ring-1 focus:ring-[#1E4620] dark:focus:ring-emerald-400 text-current"
                />
              </div>

              <div className="space-y-2 text-left">
                <span className="text-[10px] font-mono tracking-wider font-bold opacity-75 block">SELECT INTUITIVE SCOUT PATHWAY</span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {AVATARS.map((avatar) => (
                    <button
                      type="button"
                      key={avatar.id}
                      onClick={() => setSelectedAvatar(avatar.id)}
                      className={`p-3 rounded-xl border text-center transition-all cursor-pointer flex flex-col items-center gap-1.5 ${
                        selectedAvatar === avatar.id 
                          ? 'border-[#1E4620] dark:border-emerald-400 bg-emerald-500/15 ring-2 ring-[#1E4620] dark:ring-emerald-400 font-bold' 
                          : 'border-current/10 bg-white/40 dark:bg-emerald-950/20 hover:bg-current/5'
                      }`}
                    >
                      <span className="text-2.5xl">{avatar.icon}</span>
                      <span className="text-[9px] font-bold font-mono text-current leading-tight truncate w-full">{avatar.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#1E4620] dark:bg-[#437A47] hover:bg-[#3C763D] hover:opacity-95 text-white text-xs font-mono font-bold uppercase rounded-xl cursor-pointer shadow transition-all duration-200 text-center mt-2"
              >
                Assemble Scout Evolution Profile
              </button>
            </form>
          </div>

        </div>
      )}
    </div>
  );
}
