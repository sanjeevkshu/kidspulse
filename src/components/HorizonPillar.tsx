import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, ArrowLeft, Download, RefreshCw, BarChart2, CornerDownRight, CheckCircle, Shield } from 'lucide-react';
import { DiagnosticState, SLIDERS, SliderQuestion } from '../types';
import ClpLogo from './ClpLogo';

interface HorizonPillarProps {
  isDark: boolean;
}

export default function HorizonPillar({ isDark }: HorizonPillarProps) {
  const [candidateName, setCandidateName] = useState('');
  const [started, setStarted] = useState(false);
  
  // Initialize slider states on a scale of 1 to 100 with default 50
  const [sliderVals, setSliderVals] = useState<{ [key: string]: number }>(() => {
    const initial: { [key: string]: number } = {};
    SLIDERS.forEach(s => {
      initial[s.id] = 50;
    });
    return initial;
  });

  const [currentStep, setCurrentStep] = useState(0); // 0: Name, 1: Rhythm, 2: Social, 3: Creative, 4: Compiled Poster
  const svgRef = useRef<SVGSVGElement>(null);

  const handleSliderChange = (id: string, val: number) => {
    setSliderVals(prev => ({ ...prev, [id]: val }));
  };

  // Helper calculations for visual layout
  const getAverage = (keys: string[]) => {
    const sum = keys.reduce((acc, key) => acc + sliderVals[key], 0);
    return Math.round(sum / keys.length);
  };

  // Scores from 0 to 100 representing DIGITAL bias
  const rhythmScore = getAverage(['q1_wakeup', 'q2_commute', 'q3_winddown']);
  const socialScore = getAverage(['q4_catchup', 'q5_memory', 'q6_celebration']);
  const creativeScore = getAverage(['q7_brainstorm', 'q8_focus', 'q9_masterpiece']);

  const overallDigital = Math.round((rhythmScore + socialScore + creativeScore) / 3);
  const overallAnalog = 100 - overallDigital;

  // Intermediary gradient rendering colors based on rhythm score
  // Transition between warm analog `#8B3A33` (Terracotta) / `#EAE3D2` (Sandstone)
  // and digital `#1D2E4D` (Deep Ocean) / `#4A6FA5` (Steel)
  const interpolateHexColor = (color1: string, color2: string, factor: number) => {
    const c1 = color1.startsWith('#') ? color1.slice(1) : color1;
    const c2 = color2.startsWith('#') ? color2.slice(1) : color2;

    const r1 = parseInt(c1.substring(0, 2), 16);
    const g1 = parseInt(c1.substring(2, 4), 16);
    const b1 = parseInt(c1.substring(4, 6), 16);

    const r2 = parseInt(c2.substring(0, 2), 16);
    const g2 = parseInt(c2.substring(2, 4), 16);
    const b2 = parseInt(c2.substring(4, 6), 16);

    const r = Math.round(r1 + factor * (r2 - r1));
    const g = Math.round(g1 + factor * (g2 - g1));
    const b = Math.round(b1 + factor * (b2 - b1));

    return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
  };

  // Dynamic calculated gradient endpoints
  const ratio = rhythmScore / 100;
  const startGradColor = interpolateHexColor('#8B3A33', '#1D2E4D', ratio); // terracotta to ocean
  const endGradColor = interpolateHexColor('#EAE3D2', '#4A6FA5', ratio); // sandstone to steel

  // Diagnostic character profiling text builder
  const getProfileName = () => {
    if (overallAnalog >= 70) return 'Grounded Biological Artisan';
    if (overallAnalog >= 50 && overallDigital < 50) return 'Conscious Symbiotic Harmonist';
    if (overallDigital >= 70) return 'Accelerated Digital Architect';
    return 'Dynamic Progression Pilot';
  };

  const getProfileDescription = () => {
    if (overallAnalog >= 70) {
      return "You harbor a deep, sacred relationship with the physical material world. You prioritize direct biological presence, slow cognitive intervals, tactile papers, raw environment quiet, and direct face-to-face interaction. You act as an anchor, countering the metabolic rift with organic sanity.";
    }
    if (overallAnalog >= 50) {
      return "You live in active, deliberate equilibrium. You fluidly toggle between digital velocity for production speed and offline retreats to preserve biological patterns. You embrace technology deliberately, maintaining strong roots in hardware carpentry and silent contemplation.";
    }
    if (overallDigital >= 70) {
      return "Your cognitive cycles are synchronized with rapid silicon velocity. You thrive in digital cloud whiteboards, instant broadcasts, micro-chats, and high-frequency algorithms. Your ongoing evolution focuses on high-speed efficiency, pushing the technological threshold of humanity.";
    }
    return "You navigate the progressive current. You actively balance high-speed creative networks with natural circadian clocks. You leverage the supreme execution power of AI, while utilizing manual craftsmanship, charcoal drawings, and physical logs to ground your thinking.";
  };

  const downloadSvg = () => {
    if (!svgRef.current) return;
    const svgData = new XMLSerializer().serializeToString(svgRef.current);
    const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const svgUrl = URL.createObjectURL(svgBlob);
    const downloadLink = document.createElement('a');
    downloadLink.href = svgUrl;
    downloadLink.download = `CLP_Evolution_Poster_${candidateName.replace(/\s+/g, '_') || 'Participant'}.svg`;
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
  };

  const handleStepNext = () => {
    if (currentStep === 0 && !candidateName.trim()) {
      alert("Please enter a name to register your diagnostic profile.");
      return;
    }
    setCurrentStep(prev => prev + 1);
  };

  const handleStepPrev = () => {
    setCurrentStep(prev => prev - 1);
  };

  const handleReset = () => {
    setCandidateName('');
    setCurrentStep(0);
    setStarted(false);
    const resetVals: { [key: string]: number } = {};
    SLIDERS.forEach(s => {
      resetVals[s.id] = 50;
    });
    setSliderVals(resetVals);
  };

  // Get active step's sliders
  const getStepSliders = (): SliderQuestion[] => {
    if (currentStep === 1) return SLIDERS.filter(s => s.theme === 'rhythm');
    if (currentStep === 2) return SLIDERS.filter(s => s.theme === 'social');
    if (currentStep === 3) return SLIDERS.filter(s => s.theme === 'creative');
    return [];
  };

  const getStepTitle = () => {
    if (currentStep === 1) return 'Act I: Define Your Canvas';
    if (currentStep === 2) return 'Act II: Introduce Your Texture';
    if (currentStep === 3) return 'Act III: Structuring Your Mind';
    return '';
  };

  const getStepSubtitle = () => {
    if (currentStep === 1) return 'RATIONING THE DAILY RHYTHM CADENCE';
    if (currentStep === 2) return 'ESTABLISHING SOCIAL INTERACTION CHORDS';
    if (currentStep === 3) return 'MAPPING THE OUTPUT AND CREATIVE FOCUS LAYER';
    return '';
  };

  // Diagnostic numeric stats mapping
  const bioEquilibrium = (overallAnalog / 40).toFixed(2);
  const cogFrequency = Math.round(overallDigital * 1.8 + 12);

  return (
    <div className="w-full max-w-5xl mx-auto px-6 py-12">
      
      {/* Pillar Introduction Banner (Only shown if diagnostic hasn't reached compilation) */}
      {currentStep < 4 && (
        <div className="space-y-4 text-center max-w-2xl mx-auto mb-10">
          <span className="font-mono text-xs uppercase px-3 py-1 bg-skills-start/10 text-skills-end font-semibold rounded-full">
            Active Research Experiment
          </span>
          <h1 className="font-serif text-3xl md:text-5xl tracking-tight font-serif-heading">
            The Generative Balance Canvas
          </h1>
          <p className="font-light opacity-80 text-xs md:text-sm">
            Watch your biological rhythms and mechanical choices physically paint an IP-ready vector legacy poster. A digital artifact generated by your direct continuous inputs.
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        
        {/* LEFT COLUMN: Flow Instructions & Slider Controllers (Spans 6) */}
        {currentStep < 4 ? (
          <div className="lg:col-span-6 flex flex-col justify-between border border-current/10 bg-current/5 rounded-3xl p-6 md:p-8 space-y-8 shadow-md">
            
            {/* ACT 0: Registration */}
            {currentStep === 0 ? (
              <div className="space-y-6">
                <div className="space-y-2">
                  <span className="font-mono text-[10px] tracking-widest text-[#437A47] font-bold block uppercase bg-[#1E4620]/10 px-2 py-0.5 rounded w-max">
                    Step 1 OF 4: PROFILE INITIATION
                  </span>
                  <h3 className="font-serif text-2xl font-serif-heading">Profile Registry</h3>
                  <p className="text-xs opacity-75 leading-relaxed font-light">
                    Every evolutionary artifact must contain cryptographic identification. Please register your name or initials to anchor the signature in the final vector poster.
                  </p>
                </div>

                <div className="space-y-2 pt-2">
                  <label className="text-[11px] font-mono uppercase tracking-wider block opacity-70">
                    Candidate Full Name:
                  </label>
                  <input
                    type="text"
                    value={candidateName}
                    onChange={(e) => setCandidateName(e.target.value)}
                    placeholder="e.g. SANJEEV KUMAR"
                    maxLength={32}
                    className="w-full px-5 py-3.5 rounded-xl border border-current/20 bg-current/5 focus:outline-none focus:border-[#4A6FA5] transition-all font-mono text-xs text-current tracking-widest placeholder:opacity-40 uppercase"
                  />
                </div>

                <div className="p-4 rounded-xl border border-current/10 bg-current/5 text-[11px] font-light leading-relaxed flex items-start gap-3">
                  <Shield className="w-4 h-4 text-skills-end shrink-0" />
                  <span>
                    <strong>Technical Universality Rule (IP Safe)</strong>: Your name is written natively to standard inline elements. It is never transmitted to cloud databases, remaining client-side.
                  </span>
                </div>
              </div>
            ) : (
              // ACTS 1, 2, 3: Sliders
              <div className="space-y-6">
                <div className="space-y-1.5">
                  <span className="font-mono text-[9px] tracking-widest text-[#437A47] font-bold block uppercase bg-[#1E4620]/10 px-2 py-0.5 rounded w-max">
                    {getStepSubtitle()}
                  </span>
                  <h3 className="font-serif text-2xl font-serif-heading">{getStepTitle()}</h3>
                  <p className="text-xs opacity-75">
                    Drag each slider to evaluate your personal leanings. Left represents slow analog craftsmanship, right is instant digital acceleration.
                  </p>
                </div>

                <div className="space-y-6 pt-4">
                  {getStepSliders().map((s) => (
                    <div key={s.id} className="p-4 rounded-2xl bg-current/5 border border-current/10 space-y-3 shadow-mono-sm">
                      <div className="flex justify-between items-center">
                        <span className="font-mono text-[11px] font-bold tracking-wider">{s.label}</span>
                        <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-skills-end/10 text-skills-end font-bold">
                          {sliderVals[s.id] <= 33 ? 'Analog' : sliderVals[s.id] >= 67 ? 'Digital' : 'Equilibrium'}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-3 text-[10px] leading-tight opacity-80 min-h-[36px]">
                        <span className="border-r border-current/10 pr-2">
                          <strong className="text-amber-800 dark:text-amber-400">Biological:</strong> {s.leftText}
                        </span>
                        <span className="pl-1">
                          <strong className="text-sky-800 dark:text-sky-400">Electronic:</strong> {s.rightText}
                        </span>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="text-[10px] font-mono opacity-60">ANALOG</span>
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={sliderVals[s.id]}
                          onChange={(e) => handleSliderChange(s.id, parseInt(e.target.value))}
                          className="flex-1 h-1 bg-current/10 rounded appearance-none cursor-pointer accent-skills-end"
                        />
                        <span className="text-[10px] font-mono opacity-60">DIGITAL</span>
                      </div>
                      
                      <div className="text-[9px] font-mono leading-none flex gap-2 justify-between opacity-50 font-light">
                        <span>{sliderVals[s.id]}% Digital Shift</span>
                        <span>{100 - sliderVals[s.id]}% Analog Density</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Stepper Navigation */}
            <div className="flex items-center justify-between pt-6 border-t border-current/10">
              {currentStep > 0 ? (
                <button
                  onClick={handleStepPrev}
                  className="px-4 py-2 text-xs font-mono font-semibold hover:bg-current/5 border border-current/10 rounded-full flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  PREVIOUS
                </button>
              ) : (
                <div />
              )}

              <button
                onClick={handleStepNext}
                className="px-5 py-2.5 bg-skills-end hover:bg-skills-start text-white text-xs font-mono font-semibold rounded-full flex items-center gap-1.5 shadow cursor-pointer transition-all duration-300"
              >
                {currentStep === 3 ? 'GENERATE MASTERPIECE' : 'NEXT LAYER'}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>
        ) : (
          // COMPREHENSIVE SCORE INTERPRETATION POSTER RESULT (Spans 6 LEFT)
          <div className="lg:col-span-6 flex flex-col justify-between border border-current/10 bg-current/5 rounded-3xl p-6 md:p-8 space-y-6 shadow-xl">
            <div className="space-y-4">
              <span className="font-mono text-[9px] tracking-widest text-[#4A6FA5] font-bold block uppercase bg-[#1D2E4D]/10 px-2 py-0.5 rounded w-max animate-bounce">
                DIAGNOSTIC ARCHIVE REPORT SECURED
              </span>
              
              <h2 className="font-serif text-3xl md:text-4xl tracking-tight leading-none font-serif-heading">
                {candidateName.toUpperCase()}'S Horizon
              </h2>
              
              <p className="font-mono text-xs text-skills-end font-semibold flex items-center gap-1">
                <CornerDownRight className="w-3.5 h-3.5 text-current" />
                PROFILE: {getProfileName()}
              </p>

              {/* Graphical score meters */}
              <div className="grid grid-cols-2 gap-4 py-4 border-y border-current/10 text-xs font-mono">
                <div className="space-y-2">
                  <span className="opacity-60 block">BIOLOGICAL CADENCE:</span>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-lg text-amber-800 dark:text-amber-400">{overallAnalog}%</span>
                    <div className="flex-1 h-2 rounded bg-current/10 overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-[#8B3A33] to-[#437A47]" style={{ width: `${overallAnalog}%` }} />
                    </div>
                  </div>
                  <span className="text-[10px] opacity-50 block leading-tight">Tactile Material Affinity</span>
                </div>

                <div className="space-y-2">
                  <span className="opacity-60 block">SILICONcadence SPEED:</span>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-lg text-sky-800 dark:text-sky-400">{overallDigital}%</span>
                    <div className="flex-1 h-2 rounded bg-current/10 overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-[#1D2E4D] to-[#4A6FA5]" style={{ width: `${overallDigital}%` }} />
                    </div>
                  </div>
                  <span className="text-[10px] opacity-50 block leading-tight">Artificial Frequency Flow</span>
                </div>
              </div>

              {/* Dynamic Analysis text block */}
              <div className="space-y-3 font-sans opacity-95 text-sm leading-relaxed">
                <p className="font-semibold text-xs font-mono uppercase tracking-wider opacity-65">METABOLIC PROFILE INTERPRETATION:</p>
                <p className="font-light italic">
                  {getProfileDescription()}
                </p>
                <p className="text-xs opacity-75">
                  Your primary rhythms generate a calculated <strong>{bioEquilibrium}x</strong> biological equilibrium factor, running at <strong>{cogFrequency}Hz</strong> internal cognitive rate constraints.
                </p>
              </div>
            </div>

            {/* Downloader commands and Reset */}
            <div className="space-y-3 pt-6 border-t border-current/10">
              <button
                onClick={downloadSvg}
                className="w-full py-4 bg-[#1A1C19] dark:bg-[#FDFBF7] text-[#FDFBF7] dark:text-[#1A1C19] hover:opacity-90 font-mono text-xs font-bold tracking-widest rounded-full shadow-lg flex items-center justify-center gap-2 cursor-pointer transition-transform active:scale-95"
              >
                <Download className="w-4 h-4 text-skills-end" />
                DOWNLOAD HIGH-RES VECTOR (SVG)
              </button>

              <button
                onClick={handleReset}
                className="w-full py-3 hover:bg-current/10 text-current border border-current/25 font-mono text-xs font-bold tracking-widest rounded-full flex items-center justify-center gap-2 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                RE-RUN DIAGNOSTIC INITIATIVE
              </button>
            </div>
          </div>
        )}

        {/* RIGHT COLUMN: THE GENERATIVE CANVAS DRAWING COMPONENT (Spans 6 RIGHT) */}
        <div className="lg:col-span-6 flex flex-col items-center justify-center relative bg-current/5 border border-current/10 rounded-3xl p-4 md:p-6 shadow-inner overflow-hidden min-h-[440px]">
          
          {/* Backdrop dynamic shadows reflecting colors */}
          <div
            className="absolute inset-0 opacity-15 blur-3xl pointer-events-none transition-all duration-700"
            style={{
              background: `radial-gradient(circle, ${startGradColor} 0%, ${endGradColor} 100%)`
            }}
          />

          {/* SVG Frame representing high-res artifact */}
          <div className="relative w-full aspect-[3/4] max-w-[340px] items-center justify-center rounded-2xl overflow-hidden shadow-2xl border-4 border-white bg-[#121315]">
            <svg
              ref={svgRef}
              width="100%"
              height="100%"
              viewBox="0 0 300 400"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="absolute inset-0 select-none w-full"
            >
              {/* DEFINITIONS FOR GRADIENTS AND TEXTURES */}
              <defs>
                <linearGradient id="posterBgGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor={currentStep >= 1 ? startGradColor : '#121315'} />
                  <stop offset="100%" stopColor={currentStep >= 1 ? endGradColor : '#202326'} />
                </linearGradient>

                {/* Diagonal Holographic Cyber Grid for Digital Theme (Chapter 2) */}
                <pattern id="posterGrid" width="16" height="16" patternUnits="userSpaceOnUse">
                  <path d="M 16 0 L 0 0 0 16" fill="none" stroke="#ffffff" strokeWidth="0.5" strokeOpacity="0.12" />
                  <circle cx="0" cy="0" r="1.2" fill="#4A6FA5" fillOpacity="0.3" className="animate-pulse" />
                </pattern>

                {/* Natural wavy timber line texture for Analog Theme (Chapter 2) */}
                <pattern id="woodGrain" width="40" height="40" patternUnits="userSpaceOnUse">
                  <path d="M 0 10 Q 10 15, 20 8 T 40 12" fill="none" stroke="#ffffff" strokeWidth="0.75" strokeOpacity="0.08" />
                  <path d="M 0 25 Q 15 18, 25 30 T 40 22" fill="none" stroke="#FDFBF7" strokeWidth="0.5" strokeOpacity="0.06" />
                </pattern>
                
                {/* Elegant subtle paper noise overlay */}
                <filter id="noiseFilter">
                  <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" />
                  <feColorMatrix type="matrix" values="1 0 0 0 0   0 1 0 0 0   0 0 1 0 0  0 0 0 0.05 0" />
                </filter>
              </defs>

              {/* POSTER CANVAS BODY */}
              <rect width="300" height="400" fill="url(#posterBgGrad)" />

              {/* CHAPTER 2: TEXTURE OVERLAYS */}
              {currentStep >= 2 && (
                <>
                  {/* Digital Grid strength ratio */}
                  <rect
                    width="300"
                    height="400"
                    fill="url(#posterGrid)"
                    opacity={socialScore / 100}
                    style={{ transition: 'opacity 0.5s ease' }}
                  />
                  {/* Wood Grain density ratio */}
                  <rect
                    width="300"
                    height="400"
                    fill="url(#woodGrain)"
                    opacity={(100 - socialScore) / 100}
                    style={{ transition: 'opacity 0.5s ease' }}
                  />
                </>
              )}

              {/* Subtle vintage filter layer */}
              <rect width="300" height="400" filter="url(#noiseFilter)" opacity="0.6" pointerEvents="none" />

              {/* DECORATIVE POSTER MARGIN FRAME ACCENT */}
              <rect x="8" y="8" width="284" height="384" fill="none" stroke="#ffffff" strokeWidth="0.5" strokeOpacity="0.15" />

              {/* CHAPTER 3: GENERATIVE VECTOR SHAPES */}
              {currentStep >= 3 && (
                <g>
                  {/* DIGITAL INSTANCES - Circuit Node polygons based on creative digital score */}
                  <g opacity={creativeScore / 100} style={{ transition: 'opacity 0.6s' }}>
                    <polygon points="120,80 140,50 160,80" fill="none" stroke="#4A6FA5" strokeWidth="1.5" strokeOpacity="0.5" />
                    <circle cx="140" cy="50" r="3.5" fill="#4A6FA5" />
                    <line x1="140" y1="50" x2="140" y2="150" stroke="#4A6FA5" strokeWidth="0.75" strokeDasharray="3,3" strokeOpacity="0.4" />
                    
                    <polygon points="60,200 100,240 70,260" fill="none" stroke="#FDFBF7" strokeWidth="0.75" strokeOpacity="0.3" />
                    <line x1="100" y1="240" x2="200" y2="240" stroke="#FDFBF7" strokeWidth="0.5" strokeOpacity="0.2" />

                    {/* Central polygon shard */}
                    <path d="M 120 180 L 180 180 L 150 230 Z" fill="#1D2E4D" fillOpacity="0.25" stroke="#4A6FA5" strokeWidth="1" />
                    <circle cx="150" cy="230" r="3.5" fill="#C55B4B" />
                  </g>

                  {/* ANALOG INSTANCES - Wavy thick sweeping brushstrokes based on creative analog score */}
                  <g opacity={(100 - creativeScore) / 100} style={{ transition: 'opacity 0.6s' }}>
                    {/* Brush line 1: Organic S-curve */}
                    <path
                      d="M 50 120 Q 150 70, 150 200 T 250 280"
                      fill="none"
                      stroke="#8B3A33"
                      strokeWidth="12"
                      strokeLinecap="round"
                      strokeOpacity="0.35"
                      style={{ transition: 'all 0.4s' }}
                    />
                    {/* Highlight thin loop curve */}
                    <path
                      d="M 62 121 Q 148 74, 151 198 T 238 277"
                      fill="none"
                      stroke="#EAE3D2"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeOpacity="0.7"
                    />

                    {/* Brush line 2: Earthy terracotta stroke */}
                    <path
                      d="M 80 280 C 120 320, 180 320, 220 280"
                      fill="none"
                      stroke="#9C6A28"
                      strokeWidth="8"
                      strokeLinecap="round"
                      strokeOpacity="0.4"
                    />
                    <path
                      d="M 100 290 Q 150 330, 200 290"
                      fill="none"
                      stroke="#1E4620"
                      strokeWidth="4"
                      strokeLinecap="round"
                      strokeOpacity="0.3"
                    />
                  </g>
                </g>
              )}

              {/* POSTER STATIC BRAND TEXT LABELS */}
              {/* Top Title */}
              <text x="150" y="28" fill="#FDFBF7" fillOpacity="0.8" textAnchor="middle" fontFamily="Playfair Display, Georgia, serif" fontSize="11" letterSpacing="3">
                CONTINUOUS LEARNING PROGRESSIVE
              </text>
              <line x1="80" y1="36" x2="220" y2="36" stroke="#ffffff" strokeWidth="0.5" strokeOpacity="0.2" />

              {/* Main Subheading */}
              <text x="150" y="47" fill="#FDFBF7" fillOpacity="0.5" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="6.5" letterSpacing="4">
                THE RHYTHM OF HUMAN EVOLUTION
              </text>

              {/* Locked CLP Infinity Loop visual inline at center of art canvas */}
              <g transform="translate(119, 136)" className="opacity-90">
                <rect width="62" height="34" rx="4" fill="#121315" fillOpacity="0.65" stroke="#ffffff" strokeOpacity="0.1" />
                {/* Simple render of CLP infinity loops inside the artwork itself */}
                <path d="M 16 17 C 24 10, 31 10, 31 17 C 31 24, 24 24, 16 17 Z" stroke="#FDFBF7" strokeWidth="2.5" strokeOpacity="0.4" fill="none" />
                <path d="M 46 17 C 38 24, 31 24, 31 17 C 31 10, 38 10, 46 17 Z" stroke={startGradColor} strokeWidth="2.5" fill="none" />
                <text x="31" y="27" fill="#FDFBF7" fillOpacity="0.4" textAnchor="middle" fontFamily="monospace" fontSize="4.5" letterSpacing="1">
                  C L P
                </text>
              </g>

              {/* POSTER BOTTOM FOOTER LOGS (Telemery Data & Signed Profile) */}
              <g transform="translate(16, 335)">
                {/* Decorative horizontal demarcation line */}
                <line x1="0" y1="0" x2="268" y2="0" stroke="#ffffff" strokeWidth="0.5" strokeOpacity="0.15" />

                {/* Candidate Signature Name */}
                <text x="0" y="16" fill="#FDFBF7" fillOpacity="0.95" fontFamily="Playfair Display, serif" fontSize="10" fontStyle="italic">
                  Prepared For: {candidateName.toUpperCase() || 'REGISTERED PARTICIPANT'}
                </text>

                {/* Diagnostic profile calculated status */}
                <text x="0" y="28" fill="#FDFBF7" fillOpacity="0.5" fontFamily="Inter, sans-serif" fontSize="5.5" letterSpacing="1.5">
                  SPECTRUM: {getProfileName().toUpperCase()}
                </text>

                <text x="0" y="38" fill="#FDFBF7" fillOpacity="0.4" fontFamily="monospace" fontSize="5" letterSpacing="1">
                  CADENCE: {cogFrequency}Hz  |  BAL EQUILIBRIUM: {bioEquilibrium}x  |  STATUS: SECURING_IP
                </text>

                {/* Corner Code ID mapping */}
                <text x="268" y="16" fill="#FDFBF7" fillOpacity="0.5" textAnchor="end" fontFamily="monospace" fontSize="6.5" letterSpacing="1">
                  POSTER // No.{Math.abs(rhythmScore * socialScore + creativeScore) || '---'}
                </text>
                <text x="268" y="28" fill="#C55B4B" fillOpacity="0.8" textAnchor="end" fontFamily="Inter, sans-serif" fontSize="5" fontWeight="bold" letterSpacing="0.5">
                  TECHNICAL UNIVERSALITY COMPLIANT
                </text>
              </g>
            </svg>
          </div>

          {/* Active Canvas Legend / Indicators */}
          <div className="mt-4 pt-3 flex items-center gap-6 text-[10px] font-mono opacity-65 border-t border-current/10 w-full justify-center">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: startGradColor }} />
              Start Token Hue
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: endGradColor }} />
              End Token Hue
            </span>
            <span>Ratio: {overallAnalog}% Anlg</span>
          </div>

        </div>
      </div>
    </div>
  );
}
