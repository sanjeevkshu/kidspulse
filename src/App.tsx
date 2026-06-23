import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sun, Moon, Sparkles, BookOpen, Layers, Info, Brain, Sliders, ChevronRight, Award, Compass, BarChart2, User, Menu, X } from 'lucide-react';
import ClpLogo from './components/ClpLogo';
import KidsDashboard from './components/KidsDashboard';
import SituationCanvas from './components/SituationCanvas';
import PerformanceDashboard from './components/PerformanceDashboard';
import { KidProfile, KidScenario, RuntimeTokens } from './types/kids';
import { KIDS_SCENARIOS } from './data/kidsScenarios';
import Markdown from 'react-markdown';
import { LANDING_CMS, FOUNDERS_CMS } from './data/cms';

type ActiveTab = 'who_we_are' | 'about_initiative' | 'simulation_cockpit' | 'performance_dashboard';

export default function App() {
  const [activeTab, setActiveTab ] = useState<ActiveTab>('simulation_cockpit');
  const [isDark, setIsDark] = useState<boolean>(false); // Default human-centric warm light spectrum

  // Lifted child profiles list to keep Cockpit and Performance Dashboard in beautiful lockstep
  const [profiles, setProfiles] = useState<KidProfile[]>([
    {
      name: "Maya Chen",
      age: 6,
      avatar: "⚙️",
      score: 120,
      completedScenarios: ['sc_sun_shadow'],
      iqMeters: { spatial: 65, mechanical: 80, sensory: 40, resourceful: 55, botanical: 70 }
    },
    {
      name: "Aiden Miller",
      age: 8,
      avatar: "🌲",
      score: 75,
      completedScenarios: [],
      iqMeters: { spatial: 50, mechanical: 45, sensory: 70, resourceful: 60, botanical: 40 }
    }
  ]);

  // Active child profile state
  const [activeProfile, setActiveProfile] = useState<KidProfile | null>(null);

  // Active subtab inside the simulation cockpit ('simulations' or 'profiles')
  const [activeSubTab, setActiveSubTab] = useState<'simulations' | 'profiles'>('simulations');

  // Active scenario playing state
  const [activeScenario, setActiveScenario] = useState<KidScenario | null>(null);

  // Completed scenario tracking for adjacent recommendations
  const [completedScenario, setCompletedScenario] = useState<KidScenario | null>(null);

  // Mobile menu open state for robust, responsive primary navigation
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  // Deep linking and query based static SSG routing handlers
  const navigateToTab = (tab: ActiveTab) => {
    setActiveTab(tab);
    setActiveScenario(null);
    const searchParams = new URLSearchParams(window.location.search);
    searchParams.set('page', tab);
    searchParams.delete('id');
    searchParams.delete('category');
    window.history.pushState(null, '', `?${searchParams.toString()}`);
  };

  const navigateToScenario = (sc: KidScenario | null) => {
    setActiveScenario(sc);
    const searchParams = new URLSearchParams(window.location.search);
    if (sc) {
      searchParams.set('page', 'scenario');
      searchParams.set('id', sc.id);
      searchParams.set('category', sc.category);
    } else {
      searchParams.set('page', 'simulation_cockpit');
      searchParams.delete('id');
      searchParams.delete('category');
    }
    window.history.pushState(null, '', `?${searchParams.toString()}`);
  };

  // Sync URL routes with State on popstate (Back/Forward) and on initial load
  useEffect(() => {
    const handleUrlSync = () => {
      const searchParams = new URLSearchParams(window.location.search);
      const page = searchParams.get('page') || 'simulation_cockpit';
      const scenarioId = searchParams.get('id');

      if (page === 'scenario' && scenarioId) {
        const found = KIDS_SCENARIOS.find(s => s.id === scenarioId);
        if (found) {
          setActiveScenario(found);
          setActiveTab('simulation_cockpit');
        }
      } else {
        setActiveScenario(null);
        if (['who_we_are', 'about_initiative', 'simulation_cockpit', 'performance_dashboard'].includes(page)) {
          setActiveTab(page as ActiveTab);
        } else {
          setActiveTab('simulation_cockpit');
        }
      }
    };

    handleUrlSync();
    window.addEventListener('popstate', handleUrlSync);
    return () => window.removeEventListener('popstate', handleUrlSync);
  }, []);

  // Auto-initialize active profile to ensure elegant UX on first mount
  useEffect(() => {
    if (profiles.length > 0 && !activeProfile) {
      setActiveProfile(profiles[0]);
    }
  }, [profiles, activeProfile]);

  // Dynamic Design Tokens state representing "Design as Code" with Bio Eco-Friendly Palette
  const [designerTokens, setDesignerTokens] = useState<RuntimeTokens>({
    bgAlabaster: '#F7FAF7',
    bgSandstone: '#EBF2EB',
    textCharcoal: '#112415',
    accentForest: '#1E4620',
    accentMoss: '#437A47',
    accentTerracotta: '#2A5D2F',
    accentOchre: '#35733C',
    radiusMd: '24px',
    radiusBtn: '12px',
    animationSpeed: 'base',
  });

  // High score completion celebratory message
  const [showCelebration, setShowCelebration] = useState(false);
  const [latestPoints, setLatestPoints] = useState(0);

  // Sync background colors with theme mode utilizing Bio-Eco standards
  useEffect(() => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      root.style.backgroundColor = '#0B130C';
    } else {
      root.classList.remove('dark');
      root.style.backgroundColor = designerTokens.bgAlabaster;
    }
  }, [isDark, designerTokens.bgAlabaster]);

  // Inject CSS Variables dynamically mapped to the Live Nature Tokens
  const tokenStyleSheet = `
    :root {
      --color-brand-light-primary: ${designerTokens.bgAlabaster};
      --color-brand-light-secondary: ${designerTokens.bgSandstone};
      --color-brand-light-text: ${designerTokens.textCharcoal};
      --color-health-start: ${designerTokens.accentForest};
      --color-health-end: ${designerTokens.accentMoss};
      --color-skills-start: ${designerTokens.accentTerracotta};
      --color-skills-end: ${designerTokens.accentTerracotta};
      --color-arts-start: ${designerTokens.accentOchre};
      --color-arts-end: ${designerTokens.accentOchre};
    }
  `;

  // Get recommendation for next scenario in the same category
  const getNextScenarioInSameCategory = (completed: KidScenario | null) => {
    if (!completed) return null;
    const candidates = KIDS_SCENARIOS.filter(s => s.category === completed.category && s.id !== completed.id);
    if (activeProfile) {
      const uncompleted = candidates.filter(s => !activeProfile.completedScenarios.includes(s.id));
      if (uncompleted.length > 0) return uncompleted[0];
    }
    return candidates[0] || null;
  };

  // Handle finished situational simulations
  const handleCompleteScenario = (points: number, updatedIqMeters: any) => {
    if (activeProfile && activeScenario) {
      setCompletedScenario(activeScenario); // track completed scenario for recommendations
      const isAlreadyCompleted = activeProfile.completedScenarios.includes(activeScenario.id);
      const updatedCompletes = isAlreadyCompleted 
        ? activeProfile.completedScenarios 
        : [...activeProfile.completedScenarios, activeScenario.id];

      const bonusPoints = isAlreadyCompleted ? 5 : points;

      setActiveProfile({
        ...activeProfile,
        score: activeProfile.score + bonusPoints,
        completedScenarios: updatedCompletes,
        iqMeters: updatedIqMeters
      });

      setLatestPoints(bonusPoints);
      setShowCelebration(true);
    }
    setActiveScenario(null);
  };

  const recommendedScenario = getNextScenarioInSameCategory(completedScenario);

  return (
    <div
      style={{
        backgroundColor: isDark ? '#0B130C' : designerTokens.bgAlabaster,
        color: isDark ? '#FFFFFF' : designerTokens.textCharcoal,
      }}
      className={`min-h-screen flex flex-col transition-colors duration-400 font-sans ${isDark ? 'dark' : ''}`}
    >
      {/* Inject our dynamic runtime stylesheet for instantaneous updates */}
      <style>{tokenStyleSheet}</style>

      {/* Sticky & Adaptive Navigation Bar (Mobile 1st Adaptive Architecture) */}
      <nav
        style={{
          borderBottomColor: isDark ? 'rgba(78, 129, 86, 0.15)' : 'rgba(17, 36, 21, 0.08)',
          backgroundColor: isDark ? 'rgba(11, 19, 12, 0.92)' : 'rgba(247, 250, 247, 0.92)'
        }}
        className="sticky top-0 z-50 backdrop-blur-md border-b text-current"
      >
        <div className="max-w-6xl mx-auto px-6 h-18 flex items-center justify-between">
          
          {/* Master Locked CLP Logo */}
          <ClpLogo
            startColor={isDark ? '#4C8E51' : '#1E4620'}
            endColor="#83BD88"
            size={38}
            showText={true}
            className="cursor-pointer"
          />

          {/* Primary Navigations: Desktop Only viewports */}
          <div className="hidden md:flex items-center gap-1.5 bg-current/5 p-1 rounded-full">
            <button
              onClick={() => navigateToTab('simulation_cockpit')}
              className={`px-5 py-2 rounded-full font-mono text-[10px] tracking-wider font-bold uppercase transition-all duration-300 flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'simulation_cockpit'
                  ? 'bg-[#1E4620] dark:bg-[#437A47] text-white shadow-sm'
                  : 'hover:bg-current/5 opacity-70 hover:opacity-100 font-mono text-current'
              }`}
            >
              <Compass className="w-3.5 h-3.5" />
              Simulation Cockpit
            </button>

            <button
              onClick={() => navigateToTab('performance_dashboard')}
              className={`px-5 py-2 rounded-full font-mono text-[10px] tracking-wider font-bold uppercase transition-all duration-300 flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'performance_dashboard'
                  ? 'bg-[#1E4620] dark:bg-[#437A47] text-white shadow-sm'
                  : 'hover:bg-current/5 opacity-70 hover:opacity-100 font-mono text-current'
              }`}
            >
              <BarChart2 className="w-3.5 h-3.5" />
              Performance Dashboard
            </button>

            <button
              onClick={() => navigateToTab('who_we_are')}
              className={`px-5 py-2 rounded-full font-mono text-[10px] tracking-wider font-bold uppercase transition-all duration-300 flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'who_we_are'
                  ? 'bg-[#1E4620] dark:bg-[#437A47] text-white shadow-sm'
                  : 'hover:bg-current/5 opacity-70 hover:opacity-100 font-mono text-current'
              }`}
            >
              <Brain className="w-3.5 h-3.5" />
              Who We Are
            </button>

            <button
              onClick={() => navigateToTab('about_initiative')}
              className={`px-5 py-2 rounded-full font-mono text-[10px] tracking-wider font-bold uppercase transition-all duration-300 flex items-center gap-1.5 cursor-pointer ${
                activeTab === 'about_initiative'
                  ? 'bg-[#1E4620] dark:bg-[#437A47] text-white shadow-sm'
                  : 'hover:bg-current/5 opacity-70 hover:opacity-100 font-mono text-current'
              }`}
            >
              <Info className="w-3.5 h-3.5" />
              About Initiative
            </button>
          </div>

          {/* Action Area: Scout quick badges + Dark mode + Mobile Burger */}
          <div className="flex items-center gap-2 sm:gap-3">
            {activeProfile ? (
              <button
                onClick={() => {
                  navigateToTab('simulation_cockpit');
                  setActiveSubTab('profiles');
                  setIsMobileMenuOpen(false);
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 hover:bg-emerald-500/20 text-[10px] text-[#2A5D2F] dark:text-emerald-300 font-mono tracking-wide cursor-pointer transition-colors"
                title="Active Scout Workspace - Click to Switch Profiles"
              >
                <span className="text-xs select-none">{activeProfile.avatar}</span>
                <span className="font-bold inline truncate max-w-[70px] sm:max-w-[90px]">{activeProfile.name}</span>
                <span className="text-[9px] opacity-75 font-mono">({activeProfile.score} GP)</span>
              </button>
            ) : (
              <button
                onClick={() => {
                  navigateToTab('simulation_cockpit');
                  setActiveSubTab('profiles');
                  setIsMobileMenuOpen(false);
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-current/5 border border-current/10 hover:bg-current/10 text-[10px] font-mono tracking-wide cursor-pointer transition-colors opacity-75"
              >
                <User className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" />
                <span className="hidden sm:inline">Log Scout</span>
              </button>
            )}

            <button
              onClick={() => setIsDark(!isDark)}
              className="p-2 rounded-full bg-current/5 border border-current/10 hover:bg-current/10 active:scale-95 transition-transform cursor-pointer text-inherit"
              aria-label="Toggle visual contrast"
            >
              {isDark ? (
                <Sun className="w-4 h-4 text-emerald-400" />
              ) : (
                <Moon className="w-4 h-4 text-emerald-950" />
              )}
            </button>

            {/* Mobile Menu Trigger (44px touch target) */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2.5 rounded-lg bg-current/5 border border-current/10 hover:bg-current/10 cursor-pointer text-current flex items-center justify-center transition-all"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-4.5 h-4.5 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <Menu className="w-4.5 h-4.5 text-emerald-800 dark:text-emerald-300" />
              )}
            </button>
            
            <div className="hidden lg:flex items-center bg-current/10 p-1 px-3.5 rounded-full text-[9px] font-mono tracking-wider font-bold text-current">
              EVOLUTION V2.0
            </div>
          </div>

        </div>

        {/* Collapsible Mobile Menu Drawer with motion animation */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="md:hidden overflow-hidden border-t border-current/10"
              style={{ backgroundColor: isDark ? 'rgba(10, 22, 11, 0.97)' : 'rgba(243, 247, 243, 0.97)' }}
            >
              <div className="px-6 py-6 space-y-3.5 flex flex-col">
                <button
                  onClick={() => {
                    navigateToTab('simulation_cockpit');
                    setIsMobileMenuOpen(false);
                  }}
                  className={`w-full py-3.5 px-4 rounded-xl text-left font-mono text-xs uppercase tracking-wider font-bold flex items-center gap-3 transition-colors ${
                    activeTab === 'simulation_cockpit'
                      ? 'bg-[#1E4620] dark:bg-[#437A47] text-white'
                      : 'bg-current/5 hover:bg-current/10 text-current'
                  }`}
                >
                  <Compass className="w-4 h-4" />
                  <span>Simulation Cockpit</span>
                </button>

                <button
                  onClick={() => {
                    navigateToTab('performance_dashboard');
                    setIsMobileMenuOpen(false);
                  }}
                  className={`w-full py-3.5 px-4 rounded-xl text-left font-mono text-xs uppercase tracking-wider font-bold flex items-center gap-3 transition-colors ${
                    activeTab === 'performance_dashboard'
                      ? 'bg-[#1E4620] dark:bg-[#437A47] text-white'
                      : 'bg-current/5 hover:bg-current/10 text-current'
                  }`}
                >
                  <BarChart2 className="w-4 h-4" />
                  <span>Performance Dashboard</span>
                </button>

                <button
                  onClick={() => {
                    navigateToTab('who_we_are');
                    setIsMobileMenuOpen(false);
                  }}
                  className={`w-full py-3.5 px-4 rounded-xl text-left font-mono text-xs uppercase tracking-wider font-bold flex items-center gap-3 transition-colors ${
                    activeTab === 'who_we_are'
                      ? 'bg-[#1E4620] dark:bg-[#437A47] text-white'
                      : 'bg-current/5 hover:bg-current/10 text-current'
                  }`}
                >
                  <Brain className="w-4 h-4" />
                  <span>Who We Are</span>
                </button>

                <button
                  onClick={() => {
                    navigateToTab('about_initiative');
                    setIsMobileMenuOpen(false);
                  }}
                  className={`w-full py-3.5 px-4 rounded-xl text-left font-mono text-xs uppercase tracking-wider font-bold flex items-center gap-3 transition-colors ${
                    activeTab === 'about_initiative'
                      ? 'bg-[#1E4620] dark:bg-[#437A47] text-white'
                      : 'bg-current/5 hover:bg-current/10 text-current'
                  }`}
                >
                  <Info className="w-4 h-4" />
                  <span>About Initiative</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Main Fluid Stage Section */}
      <main className="flex-1 w-full relative">
        <AnimatePresence mode="wait">
          
          {/* Celebrating Level Completion Overlay with adjacent advisory pathway */}
          {showCelebration && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-md p-4"
            >
              <motion.div
                initial={{ scale: 0.9, y: 30 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.9, y: 30 }}
                className="bg-[#F7FAF7] dark:bg-[#152217] text-[#112415] dark:text-[#FFFFFF] p-8 max-w-sm w-full rounded-3xl border border-current/15 text-center space-y-5 shadow-2xl relative"
              >
                <div className="w-14 h-14 rounded-full bg-emerald-100 dark:bg-emerald-950/60 flex items-center justify-center mx-auto text-emerald-600 dark:text-emerald-300 text-3xl animate-bounce">
                  🍀
                </div>

                <div className="space-y-1.5">
                  <span className="font-mono text-[9px] uppercase font-bold text-emerald-800 dark:text-emerald-300 tracking-widest pl-1 bg-emerald-500/10 rounded w-max mx-auto px-2 block">
                    Discovery Successful
                  </span>
                  <h3 className="font-serif text-2xl font-bold font-serif-heading">Intuition Calibrated!</h3>
                  <p className="text-xs font-light leading-relaxed opacity-85">
                    Excellent job! {activeProfile?.name} has completed a real-scenario evolution milestone. Applied cognitive indicators registered successfully!
                  </p>
                </div>

                <div className="p-3 rounded-2xl bg-emerald-500/5 dark:bg-emerald-500/10 border border-emerald-500/15 text-xs font-mono flex items-center justify-between">
                  <span>EVOLUTION SCORE ACQUIRED:</span>
                  <strong className="text-emerald-800 dark:text-emerald-300 text-xs font-bold">+{latestPoints} GP</strong>
                </div>

                {recommendedScenario ? (
                  <div className="bg-[#1E4620]/10 dark:bg-emerald-500/15 border border-[#1E4620]/25 dark:border-emerald-500/30 p-4 rounded-2xl text-left space-y-2.5">
                    <span className="font-mono text-[8px] tracking-widest text-[#2A5D2F] dark:text-emerald-400 font-bold block uppercase">
                      💡 DEVELOPMENT ADVISORY: NEXT PREFERRED PATH
                    </span>
                    <div className="space-y-1">
                      <h4 className="font-serif text-[12.5px] font-bold text-[#1E4620] dark:text-emerald-300 leading-tight">
                        {recommendedScenario.title}
                      </h4>
                      <p className="text-[10px] font-light leading-relaxed opacity-95">
                        To lock in adjacent spatial & mechanical milestones, we advise playing this next.
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        navigateToScenario(recommendedScenario);
                        setShowCelebration(false);
                      }}
                      className="w-full py-2 bg-[#8B3A33] hover:bg-[#a84d45] text-white font-mono text-[9px] font-bold uppercase tracking-wider rounded-lg cursor-pointer transition-transform duration-150 active:scale-95 flex items-center justify-center gap-1"
                    >
                      <span>Launch Next Challenge</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : null}

                <button
                  onClick={() => setShowCelebration(false)}
                  className="w-full py-2.5 bg-slate-350 dark:bg-slate-800 hover:opacity-90 text-current border border-current/10 font-mono text-[9px] font-bold uppercase tracking-wider rounded-xl cursor-pointer"
                >
                  Return to Cockpit
                </button>
              </motion.div>
            </motion.div>
          )}

          {/* Simulation Cockpit Tab -> Cognitive diagnostic playground & categories */}
          {activeTab === 'simulation_cockpit' && (
            <motion.div
              key="cockpit-view"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="w-full"
            >
              {activeScenario ? (
                <SituationCanvas
                  scenario={activeScenario}
                  profile={activeProfile!}
                  onBack={() => navigateToScenario(null)}
                  onCompleteScenario={handleCompleteScenario}
                  themeTokens={designerTokens}
                />
              ) : (
                <KidsDashboard
                  activeProfile={activeProfile}
                  onSelectProfile={setActiveProfile}
                  onStartScenario={navigateToScenario}
                  isDark={isDark}
                  themeTokens={designerTokens}
                  profiles={profiles}
                  onUpdateProfiles={setProfiles}
                  activeSubTab={activeSubTab}
                  onSelectSubTab={setActiveSubTab}
                />
              )}
            </motion.div>
          )}

          {/* Performance Dashboard Tab -> Reflections of User Simulation Performance */}
          {activeTab === 'performance_dashboard' && (
            <motion.div
              key="performance-view"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="w-full"
            >
              <PerformanceDashboard
                profiles={profiles}
                activeProfile={activeProfile}
                onSelectProfile={setActiveProfile}
                isDark={isDark}
                themeTokens={designerTokens}
              />
            </motion.div>
          )}

          {/* Who We Are Tab -> Fully Dynamic Markdown backed CMS Editorial Page */}
          {activeTab === 'who_we_are' && (
            <motion.div
              key="who-we-are"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="max-w-4xl mx-auto px-6 py-12 space-y-16"
            >
              {/* 1. Welcoming Hero Banner for Who We Are */}
              <div 
                className="rounded-3xl p-8 border border-amber-500/20 bg-cover bg-center relative overflow-hidden flex flex-col items-center justify-center text-center gap-4 shadow-lg min-h-[260px]"
                style={{ 
                  backgroundImage: `linear-gradient(rgba(14, 23, 16, 0.75), rgba(14, 23, 16, 0.9)), url('https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1600&q=80')` 
                }}
              >
                {/* Transparent overlays for perfect text contrast */}
                <div className="absolute inset-0 bg-gradient-to-b from-amber-950/20 via-transparent to-[#0a150e]/60 pointer-events-none" />
                <div className="absolute top-0 left-0 w-72 h-72 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />
                
                <div className="space-y-4 max-w-2xl relative z-10 text-white">
                  <span className="font-mono text-xs text-amber-300 font-bold tracking-widest uppercase px-3 py-1 bg-amber-500/20 rounded-full border border-amber-500/30">
                    Who We Are // Cognitive Pioneers
                  </span>
                  
                  {/* Authored via Landing Page Core Hero Markdown */}
                  <div className="markdown-body text-white prose-dark prose-xl text-center font-sans space-y-4">
                    <Markdown>{LANDING_CMS.whoWeAreHero}</Markdown>
                  </div>
                </div>
              </div>

              {/* Editorial Intro with Drop Cap (Authored via Editorial CMS Markdown) */}
              <div className="border-t border-b border-current/15 py-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-start my-12">
                <div className="md:col-span-4 font-mono text-xs uppercase tracking-wider text-[#2A5D2F] dark:text-emerald-300 font-bold space-y-2">
                  <p>// THE SEED OF PROGRESSION</p>
                  <p>ESTABLISHED JUNE 2026</p>
                  <p className="font-light tracking-wide opacity-75">// CMS MD-Backed Module</p>
                </div>
                <div className="md:col-span-8 text-sm font-light leading-relaxed opacity-95">
                  <div className="markdown-body prose-sm space-y-4 leading-relaxed font-sans first-letter:text-5xl first-letter:font-serif first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:text-[#2A5D2F] dark:first-letter:text-emerald-300">
                    <Markdown>{LANDING_CMS.whoWeAreEditorial}</Markdown>
                  </div>
                </div>
              </div>

              {/* Custom Designed Founders Grid from MD-backed cms array */}
              <div className="space-y-8">
                <h2 className="font-serif text-2xl font-serif-heading text-center tracking-tight">// Core Interdisciplinary Faculty</h2>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {FOUNDERS_CMS.map((f, i) => (
                    <div key={i} className="bg-current/5 border border-current/10 p-6 rounded-2xl space-y-4 flex flex-col justify-between">
                      <div className="space-y-3">
                        <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-xl">
                          {f.icon}
                        </div>
                        <h4 className="font-serif text-lg font-bold">{f.name}</h4>
                        <p className="font-mono text-[9px] uppercase tracking-wider text-[#2A5D2F] dark:text-emerald-300 font-bold">
                          {f.role}
                        </p>
                        
                        {/* Interactive Bio loaded via CMS MD */}
                        <div className="text-xs font-light leading-relaxed opacity-85 font-sans markdown-body prose-xs">
                          <Markdown>{f.bio}</Markdown>
                        </div>
                      </div>
                      <span className="font-mono text-[9px] opacity-50 block pt-4">// {f.email}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* The Call to Action inside Editorial */}
              <div className="rounded-3xl border border-emerald-500/10 p-8 bg-emerald-500/5 flex flex-col sm:flex-row items-center justify-between gap-8">
                <div className="space-y-2 text-center sm:text-left">
                  <h3 className="font-serif text-xl sm:text-2xl font-serif-heading font-medium">Want to benchmark spatial and kinetic IQ?</h3>
                  <p className="max-w-lg text-xs font-light leading-relaxed opacity-80">
                    Navigate to our Simulation Cockpit to initialize child profiles and observe situational diagnosis outcomes.
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab('simulation_cockpit')}
                  className="px-6 py-3 bg-[#1E4620] dark:bg-[#437A47] text-white hover:opacity-90 font-mono text-xs font-bold uppercase rounded-full cursor-pointer flex items-center gap-2 shrink-0"
                >
                  <span>Launch Simulation Cockpit</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

            </motion.div>
          )}

          {/* About This Initiative Tab -> Beautifully Rewritten Editorial Manifesto with live sandbox */}
          {activeTab === 'about_initiative' && (
            <motion.div
              key="about-view"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="w-full max-w-6xl mx-auto px-6 py-12 space-y-16"
            >
              
              {/* 1. Welcoming Hero Banner for About Initiative */}
              <div 
                className="rounded-3xl p-8 border border-emerald-500/20 bg-cover bg-center relative overflow-hidden flex flex-col items-center justify-center text-center gap-4 shadow-lg min-h-[260px]"
                style={{ 
                  backgroundImage: `linear-gradient(rgba(10, 35, 21, 0.72), rgba(10, 35, 21, 0.88)), url('https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=1600&q=80')` 
                }}
              >
                {/* Transparent scrim overlays */}
                <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/40 via-transparent to-emerald-950/60 pointer-events-none" />
                <div className="absolute bottom-0 right-0 w-80 h-80 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />
                
                <div className="space-y-4 max-w-3xl relative z-10 text-white">
                  <span className="font-mono text-xs text-emerald-300 font-bold tracking-widest uppercase px-2.5 py-1 bg-emerald-500/20 rounded-full border border-emerald-500/25">
                    About This Initiative // Pedagogical Manifesto
                  </span>
                  <h1 className="font-serif text-3.5xl sm:text-5.5xl tracking-tight leading-tight font-serif-heading font-bold text-white drop-shadow-md">
                    The Science of Tactile Cognitive Recovery
                  </h1>
                  <p className="max-w-2xl mx-auto text-sm sm:text-base font-light text-emerald-100/90 leading-relaxed">
                    We formulate empirical simulations to combat digital-flicker fatigue. Discover the exact cognitive networks targeted by our nature-aligned diagnostic categories.
                  </p>
                </div>
              </div>

              {/* Grid: Scientific Manifesto Left - Control Sandbox Right */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
                
                {/* Manifesto Columns fully authored in Markdown! */}
                <div className="lg:col-span-6 space-y-6">
                  <div className="p-1 border-b border-current/15 mb-4">
                    <h2 className="font-serif text-xl font-bold text-[#2A5D2F] dark:text-emerald-300 font-serif-heading">// Core Pillars (CMS)</h2>
                  </div>

                  <div className="bg-current/5 border border-current/10 p-6 rounded-2xl text-current font-light leading-relaxed markdown-body prose-sm space-y-4 font-sans">
                    <Markdown>{LANDING_CMS.aboutInitiativeOverview}</Markdown>
                  </div>
                </div>

                {/* Dynamic Performance Calibration Guidance Info Panel fully authored in Markdown! */}
                <div className="lg:col-span-6 space-y-4">
                  <div className="p-1 border-b border-current/15 mb-4">
                    <h2 className="font-serif text-xl font-serif-heading text-[#2A5D2F] dark:text-emerald-300">// Live Guidelines (CMS)</h2>
                  </div>
                  
                  <div className="bg-current/5 border border-current/10 p-6 rounded-2xl space-y-4">
                    <div className="text-current font-light leading-relaxed markdown-body prose-sm space-y-4 font-sans">
                      <Markdown>{LANDING_CMS.aboutGuidelines}</Markdown>
                    </div>
                    
                    <div className="pt-2">
                      <button
                        onClick={() => setActiveTab('performance_dashboard')}
                        className="px-5 py-2.5 bg-[#1E4620] dark:bg-[#437A47] text-white hover:opacity-90 font-mono text-[9px] uppercase tracking-wider font-bold rounded-xl cursor-pointer flex items-center gap-1.5"
                      >
                        <BarChart2 className="w-3.5 h-3.5" />
                        Explore Performance Dashboard
                      </button>
                    </div>
                  </div>
                </div>

              </div>

              {/* Concluding philosophical card */}
              <div className="rounded-3xl border border-emerald-500/10 p-8 bg-emerald-500/5 flex flex-col sm:flex-row items-center justify-between gap-8">
                <div className="space-y-4">
                  <h3 className="font-serif text-xl sm:text-2xl font-serif-heading font-medium">Ready to observe child performance vectors?</h3>
                  <p className="max-w-lg text-xs font-light leading-relaxed opacity-80">
                    Enter the Simulation Cockpit to define children configurations, filter active situational challenges, and watch dynamic IQ calibrations happen in real-time.
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab('simulation_cockpit')}
                  className="px-6 py-3 bg-[#1E4620] dark:bg-[#437A47] text-white hover:opacity-90 font-mono text-xs font-bold uppercase rounded-full cursor-pointer flex items-center gap-2"
                >
                  <span>Enter the Cockpit</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Humble Structural Margin Footer */}
      <footer
        style={{
          borderTopColor: isDark ? 'rgba(78, 129, 86, 0.15)' : 'rgba(17, 36, 21, 0.08)'
        }}
        className="py-12 px-6 border-t font-mono text-[10px] tracking-wider opacity-60 max-w-6xl mx-auto w-full flex flex-col md:flex-row items-center justify-between gap-6"
      >
        <div className="flex flex-col items-center md:items-start gap-1 text-center md:text-left">
          <p className="font-bold text-emerald-800 dark:text-emerald-400">CONTINUOUS LEARNING PROGRESSIVE (CLP) // NATURE FRAMEWORK</p>
          <p className="opacity-75">Human Intellectual Evolution — Recalibrating natural dynamics and ecological awareness.</p>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-4 text-center">
          <span className="flex items-center gap-1 justify-center">
            <Info className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            Bio Green & White Spectrum AAA Compliant
          </span>
          <span className="hidden md:inline">|</span>
          <span>© 2026 CLP RECALIBRATION FOR YOUNG MINDS</span>
        </div>
      </footer>

    </div>
  );
}
