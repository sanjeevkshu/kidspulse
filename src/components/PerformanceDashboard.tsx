import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { 
  Award, Brain, TrendingUp, Sparkles, Clock, Target, 
  BarChart2, BookOpen, Users, CheckCircle2, Lock, Scale, 
  Settings, Zap, RotateCw, Smile, Info, ChevronRight, Activity, ZapOff, Play, ShieldAlert
} from 'lucide-react';
import { KidProfile, KidScenario } from '../types/kids';
import { KIDS_SCENARIOS, BENCHMARKS } from '../data/kidsScenarios';

interface PerformanceDashboardProps {
  activeProfile: KidProfile | null;
  profiles: KidProfile[];
  onSelectProfile: (profile: KidProfile) => void;
  isDark: boolean;
  themeTokens: any;
}

export default function PerformanceDashboard({
  activeProfile,
  profiles,
  onSelectProfile,
  isDark,
  themeTokens,
}: PerformanceDashboardProps) {
  const [activeTab, setActiveTab] = useState<'cognitive_profile' | 'simulation_milestones' | 'cognitive_trends'>('cognitive_profile');
  const [hoveredDomain, setHoveredDomain] = useState<string | null>(null);
  const [selectedLogsCategory, setSelectedLogsCategory] = useState<string>('All');
  
  // Simulated addition of custom simulation trial points (Functional Calibrator)
  const [calibrationOffset, setCalibrationOffset] = useState<number>(0);
  const [activeCalibrateDomain, setActiveCalibrateDomain] = useState<string>('spatial');

  // Compute dynamic child analysis
  const profileAnalysis = useMemo(() => {
    if (!activeProfile) return null;

    const meters = {
      spatial: Math.min(100, activeProfile.iqMeters.spatial + (activeCalibrateDomain === 'spatial' ? calibrationOffset : 0)),
      mechanical: Math.min(100, activeProfile.iqMeters.mechanical + (activeCalibrateDomain === 'mechanical' ? calibrationOffset : 0)),
      sensory: Math.min(100, activeProfile.iqMeters.sensory + (activeCalibrateDomain === 'sensory' ? calibrationOffset : 0)),
      resourceful: Math.min(100, activeProfile.iqMeters.resourceful + (activeCalibrateDomain === 'resourceful' ? calibrationOffset : 0)),
      botanical: Math.min(100, activeProfile.iqMeters.botanical + (activeCalibrateDomain === 'botanical' ? calibrationOffset : 0)),
    };

    const averageIq = Math.round((meters.spatial + meters.mechanical + meters.sensory + meters.resourceful + meters.botanical) / 5);
    
    // Determine archetype based on highest value
    let highestVal = -1;
    let dominantDomain = 'spatial';
    Object.entries(meters).forEach(([key, val]) => {
      if (val > highestVal) {
        highestVal = val;
        dominantDomain = key;
      }
    });

    let archetype = "Equilibrium Generalist";
    let archetypeDesc = "Exhibits broad-spectrum natural and mechanical capability. Responsive and highly adaptive to environmental challenges.";
    let badge = '🏆';

    if (dominantDomain === 'spatial') {
      archetype = "Expeditionary Wayfinder";
      archetypeDesc = "Possesses incredible solar geometry tracking & spatial-topographical memory. Navigates comfortably without computer GPS frameworks.";
      badge = '🧭';
    } else if (dominantDomain === 'mechanical') {
      archetype = "Master Kinematic Artisan";
      archetypeDesc = "Exhibits exquisite lever mechanics, ratio logic and tactile problem solving. Understands gravity mechanics instantly.";
      badge = '⚙️';
    } else if (dominantDomain === 'sensory') {
      archetype = "Subtle Organic Acoustic";
      archetypeDesc = "Acoustic sensory specialist. Decodes biological frequencies, audio sequences and natural waveforms with quiet attention depth.";
      badge = '🐦';
    } else if (dominantDomain === 'resourceful') {
      archetype = "Equitable River Merchant";
      archetypeDesc = "Unlocks high-efficiency barter mechanics, double-pan micro balancing and proportional resource divisions with empathetic social sense.";
      badge = '⚖️';
    } else if (dominantDomain === 'botanical') {
      archetype = "Systemic Forest Linnaean";
      archetypeDesc = "Exquisite botanical taxonomic matching capability. Identifies leaf vein morphologies and bio-moisture levels with scientific grace.";
      badge = '🍃';
    }

    return {
      meters,
      averageIq,
      dominantDomain,
      archetype,
      archetypeDesc,
      badge
    };
  }, [activeProfile, calibrationOffset, activeCalibrateDomain]);

  // Compute completed ratios
  const completedCount = activeProfile?.completedScenarios.length || 0;
  const totalCount = KIDS_SCENARIOS.length;
  const completionPercentage = Math.round((completedCount / totalCount) * 100);

  // Trigger simulated calibration trigger
  const triggerSimulationBoost = (domain: string) => {
    setActiveCalibrateDomain(domain);
    setCalibrationOffset(prev => Math.min(30, prev + 10));
  };

  const handleResetCalibration = () => {
    setCalibrationOffset(0);
  };

  // Human IQ skills metrics list
  const domainsList = [
    { key: 'spatial', name: 'Spatial Solar Orientation', short: 'Spatial', desc: 'Solar shadow calculations, GPS-free mental navigation maps, and circadian star tracking.', color: '#1E4620', lightBg: '#EBF2EB' },
    { key: 'mechanical', name: 'Kinematic & Leverage Mechanics', short: 'Mechanical', desc: 'Gear ratio coordination, crankshaft leverage logic, and raw wood friction evaluation.', color: '#1E4620', lightBg: '#EBF2EB' },
    { key: 'sensory', name: 'Acoustic Frequency Memory', short: 'Sensory', desc: 'Sustained auditory sequence tracking, rhythm mirroring, and biological wind decibels.', color: '#437A47', lightBg: '#EEF4EF' },
    { key: 'resourceful', name: 'Proportional Barter Logic', short: 'Resourceful', desc: 'Dual-pan mass balancing, non-numerical barter transactions, and weight-to-volume logic.', color: '#2A5D2F', lightBg: '#F3F6F3' },
    { key: 'botanical', name: 'Tactile Botany & Taxonomy', short: 'Botanical', desc: 'Morphological species identification, leaf vein structure systems, and soil conditions analysis.', color: '#35733C', lightBg: '#EAF0EB' },
  ];

  return (
    <div className="w-full max-w-6xl mx-auto px-6 py-12 space-y-10 text-current transition-colors duration-300">
      
      {/* 1. Header & Active Profile Banner */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b border-current/10 pb-8">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[9px] font-bold tracking-widest text-[#2A5D2F] dark:text-emerald-400 uppercase bg-emerald-500/10 px-2.5 py-1 rounded-full">
              CLP HUMAN IQ PERFORMANCE CENTER
            </span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight font-serif-heading text-[#112415] dark:text-emerald-100">
            Cognitive Diagnostics
          </h1>
          <p className="max-w-xl text-xs sm:text-sm font-light opacity-80 leading-relaxed">
            Reviewing direct tactile intelligence progression. This panel visualizes active children performance markers, cognitive quotients, and diagnostic milestones computed in real-time.
          </p>
        </div>

        {/* Dynamic Explorer Selector */}
        <div className="flex items-center gap-3 bg-current/5 border border-current/10 p-3.5 rounded-2xl w-full sm:w-auto min-w-[280px]">
          <span className="text-3xl p-2 select-none bg-emerald-500/10 rounded-xl">
            {activeProfile?.avatar || '👶'}
          </span>
          <div className="flex-1 min-w-0">
            <p className="text-[10px] font-mono tracking-wider opacity-50 uppercase font-semibold">Active Scout Selection</p>
            {profiles.length > 0 ? (
              <select
                value={activeProfile?.name || ''}
                onChange={(e) => {
                  const target = profiles.find(p => p.name === e.target.value);
                  if (target) onSelectProfile(target);
                }}
                className="font-serif text-base font-bold bg-transparent text-emerald-900 dark:text-emerald-300 focus:outline-none cursor-pointer pr-4 uppercase"
              >
                {profiles.map(p => (
                  <option key={p.name} value={p.name} className="bg-white dark:bg-[#152217] text-current">
                    {p.name} (Age {p.age})
                  </option>
                ))}
              </select>
            ) : (
              <p className="font-mono text-xs opacity-50">No Kids Registered</p>
            )}
            <p className="text-[9px] font-mono opacity-80 mt-0.5 text-[#2A5D2F] dark:text-emerald-400 font-bold">
              {activeProfile ? `${activeProfile.score} GP (Growth Points)` : 'Register child in Cockpit'}
            </p>
          </div>
        </div>
      </div>

      {!activeProfile ? (
        <div className="p-16 border border-dashed border-current/20 rounded-3xl text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto text-3xl">🧩</div>
          <h3 className="font-serif text-xl font-bold font-serif-heading">No Active Profile Selection found</h3>
          <p className="text-xs font-light max-w-md mx-auto opacity-75">
            Please register and select a child profile inside the Simulation Cockpit to unlock live kinetic IQ calculations, visual radar charts and diagnostic indicators.
          </p>
          <button className="px-5 py-2 bg-[#1E4620] dark:bg-[#437A47] text-white text-xs font-mono font-bold uppercase rounded-full">
            Launch Simulation Cockpit
          </button>
        </div>
      ) : (
        <div className="space-y-10">

          {/* 2. Primary Tabs Navigation */}
          <div className="flex border-b border-current/10 gap-6 font-mono text-[11px] tracking-wider uppercase font-bold text-current">
            <button
              onClick={() => setActiveTab('cognitive_profile')}
              className={`pb-3 border-b-2 transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'cognitive_profile' 
                  ? 'border-[#2A5D2F] dark:border-emerald-400 text-emerald-800 dark:text-emerald-300 font-extrabold' 
                  : 'border-transparent opacity-60 hover:opacity-100'
              }`}
            >
              <Brain className="w-4 h-4" />
              <span>Cognitive Domain Profile</span>
            </button>
            <button
              onClick={() => setActiveTab('simulation_milestones')}
              className={`pb-3 border-b-2 transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'simulation_milestones' 
                  ? 'border-[#2A5D2F] dark:border-emerald-400 text-emerald-800 dark:text-emerald-300 font-extrabold' 
                  : 'border-transparent opacity-60 hover:opacity-100'
              }`}
            >
              <Award className="w-4 h-4" />
              <span>Diagnostic Milestones ({completedCount}/{totalCount})</span>
            </button>
            <button
              onClick={() => setActiveTab('cognitive_trends')}
              className={`pb-3 border-b-2 transition-all cursor-pointer flex items-center gap-2 ${
                activeTab === 'cognitive_trends' 
                  ? 'border-[#2A5D2F] dark:border-emerald-400 text-emerald-800 dark:text-emerald-300 font-extrabold' 
                  : 'border-transparent opacity-60 hover:opacity-100'
              }`}
            >
              <TrendingUp className="w-4 h-4" />
              <span>Development Progression Graph</span>
            </button>
          </div>

          {/* --- TAB A: COGNITIVE DOMAIN PROFILE --- */}
          {activeTab === 'cognitive_profile' && profileAnalysis && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              
              {/* Left Side: Archetype & Stats summary */}
              <div className="lg:col-span-4 flex flex-col justify-between border border-current/10 bg-current/5 rounded-3xl p-6 space-y-6">
                
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="text-3xl bg-emerald-500/10 p-2.5 rounded-2xl select-none" role="img" aria-label="Archae">
                      {profileAnalysis.badge}
                    </span>
                    <div>
                      <span className="font-mono text-[9px] uppercase tracking-wider text-[#2A5D2F] dark:text-emerald-400 font-bold block">Estimated Archetype</span>
                      <h3 className="font-serif text-xl font-bold font-serif-heading text-[#112415] dark:text-white truncate">
                        {profileAnalysis.archetype}
                      </h3>
                    </div>
                  </div>

                  <p className="text-xs font-light opacity-85 leading-relaxed">
                    {profileAnalysis.archetypeDesc}
                  </p>

                  <div className="border-t border-current/10 pt-4 space-y-3">
                    <div className="flex justify-between items-center text-xs">
                      <span className="opacity-75 font-mono">CLP COGNITIVE QUOTIENT:</span>
                      <strong className="text-lg font-bold font-mono-data text-emerald-800 dark:text-emerald-300">{profileAnalysis.averageIq} CQ</strong>
                    </div>
                    
                    {/* Tiny general progression slider */}
                    <div className="h-2 rounded-full bg-current/10 overflow-hidden">
                      <div 
                        style={{ width: `${profileAnalysis.averageIq}%` }}
                        className="h-full bg-gradient-to-r from-[#1E4620] to-[#437A47] dark:from-emerald-700 dark:to-emerald-400 transition-all duration-500" 
                      />
                    </div>
                    <div className="flex justify-between text-[9px] font-mono opacity-65 pt-0.5">
                      <span>TACTILE PASS</span>
                      <span>GENIUS BOUNDS</span>
                    </div>
                  </div>
                </div>

                {/* Calibration sandbox controller */}
                <div className="p-4 rounded-2xl bg-white/40 dark:bg-black/30 border border-current/10 space-y-3 text-current">
                  <div className="flex justify-between items-center pb-2 border-b border-current/5">
                    <span className="font-mono text-[9px] font-extrabold uppercase text-[#2A5D2F] dark:text-emerald-300 flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5" />
                      Pedagogical Calibrator Sandbox
                    </span>
                    {calibrationOffset > 0 && (
                      <button 
                        onClick={handleResetCalibration}
                        className="p-1 px-1.5 rounded bg-current/5 hover:bg-current/10 text-[8px] font-mono uppercase font-bold flex items-center gap-1 cursor-pointer"
                        title="Reset simulated boost parameters"
                      >
                        <RotateCw className="w-2.5 h-2.5" />
                        Reset
                      </button>
                    )}
                  </div>
                  <p className="text-[10px] font-light leading-relaxed opacity-80">
                    Add simulated training credits to any specific cognitive domain to evaluate progression vectors and preview future archetype mutations instantly:
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {domainsList.map(item => (
                      <button
                        key={item.key}
                        onClick={() => triggerSimulationBoost(item.key)}
                        className={`px-2 py-1 rounded text-[9px] font-mono cursor-pointer border uppercase transition-all ${
                          activeCalibrateDomain === item.key && calibrationOffset > 0
                            ? 'bg-[#1E4620] dark:bg-emerald-700 text-white border-transparent font-bold'
                            : 'border-current/15 hover:bg-current/5'
                        }`}
                      >
                        +10% {item.short}
                      </button>
                    ))}
                  </div>
                  {calibrationOffset > 0 && (
                    <p className="text-[9.5px] font-mono text-emerald-800 dark:text-emerald-300 font-semibold animate-pulse leading-none pt-1">
                      ⚠️ Applied: +{calibrationOffset}% simulated boost on {activeCalibrateDomain.toUpperCase()} domain.
                    </p>
                  )}
                </div>

              </div>

              {/* Right Side: Visual Domains list and Interactive Custom SVG Radar Grid */}
              <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch border border-current/10 bg-current/5 rounded-3xl p-6">
                
                {/* Visual Custom Interactive SVG Radar Chart Map (md:span 5) */}
                <div className="md:col-span-5 flex flex-col items-center justify-center p-4 bg-white dark:bg-[#152217] rounded-2xl border border-current/10 relative overflow-hidden select-none min-h-[300px]">
                  
                  <span className="absolute top-2 left-2 font-mono text-[8px] uppercase tracking-wider opacity-60">CLP Polar Skill Graph</span>
                  
                  {/* Custom Radar SVG Map */}
                  <svg viewBox="0 0 220 220" className="w-[190px] h-[190px] transform rotate-[-18deg] text-current">
                    {/* Core geometric radial background grids (20%, 40%, 60%, 80%, 100%) */}
                    {[0.2, 0.4, 0.6, 0.8, 1.0].map((scale, sIdx) => {
                      const points = domainsList.map((_, i) => {
                        const angle = (i * 2 * Math.PI) / 5;
                        const r = 90 * scale;
                        const x = 110 + r * Math.cos(angle);
                        const y = 110 + r * Math.sin(angle);
                        return `${x},${y}`;
                      }).join(' ');

                      return (
                        <polygon
                          key={sIdx}
                          points={points}
                          fill="none"
                          stroke={isDark ? 'rgba(78, 129, 86, 0.15)' : 'rgba(17, 36, 21, 0.08)'}
                          strokeWidth="1"
                          strokeDasharray={sIdx === 4 ? 'none' : '2, 2'}
                        />
                      );
                    })}

                    {/* Radial axis lines */}
                    {domainsList.map((_, i) => {
                      const angle = (i * 2 * Math.PI) / 5;
                      const x2 = 110 + 90 * Math.cos(angle);
                      const y2 = 110 + 90 * Math.sin(angle);
                      return (
                        <line
                          key={i}
                          x1="110"
                          y1="110"
                          x2={x2}
                          y2={y2}
                          stroke={isDark ? 'rgba(78, 129, 86, 0.2)' : 'rgba(17, 36, 21, 0.1)'}
                          strokeWidth="1"
                        />
                      );
                    })}

                    {/* Active Kid's Skill Polygon Area */}
                    {(() => {
                      const kidPoints = domainsList.map((domain, i) => {
                        const score = profileAnalysis.meters[domain.key as keyof typeof profileAnalysis.meters] || 20;
                        const scale = score / 100;
                        const angle = (i * 2 * Math.PI) / 5;
                        const r = 90 * scale;
                        const x = 110 + r * Math.cos(angle);
                        const y = 110 + r * Math.sin(angle);
                        return `${x},${y}`;
                      }).join(' ');

                      return (
                        <>
                          <polygon
                            points={kidPoints}
                            fill={isDark ? 'rgba(52, 211, 153, 0.18)' : 'rgba(30, 70, 32, 0.15)'}
                            stroke={isDark ? '#34d399' : '#1E4620'}
                            strokeWidth="2.5"
                            className="transition-all duration-700 ease-in-out"
                          />
                          
                          {/* Circle dot indicators */}
                          {domainsList.map((domain, i) => {
                            const score = profileAnalysis.meters[domain.key as keyof typeof profileAnalysis.meters] || 20;
                            const scale = score / 100;
                            const angle = (i * 2 * Math.PI) / 5;
                            const r = 90 * scale;
                            const x = 110 + r * Math.cos(angle);
                            const y = 110 + r * Math.sin(angle);
                            const isHovered = hoveredDomain === domain.key;
                            return (
                              <circle
                                key={domain.key}
                                cx={x}
                                cy={y}
                                r={isHovered ? 6 : 4}
                                fill={isHovered ? '#34d399' : '#1E4620'}
                                stroke="#FFFFFF"
                                strokeWidth="1.5"
                                onMouseEnter={() => setHoveredDomain(domain.key)}
                                onMouseLeave={() => setHoveredDomain(null)}
                                className="cursor-pointer transition-all duration-300"
                              />
                            );
                          })}
                        </>
                      );
                    })()}
                  </svg>

                  {/* Tiny instructions */}
                  <span className="text-[9px] text-gray-400 font-mono text-center">
                    Hover points to identify corresponding developmental sectors.
                  </span>
                </div>

                {/* Interactive bar metrics (md:span 7) */}
                <div className="md:col-span-7 flex flex-col justify-between space-y-4">
                  <div className="space-y-1.5">
                    <h4 className="font-serif text-lg font-bold font-serif-heading">Tactile Calibration Metrics</h4>
                    <p className="text-[11px] font-light opacity-80 leading-relaxed">
                      We trace organic spatial navigation indices, real mechanics frictional gravity limits, sensory waveforms, and double-pan bartering scales balance proportions.
                    </p>
                  </div>

                  {/* Vertical domains progress cards list */}
                  <div className="space-y-2">
                    {domainsList.map(domain => {
                      const score = profileAnalysis.meters[domain.key as keyof typeof profileAnalysis.meters];
                      const isHovered = hoveredDomain === domain.key;
                      return (
                        <div
                          key={domain.key}
                          onMouseEnter={() => setHoveredDomain(domain.key)}
                          onMouseLeave={() => setHoveredDomain(null)}
                          className={`p-3 rounded-xl border transition-all text-current ${
                            isHovered 
                              ? 'border-[#2A5D2F] bg-emerald-500/10' 
                              : 'border-current/10 bg-white/45 dark:bg-black/15'
                          }`}
                        >
                          <div className="flex justify-between items-center text-xs pb-1">
                            <div className="flex items-center gap-1.5 font-bold">
                              <span className="text-[10px] opacity-60 font-mono">
                                {domain.key === 'spatial' && '🧭'}
                                {domain.key === 'mechanical' && '⚙️'}
                                {domain.key === 'sensory' && '🐦'}
                                {domain.key === 'resourceful' && '⚖️'}
                                {domain.key === 'botanical' && '🍃'}
                              </span>
                              <span className="font-mono text-[11px]">{domain.name}</span>
                            </div>
                            <span className="font-mono-data text-xs font-extrabold text-emerald-800 dark:text-emerald-300 block">{score}%</span>
                          </div>
                          
                          <div className="h-2 rounded-full bg-current/10 overflow-hidden relative">
                            <motion.div
                              initial={{ width: 0 }}
                              animate={{ width: `${score}%` }}
                              transition={{ duration: 0.5 }}
                              className="h-full bg-emerald-700 dark:bg-emerald-400 rounded-full"
                            />
                          </div>

                          <p className="text-[9.5px] font-mono opacity-80 pt-1 leading-snug">
                            {domain.desc}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* --- TAB B: DIAGNOSTIC MILESTONES --- */}
          {activeTab === 'simulation_milestones' && (
            <div className="space-y-8">
              
              {/* Overall status bars */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                <div className="p-5 rounded-2xl bg-current/5 border border-current/10 text-center space-y-1">
                  <span className="text-2xl" role="img" aria-label="Completion">🎯</span>
                  <p className="text-[10px] font-mono opacity-60 uppercase">Completion Rate</p>
                  <p className="font-serif text-3xl font-extrabold text-[#2A5D2F] dark:text-emerald-300 font-serif-heading">
                    {completionPercentage}%
                  </p>
                  <p className="text-[9px] font-mono text-gray-500">{completedCount} of {totalCount} completed</p>
                </div>

                <div className="p-5 rounded-2xl bg-current/5 border border-current/10 text-center space-y-1">
                  <span className="text-2xl" role="img" aria-label="Average XP">🍀</span>
                  <p className="text-[10px] font-mono opacity-60 uppercase">Evolution Level</p>
                  <p className="font-serif text-3xl font-extrabold text-[#2A5D2F] dark:text-emerald-300 font-serif-heading">
                    {completedCount >= 5 ? 'Elite Scout' : completedCount >= 1 ? 'Active Wayfinder' : 'Novice Recruit'}
                  </p>
                  <p className="text-[9px] font-mono text-gray-500">Based on tactical diagnostic markers</p>
                </div>

                <div className="p-5 rounded-2xl bg-current/5 border border-current/10 text-center space-y-1">
                  <span className="text-2xl" role="img" aria-label="Completed Scenarios">🦾</span>
                  <p className="text-[10px] font-mono opacity-60 uppercase">Points Accumulated</p>
                  <p className="font-serif text-3xl font-extrabold text-amber-800 dark:text-amber-300 font-serif-heading animate-pulse">
                    {activeProfile.score} GP
                  </p>
                  <p className="text-[9px] font-mono text-gray-500">Unlocks biological badges</p>
                </div>

              </div>

              {/* Filtering bar */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-2 border-b border-current/15">
                <div className="space-y-1">
                  <h4 className="font-serif text-lg font-bold font-serif-heading">Simulation Task Indices</h4>
                  <p className="text-xs font-light opacity-80">
                    Explore all 15+ subtests and check their completed score.
                  </p>
                </div>

                {/* Log Category Filters */}
                <div className="flex flex-wrap gap-2 text-[10px] font-mono">
                  {['All', 'Bio Ecosystem', 'Basic Science', 'Daily Applied Math & Economics', 'Human Family Event and Relations'].map(cat => (
                    <button
                      key={cat}
                      onClick={() => setSelectedLogsCategory(cat)}
                      className={`px-3 py-1 rounded-full border transition-all cursor-pointer uppercase ${
                        selectedLogsCategory === cat
                          ? 'bg-[#1E4620] dark:bg-emerald-700 text-white border-transparent text-xs font-bold'
                          : 'border-current/10 hover:bg-current/10 text-current'
                      }`}
                    >
                      {cat.replace('Human Family Event and Relations', 'Family').replace('Daily Applied Math & Economics', 'Math')}
                    </button>
                  ))}
                </div>
              </div>

              {/* Grid checklist of scenarios */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {KIDS_SCENARIOS
                  .filter(s => selectedLogsCategory === 'All' || s.category === selectedLogsCategory)
                  .map(scenario => {
                    const isCompleted = activeProfile.completedScenarios.includes(scenario.id);
                    return (
                      <div
                        key={scenario.id}
                        className={`p-5 rounded-2xl border flex items-start gap-4 transition-all text-current ${
                          isCompleted
                            ? 'bg-emerald-400/[0.04] dark:bg-emerald-500/[0.04] border-[#1E4620] dark:border-emerald-500/30'
                            : 'bg-white/40 dark:bg-black/10 border-current/10'
                        }`}
                      >
                        {/* Status Checkbox bubble */}
                        <div className="flex-shrink-0 mt-0.5">
                          {isCompleted ? (
                            <div className="w-6 h-6 rounded-full bg-[#1E4620] dark:bg-emerald-800 text-white flex items-center justify-center font-bold text-xs shadow-inner">
                              ✓
                            </div>
                          ) : (
                            <div className="w-6 h-6 rounded-full border-2 border-dashed border-current/30 flex items-center justify-center text-[10px]" title="Simulation Pending">
                              🔒
                            </div>
                          )}
                        </div>

                        {/* Scenario Details */}
                        <div className="space-y-2 flex-1">
                          <div className="flex items-center gap-2 justify-between">
                            <span className="font-mono text-[8px] uppercase tracking-wider text-gray-500 block">
                              {scenario.category}
                            </span>
                            <span className={`font-mono text-[8.5px] font-bold px-1.5 py-0.5 rounded leading-none ${
                              scenario.discipline === 'health' 
                                ? 'bg-red-500/10 text-red-700' 
                                : scenario.discipline === 'skills' 
                                ? 'bg-blue-500/10 text-blue-700' 
                                : 'bg-emerald-500/10 text-emerald-800 dark:text-emerald-400'
                            }`}>
                              {scenario.discipline.toUpperCase()}
                            </span>
                          </div>

                          <h5 className="font-serif text-base font-bold font-serif-heading text-current leading-snug">
                            {scenario.title}
                          </h5>
                          
                          <p className="text-xs font-light opacity-80 leading-relaxed text-current line-clamp-2">
                            {scenario.description}
                          </p>

                          {/* Dynamic diagnostic insights for parent/educator */}
                          {isCompleted ? (
                            <div className="pt-2 border-t border-current/5 mt-2 text-[10px] font-mono leading-relaxed space-y-1 block text-emerald-800 dark:text-emerald-300">
                              <p className="font-bold flex items-center gap-1">
                                <CheckCircle2 className="w-3 h-3 flex-shrink-0" />
                                <span>IQ Milestones Calibrated Successfully!</span>
                              </p>
                              <p className="opacity-80 italic font-mono-data bg-emerald-500/5 p-1.5 rounded">
                                "Sought: {scenario.cognitiveFocus}. Demonstrates active, organic response loops opposite of high-entropy screens."
                              </p>
                            </div>
                          ) : (
                            <div className="pt-1.5 text-[9.5px] font-mono opacity-60 text-current flex items-center gap-1">
                              <Lock className="w-3 h-3 flex-shrink-0 text-current" />
                              <span>Sought: {scenario.cognitiveFocus}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
              </div>

            </div>
          )}

          {/* --- TAB C: COGNITIVE TRENDS GRAPH --- */}
          {activeTab === 'cognitive_trends' && (
            <div className="space-y-8">
              
              {/* Cognitive explanation */}
              <div className="p-6 border border-current/10 bg-current/5 rounded-3xl grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-8 space-y-3">
                  <div className="flex items-center gap-2 text-amber-800 dark:text-amber-400">
                    <Activity className="w-5 h-5" />
                    <h4 className="font-serif text-xl font-bold font-serif-heading">Tactile Calibration Regression Model</h4>
                  </div>
                  <p className="text-xs sm:text-sm font-light opacity-85 leading-relaxed">
                    This progression line represents the continuous learning calibration of {activeProfile.name}'s organic indices. Unlike artificial intelligence models which compute in single iterations, human child cognition scales asynchronously through active environmental friction, sleep cycles, and physical tactile tasks.
                  </p>
                </div>
                <div className="md:col-span-4 p-4 rounded-2xl bg-white dark:bg-[#1E201E] border border-current/5 flex flex-col justify-between text-center font-mono text-xs">
                  <span>ACTIVE COGNITIVE ENTROPY</span>
                  <span className="text-3xl font-bold font-mono-data text-emerald-800 dark:text-[#34d399] animate-pulse">
                    {activeProfile.score > 100 ? 'Low (-15%)' : 'Medium (Stable)'}
                  </span>
                  <span className="text-[9px] opacity-60 pt-1">Anti-screen friction state is stable</span>
                </div>
              </div>

              {/* Responsive Custom SVG Line progression chart */}
              <div className="p-6 bg-white dark:bg-[#152217] rounded-3xl border border-current/10 space-y-6">
                
                <div className="flex justify-between items-center pb-2 border-b border-current/5">
                  <div className="space-y-1">
                    <h5 className="font-mono text-xs font-bold uppercase text-emerald-800 dark:text-emerald-300">CLP Cognitive Progression Curve</h5>
                    <p className="text-[10px] text-gray-500 font-mono">Daily calibrated intelligence quotients measured by spatial/kinetic tasks</p>
                  </div>
                  <span className="font-mono text-[9px] text-gray-400">June 2026 Sandbox Matrix</span>
                </div>

                {/* Core SVG Chart */}
                <div className="w-full overflow-x-auto">
                  <svg viewBox="0 0 600 200" className="w-full min-w-[500px] h-[200px] text-current">
                    
                    {/* Horizontal background grid lines */}
                    {[50, 100, 150].map((y, idx) => (
                      <line
                        key={idx}
                        x1="40"
                        y1={y}
                        x2="560"
                        y2={y}
                        stroke={isDark ? 'rgba(78, 129, 86, 0.1)' : 'rgba(17, 36, 21, 0.05)'}
                        strokeWidth="1"
                        strokeDasharray="4, 4"
                      />
                    ))}

                    {/* Left Y Axis indexes */}
                    <text x="30" y="55" fontSize="9" fontFamily="monospace" textAnchor="end" fill="currentColor" opacity="0.6">150 CQ</text>
                    <text x="30" y="105" fontSize="9" fontFamily="monospace" textAnchor="end" fill="currentColor" opacity="0.6">100 CQ</text>
                    <text x="30" y="155" fontSize="9" fontFamily="monospace" textAnchor="end" fill="currentColor" opacity="0.6">50 CQ</text>

                    {/* June Days labels X axis */}
                    {['June 15', 'June 16', 'June 17', 'June 18', 'June 19', 'June 20 (Today)'].map((day, idx) => {
                      const x = 50 + idx * 100;
                      return (
                        <text
                          key={idx}
                          x={x}
                          y="185"
                          fontSize="9"
                          fontFamily="monospace"
                          textAnchor="middle"
                          fill="currentColor"
                          opacity="0.6"
                        >
                          {day}
                        </text>
                      );
                    })}

                    {/* Plotting points line curve */}
                    {(() => {
                      // Construct custom path coordinates based on candidate score
                      const points = [
                        { x: 50, y: 150 }, // Day 1
                        { x: 150, y: 135 }, // Day 2
                        { x: 250, y: 120 }, // Day 3
                        { x: 350, y: 110 }, // Day 4
                        { x: 450, y: Math.max(40, 150 - (activeProfile.score * 0.7)) }, // Day 5
                        { x: 550, y: Math.max(30, 160 - (activeProfile.score * 0.95)) }, // Today (dynamic from actual profile score!)
                      ];

                      const pathD = `M ${points.map(p => `${p.x},${p.y}`).join(' L ')}`;

                      return (
                        <>
                          {/* Smooth Glowing Area under line path */}
                          <path
                            d={`${pathD} L 550,170 L 50,170 Z`}
                            fill={isDark ? 'rgba(52, 211, 153, 0.04)' : 'rgba(30, 70, 32, 0.03)'}
                          />

                          {/* Beautiful line stroke */}
                          <path
                            d={pathD}
                            fill="none"
                            stroke={isDark ? '#34d399' : '#1E4620'}
                            strokeWidth="3.2"
                            strokeLinecap="round"
                            className="transition-all duration-700 ease"
                          />

                          {/* Circle dot points on milestones */}
                          {points.map((p, pIdx) => (
                            <g key={pIdx}>
                              <circle
                                cx={p.x}
                                cy={p.y}
                                r={pIdx === 5 ? 7 : 5}
                                fill={pIdx === 5 ? '#34d399' : '#1E4620'}
                                stroke="#FFFFFF"
                                strokeWidth="2"
                                className="cursor-pointer transition-all hover:scale-125"
                              />
                              {/* Display score numbers on top of latest */}
                              <text
                                x={p.x}
                                y={p.y - 10}
                                fontSize="9"
                                fontFamily="monospace"
                                textAnchor="middle"
                                fill="currentColor"
                                className="font-bold"
                              >
                                {Math.round(200 - p.y)} CQ
                              </text>
                            </g>
                          ))}
                        </>
                      );
                    })()}

                  </svg>
                </div>

                {/* Diagnostic feedback text suggestions */}
                <div className="p-4 rounded-xl border border-current/10 bg-current/5 space-y-2">
                  <p className="font-mono text-[10px] font-bold text-[#2A5D2F] dark:text-emerald-300 uppercase flex items-center gap-1">
                    <Info className="w-3.5 h-3.5" />
                    Educator & Pedagogical Synthesis Advice
                  </p>
                  <p className="text-[11px] font-light opacity-90 leading-relaxed text-current">
                    The cognitive curve exhibits **remarkable upward traction**. Notice how the spatial solar shadow test completed earlier triggered a direct synchronization boost across multiple brain sectors. We highly advise parents to schedule at least **30 minutes of outside manual wood crafting, sundial drawing or physical mass balance sessions** daily to cement this resilient neurological trajectory and combat algorithmic screen dependency.
                  </p>
                </div>

              </div>

            </div>
          )}

        </div>
      )}

    </div>
  );
}
