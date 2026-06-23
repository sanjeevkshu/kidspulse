import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { KidScenario, KidProfile } from '../types/kids';
import { ArrowLeft, Award, Sparkles, Volume2, RotateCcw, CheckCircle, AlertCircle, PlayCircle, ChevronRight } from 'lucide-react';
import Markdown from 'react-markdown';
import { SIMULATION_CMS_MAP } from '../data/cms';

interface SituationCanvasProps {
  scenario: KidScenario;
  profile: KidProfile;
  onBack: () => void;
  onCompleteScenario: (pointsAwarded: number, updatedIqMeters: any) => void;
  themeTokens: any;
}

export default function SituationCanvas({
  scenario,
  profile,
  onBack,
  onCompleteScenario,
  themeTokens,
}: SituationCanvasProps) {
  // Scenario stages navigation
  const [currentStageIdx, setCurrentStageIdx] = useState(0);
  const stage = scenario.stages[currentStageIdx];

  // Common interactive state variables
  const [hasAnswered, setHasAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [feedbackText, setFeedbackText] = useState('');
  const [earnedPoints, setEarnedPoints] = useState(0);

  // Scene 1: Sun Shadow Navigation Slider
  const [sunValue, setSunValue] = useState(9); // Default solar hours: 9 AM
  
  // Scene 2: Mechanical Lift Animation Crank
  const [meshGearPlaced, setMeshGearPlaced] = useState(false);
  const [crankRotation, setCrankRotation] = useState(0);
  const [bucketPosition, setBucketPosition] = useState(130); // Starting SVG y coordinate

  // Scene 3: Auditory Memory sequence
  const [patternState, setPatternState] = useState<'idle' | 'playing' | 'listening' | 'failed' | 'success'>('idle');
  const [sequenceIndex, setSequenceIndex] = useState(0);
  const [userSequence, setUserSequence] = useState<string[]>([]);
  const [highlightedSndBtn, setHighlightedSndBtn] = useState<string | null>(null);

  // Scene 4: Proportional Weight Beam Scale
  const [addedStones, setAddedStones] = useState(0);
  const [addedClays, setAddedClays] = useState(0);
  
  // Audio Synth initialization
  const audioCtxRef = useRef<AudioContext | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Web Audio Synth Tone generator
  const playSynthesizedTone = (freq: number, type: OscillatorType = 'sine', duration = 0.4) => {
    try {
      if (!audioCtxRef.current) {
        audioCtxRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }
      const osc = ctx.createOscillator();
      const gainNode = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime);

      gainNode.gain.setValueAtTime(0.15, ctx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

      osc.connect(gainNode);
      gainNode.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (err) {
      console.warn("Audio Context blocked, waiting for child click interaction.");
    }
  };

  // Real client-side text-to-speech synthesize voice narrator
  const speakText = (text: string) => {
    if (!text) return;
    try {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 0.95; // child friendly tempo
        utterance.pitch = 1.1; // friendly warm guidance pitch
        
        // Pick an English voice
        const voices = window.speechSynthesis.getVoices();
        const idealVoice = voices.find(v => v.lang.startsWith('en') && (v.name.includes('Google') || v.name.includes('Natural') || v.name.includes('Samantha')));
        if (idealVoice) {
          utterance.voice = idealVoice;
        }

        utterance.onstart = () => setIsSpeaking(true);
        utterance.onend = () => setIsSpeaking(false);
        utterance.onerror = () => setIsSpeaking(false);
        
        window.speechSynthesis.speak(utterance);
      }
    } catch (e) {
      console.warn("Speech synthesis rejected", e);
      setIsSpeaking(false);
    }
  };

  // Stop active synthesis speech on unmount
  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Re-initialize setup for a new stage
  useEffect(() => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setHasAnswered(false);
    setIsCorrect(false);
    setFeedbackText('');
    setEarnedPoints(0);
    setSunValue(9);
    setMeshGearPlaced(false);
    setCrankRotation(0);
    setBucketPosition(130);
    setAddedStones(0);
    setAddedClays(0);
    setUserSequence([]);
    setSequenceIndex(0);
    setPatternState('idle');
  }, [currentStageIdx, scenario]);

  // Audio helper tones
  const triggerAudioSnd = (soundId: string) => {
    setHighlightedSndBtn(soundId);
    setTimeout(() => setHighlightedSndBtn(null), 300);

    switch (soundId) {
      case 'owl':
        playSynthesizedTone(220, 'triangle', 0.6); // Deep hoot
        break;
      case 'frog':
        playSynthesizedTone(90, 'sawtooth', 0.5); // Deep frog croak
        break;
      case 'woodpecker':
        playSynthesizedTone(600, 'sine', 0.15); // Fast woodpecker tap
        setTimeout(() => playSynthesizedTone(600, 'sine', 0.15), 100);
        break;
      default:
        playSynthesizedTone(440, 'sine');
    }
  };

  // Trigger automated play sequence for Auditory challenge
  const playAuditorySequence = async () => {
    if (patternState === 'playing') return;
    setPatternState('playing');
    setUserSequence([]);
    setSequenceIndex(0);

    const sequence = stage.gameConfig?.sequence || ['owl', 'frog', 'woodpecker'];
    
    for (let i = 0; i < sequence.length; i++) {
      await new Promise((resolve) => {
        setTimeout(() => {
          triggerAudioSnd(sequence[i]);
          resolve(true);
        }, 805);
      });
    }

    setPatternState('listening');
  };

  // Handle bird tap sequence from kids
  const handleAuditoryTap = (soundId: string) => {
    if (patternState !== 'listening') return;
    triggerAudioSnd(soundId);

    const currentIdx = userSequence.length;
    const sequence = stage.gameConfig?.sequence || [];

    if (soundId === sequence[currentIdx]) {
      const nextSeq = [...userSequence, soundId];
      setUserSequence(nextSeq);

      if (nextSeq.length === sequence.length) {
        setPatternState('success');
        setHasAnswered(true);
        setIsCorrect(true);
        setFeedbackText('Incredible listening! The sound lock clicked open with a melodic rattle. You solved the chorus code perfectly!');
        setEarnedPoints(25);
        playSynthesizedTone(523.25, 'sine', 0.15); // C5
        setTimeout(() => playSynthesizedTone(659.25, 'sine', 0.15), 150); // E5
        setTimeout(() => playSynthesizedTone(783.99, 'sine', 0.3), 300); // G5
      }
    } else {
      setPatternState('failed');
      setHasAnswered(true);
      setIsCorrect(false);
      setFeedbackText('Oh, that was a slightly different bird order! Tap the "Play Sound Code" button to listen deeply and try repeating again.');
      playSynthesizedTone(150, 'sawtooth', 0.5);
    }
  };

  // Sun Dial Evaluation
  const evaluateSunDial = () => {
    // Correct angle represented around 12 (Noon / Shadow directly opposite North marker)
    if (sunValue === 12) {
      setIsCorrect(true);
      setFeedbackText('Splendid job! At high noon, the shadow of the central flag lines up directly with the green mossy stone pointing North. Nature coordinates your map correctly.');
      setEarnedPoints(25);
      playSynthesizedTone(523.25, 'sine', 0.15); // C5
      setTimeout(() => playSynthesizedTone(783.99, 'sine', 0.3), 150);
    } else {
      setIsCorrect(false);
      const directionDesc = sunValue < 12 ? 'West (towards sunrise)' : 'East (towards sunset)';
      setFeedbackText(`The shadow is currently tilted to the ${directionDesc}. Let\'s adjust the solar hour slider further to bring it straight to alignment!`);
      playSynthesizedTone(150, 'sine', 0.3);
    }
    setHasAnswered(true);
  };

  // Mechanical Gear Gearing lift crank
  const selectGearOption = (isRightVersion: boolean) => {
    setMeshGearPlaced(isRightVersion);
    if (isRightVersion) {
      playSynthesizedTone(440, 'triangle');
      // Kickstart continuous cranking animation
      let frame = 0;
      const interval = setInterval(() => {
        setCrankRotation(prev => prev + 15);
        setBucketPosition(prev => Math.max(prev - 2.5, 55));
        frame++;
        if (frame >= 30) {
          clearInterval(interval);
          setIsCorrect(true);
          setEarnedPoints(25);
          setFeedbackText('Superb alignment! The Medium gear bridged the speed ratio successfully. Cranking the handle lifted the heavy wood barrel to quench the deer and birds!');
          setHasAnswered(true);
          playSynthesizedTone(523.25, 'sine', 0.15);
          setTimeout(() => playSynthesizedTone(659.25, 'sine', 0.15), 150);
          setTimeout(() => playSynthesizedTone(783.99, 'sine', 0.2), 300);
        }
      }, 50);
    } else {
      setFeedbackText('Oh no! That size is off-grid and won\'t mesh with the gear train. The bucket remains low.');
      setIsCorrect(false);
      setHasAnswered(true);
      playSynthesizedTone(150, 'sawtooth');
    }
  };

  // Proportional Weight Balance Evaluation
  const submitBalance = () => {
    const scaleBase = stage.gameConfig?.rightBase || 2;
    const stoneWeightVal = stage.gameConfig?.stoneWeight || 3;
    const clayWeightVal = stage.gameConfig?.clayWeight || 1;
    const totalTarget = stage.gameConfig?.leftTotal || 6;

    const currentRightTotal = scaleBase + (addedStones * stoneWeightVal) + (addedClays * clayWeightVal);

    if (currentRightTotal === totalTarget) {
      setIsCorrect(true);
      setEarnedPoints(25);
      setFeedbackText('Brilliant equilibrium! The dual-pan balance scale is completely straight line. The canoe ferryman smiles and welcomes you aboard on his boat!');
      setHasAnswered(true);
      playSynthesizedTone(523.25, 'sine', 0.15);
      setTimeout(() => playSynthesizedTone(783.99, 'sine', 0.25), 150);
    } else {
      setIsCorrect(false);
      const alignmentWord = currentRightTotal > totalTarget ? 'too heavy to the right' : 'too light to the right';
      setFeedbackText(`The scale is tilted! Current Right Pan load is ${currentRightTotal}kg, while target Left Pan is ${totalTarget}kg. Add or remove items to balance!`);
      setHasAnswered(true);
      playSynthesizedTone(150, 'triangle');
    }
  };

  // Option select handler for MCQ-styled cognitive challenges
  const handleSelectOption = (opt: any) => {
    setIsCorrect(opt.isCorrect);
    setFeedbackText(opt.feedback);
    setEarnedPoints(opt.iqScoreBonus || 0);
    setHasAnswered(true);

    if (opt.isCorrect) {
      playSynthesizedTone(523.25, 'sine', 0.15);
      setTimeout(() => playSynthesizedTone(783.99, 'sine', 0.25), 150);
    } else {
      playSynthesizedTone(150, 'sawtooth');
    }
  };

  // Stage sequence submission
  const handleProceedNext = () => {
    const isCompletedAll = currentStageIdx >= scenario.stages.length - 1;

    // Build metric upgrade values to feed parent profile state
    const iqUpgrade = { ...profile.iqMeters };
    const scenarioTypeToField: Record<string, keyof typeof profile.iqMeters> = {
      'sc_sun_shadow': 'spatial',
      'sc_sun_shadow_jr': 'spatial',
      'sc_gears_young': 'mechanical',
      'sc_sounds': 'sensory',
      'sc_balance_jr': 'resourceful',
      'sc_leaves_all': 'botanical'
    };

    const targetField = scenarioTypeToField[scenario.id];
    if (targetField && isCorrect) {
      // Scale with age appropriateness
      const currentGrading = iqUpgrade[targetField];
      // Increment up to 100 max
      iqUpgrade[targetField] = Math.min(currentGrading + 10, 100);
    }

    if (isCompletedAll) {
      // Finish out entire adventure
      onCompleteScenario(earnedPoints, iqUpgrade);
    } else {
      setCurrentStageIdx(prev => prev + 1);
    }
  };

  // Interactive dynamic SVG calculations
  // 1. Sun shadow angle projection: Sun hour values from 6 (Morning East) to 18 (Evening West)
  // At hour 12, shadow is perfectly upright pointing to 0 (North pointing)
  const calculateShadowVector = () => {
    const hourDelta = sunValue - 12; // ranges -6 to 6
    // Angle projection: hourDelta * 15 degrees
    const angleRad = (hourDelta * 18 * Math.PI) / 180;
    
    // Length of shadow
    const length = Math.abs(hourDelta) * 5 + 35;
    const shadowX = 150 + Math.sin(angleRad) * length;
    const shadowY = 150 + Math.cos(angleRad) * length; // positive reflects downward shadow

    return { x: shadowX, y: shadowY };
  };

  const shadowV = calculateShadowVector();

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-8 space-y-5">
      
      {/* 1. BRAND HERO BANNER WITH IMMERSIVE PHOTOGRAPH BACKDROP & COGNITIVE METRICS DESIGN OVERLAY */}
      <div 
        className="relative overflow-hidden rounded-3xl border border-emerald-800/20 bg-cover bg-center p-6 sm:p-8 text-white shadow-xl min-h-[220px]"
        style={{
          backgroundImage: `linear-gradient(rgba(14, 23, 16, 0.76), rgba(14, 23, 16, 0.9)), url(${
            scenario.category === 'Human Family Event and Relations'
              ? 'https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=1600&q=80'
              : scenario.category === 'Bio Ecosystem'
              ? 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&w=1600&q=80'
              : scenario.category === 'Day to Day Life Scenarios'
              ? 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=1600&q=80'
              : 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1600&q=80'
          })`
        }}
      >
        {/* Subtle decorative nature glow vectors */}
        <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-amber-500/5 blur-3xl pointer-events-none" />

        <div className="relative flex flex-col md:flex-row justify-between items-start md:items-center gap-6 z-10">
          <div className="space-y-4 max-w-xl">
            <button
              onClick={onBack}
              className="px-3.5 py-1.5 bg-white/10 hover:bg-white/15 rounded-full text-[10px] font-mono tracking-wider font-bold uppercase transition-all flex items-center gap-1.5 cursor-pointer text-white"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Explorations
            </button>

            <div className="flex flex-wrap items-center gap-2 pt-2">
              <span className="font-mono text-[8.5px] uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2.5 py-0.5 rounded-full font-bold">
                {scenario.discipline}
              </span>
              <span className="font-mono text-[8.5px] uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/30 px-2.5 py-0.5 rounded-full font-bold">
                Age {profile.age} Scout Tier
              </span>
            </div>

            <h1 className="font-serif text-2xl sm:text-3.5xl font-bold font-serif-heading leading-tight tracking-tight text-white drop-shadow">
              {scenario.title}
            </h1>
            <p className="text-xs sm:text-sm font-light text-emerald-100/90 leading-relaxed font-sans mt-0.5">
              {scenario.description}
            </p>
          </div>

          {/* DESIGN OVERLAY FOR SENIOR AI/COGNITIVE METRICS */}
          <div className="w-full md:w-80 p-4.5 rounded-2xl bg-white/5 border border-white/15 backdrop-blur-md space-y-3.5 self-stretch flex flex-col justify-between">
            <div className="space-y-1">
              <span className="font-mono text-[8px] uppercase text-emerald-300 font-bold tracking-widest block">COGNITIVE INDEX</span>
              <p className="text-[10.5px] font-mono font-bold leading-tight uppercase text-white/95">
                {scenario.cognitiveFocus}
              </p>
            </div>
            
            <div className="pt-2.5 border-t border-white/10 space-y-1 text-[9px] font-mono text-emerald-200/90">
              <p><strong className="text-white">Applied Recalibration:</strong> {scenario.recalibrationContrast}</p>
              <div className="flex justify-between items-center mt-2.5 pt-1">
                <span>STABILIZER LOCK</span>
                <span className="bg-emerald-500 text-emerald-950 font-bold px-1.5 py-0.5 rounded text-[8px] animate-pulse">ACTIVE</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 1.5. CATEGORY TO SITUATION BREAD CRUMB BELOW HERO BANNER */}
      <div className="flex flex-wrap items-center gap-1.5 text-[9px] sm:text-[10px] font-mono tracking-wider opacity-80 font-bold text-current uppercase px-2 py-0.5">
        <span className="hover:underline cursor-pointer opacity-70" onClick={onBack}>Simulation Cockpit</span>
        <ChevronRight className="w-3 h-3 opacity-60 text-[#2A5D2F] dark:text-emerald-400" />
        <span className="hover:underline cursor-pointer opacity-70" onClick={onBack}>{scenario.category}</span>
        <ChevronRight className="w-3 h-3 opacity-60 text-[#2A5D2F] dark:text-emerald-400" />
        <span className="opacity-100 text-[#1E4620] dark:text-emerald-300 font-extrabold">{scenario.title}</span>
      </div>

      {/* 2. Primary Simulator Interactive Arena Content Area */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch pt-2">
        
        {/* Playable Stage Workspace (Left 7 Columns) */}
        <div className="md:col-span-7 flex flex-col justify-between border border-current/15 rounded-3xl bg-current/5 p-6 space-y-6 overflow-hidden relative">
          
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-serif text-2xl font-serif-heading font-medium text-current">{stage.title}</h3>
              <span className="font-mono text-[9px] px-2 py-0.5 rounded bg-skills-end/10 text-skills-end font-bold border border-skills-end/25">
                STAGE {currentStageIdx + 1} OF {scenario.stages.length}
              </span>
            </div>
            
            {/* Visual audio cue with fully operational SpeechSynthesis Narrator */}
            <div className="flex items-center gap-3 p-3.5 rounded-xl bg-[#2A5D2F]/5 dark:bg-emerald-500/5 border border-[#2A5D2F]/15 dark:border-emerald-500/10 text-xs font-light leading-relaxed">
              <button
                onClick={() => {
                  if (isSpeaking) {
                    if ('speechSynthesis' in window) {
                      window.speechSynthesis.cancel();
                    }
                    setIsSpeaking(false);
                  } else {
                    playSynthesizedTone(523.25, 'sine', 0.15); // Friendly chime
                    setTimeout(() => speakText(stage.audioPromptText), 140);
                  }
                }}
                className={`p-2.5 rounded-full ${isSpeaking ? 'bg-amber-600 dark:bg-amber-500 animate-pulse scale-105' : 'bg-[#1E4620] dark:bg-[#437A47]'} text-white hover:opacity-90 flex-shrink-0 cursor-pointer transition-all duration-300 shadow-md`}
                title={isSpeaking ? "Mute Voice Guide" : "Play Voiced Audio Prompts"}
              >
                <Volume2 className="w-4 h-4" />
              </button>
              <div className="space-y-1">
                <span className="text-[10px] font-mono font-bold tracking-wider text-[#2A5D2F] dark:text-emerald-400 block uppercase">
                  {isSpeaking ? "🔊 Active Voice Guide Playing..." : "🔈 Bio-Calibrator Audio Note available"}
                </span>
                <p className="opacity-90 italic text-current leading-relaxed mt-0.5">
                  "{stage.audioPromptText}"
                </p>
              </div>
            </div>

            <p className="text-sm font-semibold leading-relaxed opacity-95">
              {stage.prompt}
            </p>
          </div>

          {/* DYNAMIC SCENARIO CANVAS INTERACTIVE ENGINE */}
          <div className="w-full h-[320px] rounded-2xl bg-white dark:bg-[#1E201E] border border-current/10 flex items-center justify-center relative shadow-inner overflow-hidden text-current">
            
            {/* A. SPECIAL BESPOKE SCENE: Human Family campfire circle seating! */}
            {['sc_fam_1', 'sc_fam_2', 'sc_fam_3', 'sc_fam_4', 'sc_fam_5'].includes(scenario.id) && (
              <div className="w-full h-full flex flex-col items-center justify-around p-4 select-none">
                
                {scenario.id === 'sc_fam_1' && (
                  <div className="flex flex-col items-center w-full">
                    <span className="font-mono text-[9px] uppercase font-bold text-center text-emerald-800 dark:text-emerald-300 tracking-wider mb-2">
                      🍽️ Autumn Feast Share Table Calibration
                    </span>
                    <svg className="w-56 h-56" viewBox="0 0 200 200">
                      <circle cx="100" cy="100" r="75" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" className="opacity-30" />
                      {/* Interactive round oak table */}
                      <circle cx="100" cy="100" r="62" fill="#d97706" fillOpacity="0.1" stroke="#b45309" strokeWidth="3" />
                      {/* Sourdough bread loaf centerpiece */}
                      <ellipse cx="100" cy="100" rx="20" ry="14" fill="#f59e0b" stroke="#ca8a04" strokeWidth="2" />
                      <line x1="88" y1="96" x2="112" y2="104" stroke="#78350f" strokeWidth="2.5" />
                      <line x1="93" y1="91" x2="107" y2="109" stroke="#78350f" strokeWidth="1.5" />
                      
                      {/* Grandmother plate at top */}
                      <g onClick={() => {
                        const opt = stage.options?.find(o => o.id.includes('o1') || o.text.toLowerCase().includes('grand'));
                        if (opt) handleSelectOption(opt);
                      }} className="cursor-pointer group">
                        <circle cx="100" cy="48" r="14" fill={hasAnswered && isCorrect ? '#22c55e' : '#eab308'} className="group-hover:opacity-85 transition-all stroke-amber-800 stroke-1.5" />
                        <text x="100" y="52" fontSize="11" textAnchor="middle">👵</text>
                        <text x="100" y="28" fontSize="8" fontWeight="bold" textAnchor="middle" className="font-mono fill-current uppercase tracking-wider">GRANDMA (HEEL)</text>
                      </g>

                      {/* Maya/Junior plate at Bottom Left */}
                      <g onClick={() => {
                        const opt = stage.options?.find(o => o.id.includes('o2') || o.text.toLowerCase().includes('brother') || o.text.toLowerCase().includes('junior') || o.text.toLowerCase().includes('cousin'));
                        if (opt) handleSelectOption(opt);
                      }} className="cursor-pointer group">
                        <circle cx="60" cy="140" r="14" fill="#a16207" className="group-hover:opacity-85 transition-all stroke-amber-800 stroke-1.5" />
                        <text x="60" y="144" fontSize="11" textAnchor="middle">🧒</text>
                        <text x="60" y="122" fontSize="8" fontWeight="bold" textAnchor="middle" className="font-mono fill-current uppercase tracking-wider">JUNIOR</text>
                      </g>

                      {/* Parent plate at Bottom Right */}
                      <g onClick={() => {
                        const opt = stage.options?.find(o => o.id.includes('o3') || o.text.toLowerCase().includes('parent') || o.text.toLowerCase().includes('split'));
                        if (opt) handleSelectOption(opt);
                      }} className="cursor-pointer group">
                        <circle cx="140" cy="140" r="14" fill="#a16207" className="group-hover:opacity-85 transition-all stroke-amber-800 stroke-1.5" />
                        <text x="140" y="144" fontSize="11" textAnchor="middle">👨</text>
                        <text x="140" y="122" fontSize="8" fontWeight="bold" textAnchor="middle" className="font-mono fill-current uppercase tracking-wider">PARENT</text>
                      </g>
                    </svg>
                  </div>
                )}

                {scenario.id === 'sc_fam_2' && (
                  <div className="flex flex-col items-center w-full">
                    <span className="font-mono text-[9px] uppercase font-bold text-center text-emerald-800 dark:text-emerald-300 tracking-wider mb-2">
                      🛖 Fireside Reunion Seating Layout
                    </span>
                    <svg className="w-56 h-56" viewBox="0 0 200 200">
                      {/* Fire circle with log */}
                      <circle cx="100" cy="100" r="28" fill="none" stroke="#ea580c" strokeWidth="4" className="animate-ping opacity-25" />
                      <circle cx="100" cy="100" r="18" fill="#fb923c" className="opacity-40" />
                      <text x="91" y="108" fontSize="24" className="animate-bounce">🔥</text>

                      {/* Seating 1: Quiet Book Armchair far at top */}
                      <g onClick={() => {
                        const opt = stage.options?.find(o => o.id.includes('o1') || o.text.toLowerCase().includes('seat grandma') || o.text.toLowerCase().includes('far from toddler') || o.text.toLowerCase().includes('grandpa'));
                        if (opt) handleSelectOption(opt);
                      }} className="cursor-pointer group">
                        <rect x="70" y="24" width="60" height="24" rx="6" fill={hasAnswered && isCorrect ? '#22c55e' : '#a16207'} className="group-hover:opacity-85 transition-all stroke-amber-900 stroke-1" />
                        <text x="100" y="40" fontSize="10" fill="#fff" textAnchor="middle" fontWeight="bold" className="font-mono">QUIET ARMS 👴</text>
                      </g>

                      {/* Seating 2: Loud/Hot play rug at left */}
                      <g onClick={() => {
                        const opt = stage.options?.find(o => o.id.includes('o2') || o.text.toLowerCase().includes('brother') || o.text.toLowerCase().includes('near fire') || o.text.toLowerCase().includes('toddler noise'));
                        if (opt) handleSelectOption(opt);
                      }} className="cursor-pointer group">
                        <rect x="10" y="88" width="56" height="24" rx="6" fill="#ca8a04" className="group-hover:opacity-85 transition-all stroke-amber-900 stroke-1" />
                        <text x="38" y="104" fontSize="10" fill="#fff" textAnchor="middle" fontWeight="bold" className="font-mono">LOUD RUG 🧒</text>
                      </g>

                      {/* Seating 3: Open helper stool at right */}
                      <g onClick={() => {
                        const opt = stage.options?.find(o => o.id.includes('o3') || o.text.toLowerCase().includes('middle') || o.text.toLowerCase().includes('parent') || o.text.toLowerCase().includes('empty'));
                        if (opt) handleSelectOption(opt);
                      }} className="cursor-pointer group">
                        <rect x="134" y="88" width="56" height="24" rx="6" fill="#a16207" className="group-hover:opacity-85 transition-all stroke-amber-900 stroke-1" />
                        <text x="162" y="104" fontSize="10" fill="#fff" textAnchor="middle" fontWeight="bold" className="font-mono">BENCH 👨</text>
                      </g>
                    </svg>
                  </div>
                )}

                {scenario.id === 'sc_fam_3' && (
                  <div className="flex flex-col items-center w-full">
                    <span className="font-mono text-[9px] uppercase font-bold text-center text-emerald-800 dark:text-emerald-300 tracking-wider mb-2">
                      🛠️ Cedar Toy Restoration Workspace
                    </span>
                    <div className="grid grid-cols-3 gap-4 w-full max-w-sm mt-3">
                      {/* Sap restoration */}
                      <button
                        onClick={() => {
                          const opt = stage.options?.find(o => o.id.includes('o1') || o.text.toLowerCase().includes('repair') || o.text.toLowerCase().includes('sap') || o.text.toLowerCase().includes('pine'));
                          if (opt) handleSelectOption(opt);
                        }}
                        className={`p-3 rounded-2xl border-2 flex flex-col items-center justify-center gap-1 bg-current/[0.03] hover:bg-current/[0.08] cursor-pointer ${
                          hasAnswered && isCorrect ? 'border-emerald-500 bg-emerald-500/10' : 'border-current/10 hover:border-emerald-600'
                        }`}
                      >
                        <span className="text-3xl animate-pulse">🧪</span>
                        <div className="text-center font-mono text-[9px]">
                          <p className="font-bold uppercase text-emerald-700 dark:text-emerald-400">PINE RESIN SAP</p>
                          <p className="text-[7px] opacity-60">Restore with forest bond 🌲</p>
                        </div>
                      </button>

                      {/* Cheap plastic toy replacement */}
                      <button
                        onClick={() => {
                          const opt = stage.options?.find(o => o.id.includes('o2') || o.text.toLowerCase().includes('discard') || o.text.toLowerCase().includes('plastic') || o.text.toLowerCase().includes('new toy'));
                          if (opt) handleSelectOption(opt);
                        }}
                        className="p-3 rounded-2xl border border-current/10 flex flex-col items-center justify-center gap-1 bg-current/[0.03] hover:bg-current/[0.08] cursor-pointer hover:border-red-500"
                      >
                        <span className="text-3xl">🎰</span>
                        <div className="text-center font-mono text-[9px]">
                          <p className="font-bold uppercase text-red-500">PLASTIC TOY</p>
                          <p className="text-[7px] opacity-60">Instant store trash 🗑️</p>
                        </div>
                      </button>

                      {/* Screen time simulation */}
                      <button
                        onClick={() => {
                          const opt = stage.options?.find(o => o.id.includes('o3') || o.text.toLowerCase().includes('tablet') || o.text.toLowerCase().includes('phone') || o.text.toLowerCase().includes('digital'));
                          if (opt) handleSelectOption(opt);
                        }}
                        className="p-3 rounded-2xl border border-current/10 flex flex-col items-center justify-center gap-1 bg-current/[0.03] hover:bg-current/[0.08] cursor-pointer hover:border-amber-500"
                      >
                        <span className="text-3xl">📱</span>
                        <div className="text-center font-mono text-[9px]">
                          <p className="font-bold uppercase text-amber-600">SMART PHONE</p>
                          <p className="text-[7px] opacity-60">Digital swipe distraction 💤</p>
                        </div>
                      </button>
                    </div>
                  </div>
                )}

                {scenario.id === 'sc_fam_4' && (
                  <div className="flex flex-col items-center w-full">
                    <span className="font-mono text-[9px] uppercase font-bold text-center text-emerald-800 dark:text-emerald-300 tracking-wider mb-2">
                      📜 ancestral generational progression lineage
                    </span>
                    <div className="flex items-center justify-center gap-4 w-full mt-4">
                      {/* Ancestor 1 */}
                      <div className="flex flex-col items-center p-2.5 rounded-xl border border-dotted border-current/25 bg-current/[0.02]">
                        <span className="text-4xl">👵</span>
                        <span className="text-[9px] font-mono font-bold mt-1">GEN 1: ELDER</span>
                        <span className="text-[7px] font-mono opacity-50">Oral Tradition</span>
                      </div>
                      <ArrowLeft className="w-4 h-4 rotate-180 text-emerald-600" />
                      {/* Parent */}
                      <div className="flex flex-col items-center p-2.5 rounded-xl border border-dotted border-current/25 bg-current/[0.02]">
                        <span className="text-4xl">👨</span>
                        <span className="text-[9px] font-mono font-bold mt-1">GEN 2: PARENT</span>
                        <span className="text-[7px] font-mono opacity-50">Recalibrator</span>
                      </div>
                      <ArrowLeft className="w-4 h-4 rotate-180 text-emerald-600" />
                      {/* Child */}
                      <div className="flex flex-col items-center p-2.5 rounded-xl border border-dashed border-emerald-600 bg-emerald-500/10">
                        <span className="text-4xl">🧒</span>
                        <span className="text-[9px] font-mono font-bold text-emerald-600 mt-1">GEN 3: YOU</span>
                        <span className="text-[7px] font-mono text-emerald-600 font-bold">Intuition Active</span>
                      </div>
                    </div>
                  </div>
                )}

                {scenario.id === 'sc_fam_5' && (
                  <div className="flex flex-col items-center w-full">
                    <span className="font-mono text-[9px] uppercase font-bold text-center text-emerald-800 dark:text-emerald-300 tracking-wider mb-2">
                      🧺 Checkered Birthday Picnic division
                    </span>
                    <svg className="w-56 h-56" viewBox="0 0 200 200">
                      {/* Checkered tablecloth */}
                      <rect x="30" y="30" width="140" height="140" fill="none" stroke="#ef4444" strokeWidth="2" strokeDasharray="8 8" className="opacity-40" />
                      
                      {/* Big circular birthday cake */}
                      <circle cx="100" cy="100" r="54" fill="#fed7aa" stroke="#f97316" strokeWidth="2" />
                      
                      {/* Strawberries / Candles on cake */}
                      <circle cx="100" cy="100" r="44" fill="none" stroke="#ea580c" strokeWidth="1" strokeDasharray="4 4" />
                      <text x="96" y="70" fontSize="10">🍓</text>
                      <text x="124" y="94" fontSize="10">🍓</text>
                      <text x="70" y="102" fontSize="10">🍓</text>
                      <text x="100" y="132" fontSize="10">🍓</text>

                      {/* Cut line 1 (equal division symmetry code check) */}
                      <line x1="48" y1="100" x2="152" y2="100" stroke="#f97316" strokeWidth="1.5" />
                      <line x1="100" y1="48" x2="100" y2="152" stroke="#f97316" strokeWidth="1.5" />
                      
                      <text x="100" y="104" fontSize="12" fill="#d97706" textAnchor="middle" fontWeight="bold">🎂</text>
                    </svg>
                  </div>
                )}

                {/* Shared Golden Sparks/celebration under correct answer */}
                {hasAnswered && isCorrect && (
                  <div className="absolute inset-x-0 bottom-4 text-[10px] text-emerald-600 dark:text-emerald-400 font-mono font-bold text-center animate-bounce">
                    ✨ RELATIONAL HARMONY DETECTED: +25 Evolution Points!
                  </div>
                )}
                
                <p className="text-[10px] opacity-70 italic text-center w-11/12 mt-1Name">
                  Tip: Work with other members' criteria to select structural allocations that sustain the forest family legacy!
                </p>
              </div>
            )}

            {/* B. SPECIAL BESPOKE SCENE: Road safety lane selection (`sc_day_1` / country road) */}
            {stage.id === 'day_1_s1' && (
              <div className="w-full h-full flex flex-col items-center justify-around p-4 select-none">
                <span className="absolute top-2 left-2 font-mono text-[9px] bg-slate-100 dark:bg-slate-800 border px-2 py-0.5 rounded opacity-75">
                  🛣️ Road Safety Path Guide
                </span>
                
                <div className="w-full h-44 relative flex items-center justify-center">
                  <svg className="w-80 h-40" viewBox="0 0 300 150">
                    {/* Winding gravel road */}
                    <path d="M 0,75 Q 150,20 300,75 L 300,105 Q 150,50 0,105 Z" fill="#94a3b8" stroke="#64748b" strokeWidth="2" />
                    <line x1="0" y1="90" x2="300" y2="90" stroke="#ffd700" strokeDasharray="5,5" strokeWidth="2.5" className="opacity-60" />

                    {/* Oncoming horse-rider hazard from the right */}
                    <g transform="translate(230, 45)" className="animate-pulse">
                      <text x="0" y="24" fontSize="26">🏇</text>
                      <path d="M-10,12 L-35,12" stroke="#ef4444" strokeWidth="2" strokeDasharray="3,3" />
                      <text x="-40" y="16" fontSize="8" fill="#ef4444" fontWeight="bold">ONCOMING CARTS</text>
                    </g>
                    
                    {/* SAFE Left Walk Lane (facing rider) */}
                    <g 
                      onClick={() => {
                        const opt = stage.options?.find(o => o.isCorrect);
                        if (opt) handleSelectOption(opt);
                      }}
                      className="cursor-pointer group"
                    >
                      <rect x="20" y="44" width="80" height="28" fill="#10b981" fillOpacity="0.15" rx="6" stroke="#059669" strokeWidth="1.5" className="group-hover:fill-opacity-25 transition-all" />
                      <text x="60" y="61" fontSize="10" fill="#047857" fontWeight="bold" textAnchor="middle">WALK FACING (SAFE) 🟢</text>
                      <text x="60" y="105" fontSize="18" className="animate-bounce">🚶‍♀️</text>
                    </g>

                    {/* RISK Right Walk Lane (back to rider) */}
                    <g 
                      onClick={() => {
                        const opt = stage.options?.find(o => !o.isCorrect && o.id.includes('d1_o2'));
                        if (opt) handleSelectOption(opt);
                      }}
                      className="cursor-pointer group"
                    >
                      <rect x="20" y="107" width="80" height="28" fill="#ef4444" fillOpacity="0.1" rx="6" stroke="#dc2626" strokeWidth="1.5" className="group-hover:fill-opacity-20 transition-all" />
                      <text x="60" y="124" fontSize="10" fill="#b91c1c" fontWeight="bold" textAnchor="middle" className="font-mono">BACK TURNED 🔴</text>
                    </g>
                  </svg>
                </div>
                <p className="text-[10px] opacity-70 italic text-center">
                  Tip: Tap on "WALK FACING" (facing oncoming flow) or "BACK TURNED" path to calibrate your safety boundaries.
                </p>
              </div>
            )}

            {/* C. SPECIAL BESPOKE SCENE: Night adaptation orchard adaptation (`sc_day_5`) */}
            {stage.id === 'day_5_s1' && (
              <div className="w-full h-full flex flex-col items-center justify-around p-4 select-none bg-slate-950 text-white">
                <span className="absolute top-2 left-2 font-mono text-[9px] bg-white/10 text-white/80 border border-white/20 px-2 py-0.5 rounded">
                  🌌 Rod Photopic Adaptation Simulator
                </span>

                <div className="text-center space-y-1">
                  <p className="font-mono text-xs text-amber-300 font-bold">
                    Acclimation Period: {sunValue - 6} Minutes in Darkness
                  </p>
                  <p className="text-[10px] text-slate-300">
                    {sunValue - 6 >= 3 ? "✨ Stars visible! Midnight rod expansion completed details revealed." : "⏳ Complete pitch black. Increase time to dilate pupils."}
                  </p>
                </div>

                <div className="w-full h-28 relative flex items-center justify-center">
                  <svg className="w-80 h-28" viewBox="0 0 300 100">
                    {/* Sky Background gets brighter stars depending on time */}
                    <rect x="0" y="0" width="300" height="100" fill="#020617" />
                    
                    {/* Stars fading in */}
                    {Array.from({ length: 15 }).map((_, i) => {
                      const opacity = Math.max(0, Math.min(1, ((sunValue - 6) - (i % 3)) / 3));
                      return (
                        <circle 
                          key={i} 
                          cx={20 + i * 18} 
                          cy={(15 + (i * 7) % 55)} 
                          r={(i % 2 === 0 ? 1 : 1.5)} 
                          fill="#ffffff" 
                          opacity={opacity} 
                          className="animate-pulse"
                        />
                      );
                    })}

                    {/* Campfire wood glowing less to help eyes */}
                    <circle cx="150" cy="90" r="15" fill="#f97316" opacity={Math.max(0.1, 1 - (sunValue - 6) * 0.2)} />
                    <text x="150" y="94" fontSize="12" textAnchor="middle" opacity={Math.max(0.1, 1 - (sunValue - 6) * 0.2)}>🔥</text>

                    {/* Secret Owls appearing as eyes adjust */}
                    <g opacity={Math.max(0, Math.min(1, (sunValue - 9) / 3))}>
                      <text x="60" y="60" fontSize="16">🦉</text>
                      <text x="60" y="72" fontSize="7" fill="#cbd5e1" textAnchor="middle" fontWeight="bold">OWL</text>
                      <text x="240" y="60" fontSize="16">🦝</text>
                      <text x="240" y="72" fontSize="7" fill="#cbd5e1" textAnchor="middle" fontWeight="bold">RACCOON</text>
                    </g>

                    <text x="150" y="45" fontSize="9" fill="#94a3b8" textAnchor="middle">
                      {sunValue - 6 < 3 ? "👁️ Pupils constricted... Staring at fires" : "👁️ Pupils widely dilated! Rod chemicals unlocked"}
                    </text>
                  </svg>
                </div>

                {/* Acclimation minutes slider */}
                <div className="w-11/12 max-w-xs bg-white/5 border border-white/15 p-2 rounded-xl flex items-center justify-between gap-4">
                  <span className="font-mono text-[9px] text-white/50">0m (Fire)</span>
                  <input
                    type="range"
                    min="6"
                    max="12"
                    step="1"
                    value={sunValue}
                    onChange={(e) => {
                      setSunValue(parseInt(e.target.value));
                      playSynthesizedTone(150 + (parseInt(e.target.value) - 6) * 60, 'sine', 0.1);
                      if (parseInt(e.target.value) - 6 >= 3) {
                        const opt = stage.options?.find(o => o.isCorrect);
                        if (opt) handleSelectOption(opt);
                      }
                    }}
                    className="flex-1 h-2 rounded-lg cursor-pointer bg-white/10"
                  />
                  <span className="font-mono text-[9px] text-white/50">6m (Adapted)</span>
                </div>
              </div>
            )}

            {/* D. SPECIAL BESPOKE SCENE: Solar Earthenware disinfection (`sc_heal_1`) */}
            {stage.id === 'heal_1_s1' && (
              <div className="w-full h-full flex flex-col items-center justify-around p-4 select-none">
                <span className="absolute top-2 left-2 font-mono text-[9px] bg-slate-100 dark:bg-slate-800 border px-2 py-0.5 rounded opacity-75">
                  ☀️ Solar Pasteurization Heat
                </span>

                <div className="w-full h-44 relative flex items-center justify-center">
                  <svg className="w-80 h-40" viewBox="0 0 300 150">
                    {/* Blazing sun rays */}
                    <g transform="translate(150, 25)" className="animate-pulse">
                      <circle cx="0" cy="0" r="16" fill="#f59e0b" stroke="#d97706" strokeWidth="2.5" />
                      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(deg => (
                        <line key={deg} x1="0" y1="0" x2={Math.cos(deg*Math.PI/180)*30} y2={Math.sin(deg*deg/180)*30} stroke="#fbbf24" strokeWidth="2" />
                      ))}
                    </g>

                    {/* Dark Black Rocks (Hot absorption) */}
                    <g 
                      onClick={() => {
                        const opt = stage.options?.find(o => o.isCorrect);
                        if (opt) handleSelectOption(opt);
                      }}
                      className="cursor-pointer group"
                    >
                      <ellipse cx="100" cy="115" rx="45" ry="18" fill="#1e293b" className="stroke-slate-700 stroke-2 group-hover:fill-[#0f172a] transition-all" />
                      <text x="100" y="118" fontSize="8" fill="#ffffff" fontWeight="bold" textAnchor="middle">BLACK ROCKS 🟢</text>
                      <path d="M100,97 L100,55" stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="3,3" />
                      <text x="100" y="93" fontSize="16">🏺</text>
                      {hasAnswered && isCorrect && (
                        <g className="animate-bounce">
                          <text x="105" y="75" fontSize="8" fill="#3b82f6" fontWeight="bold">♨️ STEAMING (PASTEURIZED)</text>
                        </g>
                      )}
                    </g>

                    {/* Red wet mud cold shade */}
                    <g 
                      onClick={() => {
                        const opt = stage.options?.find(o => !o.isCorrect && o.id.includes('h1_o2'));
                        if (opt) handleSelectOption(opt);
                      }}
                      className="cursor-pointer group"
                    >
                      <ellipse cx="215" cy="115" rx="42" ry="15" fill="#78350f" className="stroke-amber-950 stroke-1.5 group-hover:fill-[#451a03] transition-all" opacity="0.6" />
                      <text x="215" y="118" fontSize="8" fill="#fed7aa" textAnchor="middle">WET MUD COLD 🔴</text>
                    </g>
                  </svg>
                </div>
                <p className="text-[10px] opacity-70 italic text-center">
                  Tip: Tap on "BLACK ROCKS" (absorb thermal sun assets) or "WET MUD" to test thermal heat purification.
                </p>
              </div>
            )}

            {/* E. SPECIAL BESPOKE SCENE: Perimeter wraps rectangular bed (`sc_math_4`) */}
            {stage.id === 'math_4_s1' && (
              <div className="w-full h-full flex flex-col items-center justify-around p-4 select-none">
                <span className="absolute top-2 left-2 font-mono text-[9px] bg-slate-100 dark:bg-slate-800 border px-2 py-0.5 rounded opacity-75">
                  📐 Perimeter Bound Spooler
                </span>
                
                <div className="w-full h-44 relative flex items-center justify-center">
                  <svg className="w-80 h-40" viewBox="0 0 300 150">
                    {/* Grid representing 4 steps x 2 steps garden bed */}
                    <g transform="translate(85, 35)">
                      <rect x="0" y="0" width="120" height="60" fill="#7c2d12" fillOpacity="0.4" stroke="#451a03" strokeWidth="2" />
                      {/* Grid lines inside */}
                      <line x1="30" y1="0" x2="30" y2="60" stroke="#451a03" strokeWidth="0.5" strokeDasharray="2,2" />
                      <line x1="60" y1="0" x2="60" y2="60" stroke="#451a03" strokeWidth="0.5" strokeDasharray="2,2" />
                      <line x1="90" y1="0" x2="90" y2="60" stroke="#451a03" strokeWidth="0.5" strokeDasharray="2,2" />
                      <line x1="0" y1="30" x2="120" y2="30" stroke="#451a03" strokeWidth="0.5" strokeDasharray="2,2" />

                      {/* Animated yellow rope wrapping the perimeter edges */}
                      <rect 
                        x="-2" y="-2" width="124" height="64" 
                        fill="none" 
                        stroke="#eab308" 
                        strokeWidth="3.5" 
                        strokeLinecap="round"
                        className="animate-pulse"
                        strokeDasharray={hasAnswered && isCorrect ? "360" : "80"}
                        strokeDashoffset="0"
                      />

                      {/* Dimension labels */}
                      <text x="60" y="-8" fontSize="9" fill="#c2410c" fontWeight="bold" textAnchor="middle">4 STEPS LONG</text>
                      <text x="-32" y="34" fontSize="9" fill="#c2410c" fontWeight="bold" textAnchor="middle" transform="rotate(-90 -32 34)">2 STEPS WIDE</text>

                      {/* Flower decorations inside seedbed */}
                      <text x="15" y="24" fontSize="12">🌱</text>
                      <text x="45" y="24" fontSize="12">🌸</text>
                      <text x="75" y="24" fontSize="12">🌱</text>
                      <text x="105" y="24" fontSize="12">🌸</text>
                      <text x="15" y="52" fontSize="12">🌷</text>
                      <text x="45" y="52" fontSize="12">🌱</text>
                      <text x="75" y="52" fontSize="12">🌷</text>
                      <text x="105" y="52" fontSize="12">🌱</text>
                    </g>

                    {/* Interactive math card click guides */}
                    <g 
                      onClick={() => {
                        const opt = stage.options?.find(o => o.isCorrect);
                        if (opt) handleSelectOption(opt);
                      }}
                      className="cursor-pointer group"
                    >
                      <rect x="10" y="115" width="280" height="25" fill="#fef08a" fillOpacity="0.4" rx="4" stroke="#ca8a04" strokeWidth="1" className="group-hover:fill-opacity-65 transition-all" />
                      <text x="150" y="131" fontSize="9" fill="#854d0e" fontWeight="bold" textAnchor="middle">
                        {hasAnswered && isCorrect ? "✅ 12 STEPS COMPLETE (4 + 2 + 4 + 2)" : "📐 CLICK TO WRAP HEMP ROPE ALL AROUND PERIMETER!"}
                      </text>
                    </g>
                  </svg>
                </div>
              </div>
            )}

            {/* F. SPECIAL BESPOKE SCENE: Botanical classification leaves and seedlings (`leaves`) */}
            {stage.illustrationType === 'leaves' && !['sc_fam_1', 'sc_fam_2', 'sc_fam_3', 'sc_fam_4'].includes(scenario.id) && (
              <div className="w-full h-full flex flex-col items-center justify-around p-4 select-none">
                <span className="absolute top-2 left-2 font-mono text-[9px] bg-slate-100 dark:bg-slate-800 border px-2 py-0.5 rounded opacity-75">
                  🍃 Applied Botany & Soil Taxonomy Inspector
                </span>

                {/* Case 1: Veins & outline leaf groups classifier (`sc_bio_4`) */}
                {scenario.id === 'sc_bio_4' && (
                  <div className="w-full flex flex-col items-center gap-3">
                    <p className="text-xs font-semibold">Tapestry leaves: Choose Oak Leaf (cloud wavy edges) to match</p>
                    <div className="grid grid-cols-3 gap-6 w-11/12 max-w-sm mt-1">
                      {/* Oak group (Correct) */}
                      <button
                        onClick={() => {
                          const opt = stage.options?.find(o => o.isCorrect);
                          if (opt) handleSelectOption(opt);
                        }}
                        className={`p-3 bg-white/40 dark:bg-emerald-950/20 hover:bg-white/60 dark:hover:bg-emerald-950/35 outline-none rounded-2xl border-2 flex flex-col items-center justify-center gap-2 transition-all ${
                          hasAnswered && isCorrect ? 'border-emerald-500 bg-emerald-500/10' : 'border-current/15 hover:border-skills-end'
                        }`}
                      >
                        <svg className="w-16 h-16" viewBox="0 0 60 60">
                          {/* Oak leaf lobes design */}
                          <path d="M30,10 C20,15 15,22 18,28 C14,30 11,35 15,40 C10,43 14,48 20,47 C25,52 35,52 40,47 C46,48 50,43 45,40 C49,35 46,30 42,28 C45,22 40,15 30,10" fill="#22c55e" stroke="#15803d" strokeWidth="2" />
                          <line x1="30" y1="10" x2="30" y2="52" stroke="#15803d" strokeWidth="2.5" />
                          {/* veins */}
                          <path d="M30,20 Q20,25 18,24" stroke="#15803d" strokeWidth="1.5" fill="none" />
                          <path d="M30,28 Q40,32 42,30" stroke="#15803d" strokeWidth="1.5" fill="none" />
                          <path d="M30,36 Q20,40 18,38" stroke="#15803d" strokeWidth="1.5" fill="none" />
                        </svg>
                        <span className="font-mono text-[9px] uppercase font-bold text-emerald-800 dark:text-emerald-300">Wavy Lobes (Oak)</span>
                      </button>

                      {/* Maple group */}
                      <button
                        onClick={() => {
                          const opt = stage.options?.find(o => !o.isCorrect && o.text.toLowerCase().includes('maple'));
                          if (opt) handleSelectOption(opt);
                        }}
                        className="p-3 bg-white/40 dark:bg-emerald-950/20 hover:bg-white/60 dark:hover:bg-emerald-950/35 rounded-2xl border border-current/15 hover:border-red-500 flex flex-col items-center justify-center gap-2 transition-all"
                      >
                        <svg className="w-16 h-16" viewBox="0 0 60 60">
                          {/* Pointy maple design */}
                          <path d="M30,10 L35,22 L48,20 L42,30 L52,38 L38,38 L33,50 L27,50 L22,38 L8,38 L18,30 L12,20 L25,22 Z" fill="#f97316" stroke="#c2410c" strokeWidth="1.5" />
                          <line x1="30" y1="10" x2="30" y2="50" stroke="#c2410c" strokeWidth="2" />
                        </svg>
                        <span className="font-mono text-[9px] uppercase font-bold text-orange-700 dark:text-orange-300">Pointy Peak (Maple)</span>
                      </button>

                      {/* Pine needles group */}
                      <button
                        onClick={() => {
                          const opt = stage.options?.find(o => !o.isCorrect && o.text.toLowerCase().includes('pine'));
                          if (opt) handleSelectOption(opt);
                        }}
                        className="p-3 bg-white/40 dark:bg-emerald-950/20 hover:bg-white/60 dark:hover:bg-emerald-950/35 rounded-2xl border border-current/15 hover:border-blue-500 flex flex-col items-center justify-center gap-2 transition-all"
                      >
                        <svg className="w-16 h-16" viewBox="0 0 60 60">
                          {/* Needle clusters */}
                          <line x1="30" y1="50" x2="30" y2="10" stroke="#78350f" strokeWidth="3" />
                          <line x1="30" y1="20" x2="10" y2="25" stroke="#16a34a" strokeWidth="2.5" />
                          <line x1="30" y1="20" x2="50" y2="25" stroke="#16a34a" strokeWidth="2.5" />
                          <line x1="30" y1="32" x2="12" y2="38" stroke="#16a34a" strokeWidth="2.5" />
                          <line x1="30" y1="32" x2="48" y2="38" stroke="#16a34a" strokeWidth="2.5" />
                        </svg>
                        <span className="font-mono text-[9px] uppercase font-bold text-emerald-800 dark:text-emerald-300">Needles (Pine)</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* Case 2: Soil moisture detector loam selector (`sc_bio_5`) */}
                {scenario.id === 'sc_bio_5' && (
                  <div className="w-full flex flex-col items-center gap-2">
                    <p className="text-xs font-semibold">Rain soak test: Tap soil containers to discover humidity holding loam sponge!</p>
                    <div className="grid grid-cols-3 gap-4 w-11/12 max-w-sm mt-1">
                      {/* Loam container (Correct) */}
                      <button
                        onClick={() => {
                          const opt = stage.options?.find(o => o.isCorrect);
                          if (opt) handleSelectOption(opt);
                        }}
                        className={`p-2.5 rounded-2xl border-2 flex flex-col items-center justify-center gap-1.5 transition-all ${
                          hasAnswered && isCorrect ? 'border-emerald-500 bg-emerald-500/10' : 'border-current/15 hover:border-[#2A5D2F] bg-slate-50 dark:bg-slate-900'
                        }`}
                      >
                        <span className="text-3xl">🟤</span>
                        <div className="text-center">
                          <p className="font-mono text-[9px] font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-300">LOAM EXPANSION</p>
                          <p className="text-[7px] text-emerald-600 font-mono">Damp leaf humas 🌱</p>
                        </div>
                        {hasAnswered && isCorrect && <span className="text-[8px] px-1 bg-emerald-500 text-white rounded uppercase font-bold animate-pulse">Retained 💧</span>}
                      </button>

                      {/* Sand container */}
                      <button
                        onClick={() => {
                          const opt = stage.options?.find(o => o.id.includes('b5_o2') || o.text.toLowerCase().includes('sand'));
                          if (opt) handleSelectOption(opt);
                        }}
                        className="p-2.5 rounded-2xl border border-current/15 hover:border-yellow-600 bg-slate-50 dark:bg-slate-900 flex flex-col items-center justify-center gap-1.5 transition-all"
                      >
                        <span className="text-3xl">🟡</span>
                        <div className="text-center">
                          <p className="font-mono text-[9px] uppercase font-bold text-amber-700 dark:text-amber-300">SAND STONE</p>
                          <p className="text-[7px] opacity-60 font-mono">Drains instantly 🪨</p>
                        </div>
                      </button>

                      {/* Clay brick container */}
                      <button
                        onClick={() => {
                          const opt = stage.options?.find(o => o.id.includes('b5_o3') || o.text.toLowerCase().includes('clay'));
                          if (opt) handleSelectOption(opt);
                        }}
                        className="p-2.5 rounded-2xl border border-current/15 hover:border-red-600 bg-slate-50 dark:bg-slate-900 flex flex-col items-center justify-center gap-1.5 transition-all"
                      >
                        <span className="text-3xl">🔴</span>
                        <div className="text-center">
                          <p className="font-mono text-[9px] uppercase font-bold text-rose-800 dark:text-rose-300">BAKED CLAY</p>
                          <p className="text-[7px] opacity-60 font-mono">Hard concrete wall 🧱</p>
                        </div>
                      </button>
                    </div>
                  </div>
                )}

                {/* Default other leaf classifications */}
                {scenario.id !== 'sc_bio_4' && scenario.id !== 'sc_bio_5' && (
                  <div className="w-full flex flex-col items-center justify-center gap-3">
                    <span className="text-6xl animate-bounce">🍁</span>
                    <p className="font-serif text-lg font-bold text-[#1a5f2b] dark:text-emerald-300">Forest Herbarium Clues</p>
                    <p className="text-xs max-w-xs text-center opacity-85 leading-relaxed">
                      Use tactile botanical characteristics to verify natural systems. Identify species vein segments to build classifications.
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* 1. SCENE: Sun & Shadow Sun Dial (Fully Interactive in details) */}
            {stage.illustrationType === 'sun-shadow' && !stage.id.includes('day_1') && !stage.id.includes('day_5') && !stage.id.includes('heal_1') && !stage.id.includes('math_4') && (
              <div className="w-full h-full flex flex-col items-center justify-around p-4 select-none">
                
                {/* Sun positioning indicator */}
                <span className="absolute top-3 left-3 font-mono text-[10px] bg-slate-100 dark:bg-slate-800 border px-2 py-0.5 rounded opacity-75">
                  Solar Hour: {sunValue === 12 ? '12:00 PM (Noon)' : `${sunValue}:00 ${sunValue < 12 ? 'AM' : 'PM'}`}
                </span>

                <svg className="w-64 h-64" viewBox="0 0 300 300">
                  {/* Outer circle layout */}
                  <circle cx="150" cy="150" r="120" fill="none" stroke="#e2e8f0" strokeWidth="6" />
                  <circle cx="150" cy="150" r="120" fill="none" stroke="#22c55e" strokeWidth="4" strokeDasharray="3 3" className="opacity-30" />
                  
                  {/* Moss North Marker Target */}
                  <circle cx="150" cy="30" r="12" fill="#22c55e" className="animate-pulse" />
                  <text x="150" y="22" fontSize="9" textAnchor="middle" fontWeight="bold" className="font-mono fill-emerald-800 dark:fill-emerald-300">NORTH TARGET (MOSS)</text>
                  
                  {/* South Marker */}
                  <circle cx="150" cy="270" r="6" fill="#cbd5e1" />
                  <text x="150" y="286" fontSize="9" textAnchor="middle" className="font-mono fill-slate-500 dark:fill-slate-400">SOUTH</text>

                  {/* Shifting Sun Graphic depending on solar value */}
                  <g transform={`translate(${150 + Math.sin((sunValue - 12) * 15 * Math.PI / 180) * 110}, ${150 - Math.cos((sunValue - 12) * 15 * Math.PI / 180) * 110})`}>
                    <circle cx="0" cy="0" r="14" fill="#fbbf24" stroke="#f59e0b" strokeWidth="2" />
                    {/* Sun rays */}
                    {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
                      <line
                        key={angle}
                        x1="0" y1="0"
                        x2={Math.cos(angle * Math.PI / 180) * 22}
                        y2={Math.sin(angle * Math.PI / 180) * 22}
                        stroke="#fbbf24"
                        strokeWidth="2.5"
                      />
                    ))}
                  </g>

                  {/* Cast shadow line (projected backwards) */}
                  <line
                    x1="150"
                    y1="150"
                    x2={shadowV.x}
                    y2={shadowV.y}
                    stroke="#1e293b"
                    strokeWidth="8"
                    strokeLinecap="round"
                    className="opacity-75 transition-all duration-300"
                  />

                  {/* Center Gnomon Pole Pin */}
                  <circle cx="150" cy="150" r="8" fill="#a1a1aa" />
                  <circle cx="150" cy="150" r="4" fill="#3f3f46" />
                </svg>

                {/* Kids dynamic interactive slider input (Visible for MCQ and Lever alignment alike) */}
                <div className="w-11/12 max-w-md bg-slate-50 dark:bg-slate-900 border p-3 rounded-xl flex items-center justify-between gap-4">
                  <span className="font-mono text-xs opacity-60">Sunrise (6AM)</span>
                  <input
                    type="range"
                    min="6"
                    max="18"
                    step="1"
                    value={sunValue}
                    onChange={(e) => {
                      setSunValue(parseInt(e.target.value));
                      playSynthesizedTone(180 + parseInt(e.target.value) * 15, 'sine', 0.1);
                      
                      // For MCQ solar checks, help selection
                      if (stage.interactiveType === 'click-option') {
                        // Automatically select correct option if they slide past the noon point or similar
                        if (parseInt(e.target.value) === (stage.gameConfig?.correctValue ?? 12)) {
                          const opt = stage.options?.find(o => o.isCorrect);
                          if (opt) handleSelectOption(opt);
                        }
                      }
                    }}
                    className="flex-1 h-3 rounded-lg overflow-hidden cursor-pointer bg-slate-200 dark:bg-slate-700"
                  />
                  <span className="font-mono text-xs opacity-60">Sunset (6PM)</span>
                </div>
              </div>
            )}

            {/* 2. SCENE: Wooden Mechanical Gears Lift (Bespoke Interactive Slots) */}
            {stage.illustrationType === 'gears' && (
              <div className="w-full h-full flex flex-col items-center justify-around p-3 select-none">
                
                {/* SVG representing the lifting well */}
                <svg className="w-80 h-52" viewBox="0 0 320 220">
                  {/* Drawing of water well support */}
                  <rect x="30" y="20" width="8" height="150" fill="#a16207" rx="2" />
                  <rect x="150" y="20" width="8" height="150" fill="#a16207" rx="2" />
                  <rect x="24" y="20" width="144" height="8" fill="#a16207" rx="2" />
                  
                  {/* Lifting barrel wood rope */}
                  <line x1="90" y1="24" x2="90" y2="100" stroke="#78350f" strokeWidth="4" />
                  {/* Core Rope drum */}
                  <rect x="70" y="22" width="40" height="16" fill="#78350f" rx="3" />

                  {/* Dynamic rising bucket */}
                  <g transform={`translate(0, ${bucketPosition - 20})`}>
                    {/* The bucket */}
                    <path d="M72,0 L108,0 L102,30 L78,30 Z" fill="#d97706" stroke="#451a03" strokeWidth="2.5" />
                    {/* Metal rings */}
                    <line x1="74" y1="10" x2="106" y2="10" stroke="#64748b" strokeWidth="2" />
                    <line x1="77" y1="22" x2="103" y2="22" stroke="#64748b" strokeWidth="2" />
                    {/* Hanger bar */}
                    <path d="M72,0 Q90,-15 108,0" fill="none" stroke="#451a03" strokeWidth="2.5" />
                    {/* Splash water emoji inside */}
                    <text x="83" y="-3" fontSize="10" fill="#3b82f6" fontWeight="bold">💦</text>
                  </g>

                  {/* Gear train drawings */}
                  {/* 1. Large driving Gear anchored to crankshaft */}
                  <g transform={`translate(220, 110) rotate(${crankRotation})`}>
                    <circle cx="0" cy="0" r="26" fill="#ca8a04" stroke="#451a03" strokeWidth="3" />
                    {/* Spokes */}
                    <line x1="-26" y1="0" x2="26" y2="0" stroke="#451a03" strokeWidth="3" />
                    <line x1="0" y1="-26" x2="0" y2="26" stroke="#451a03" strokeWidth="3" />
                    {/* Gear teeth */}
                    {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => (
                      <rect
                        key={angle}
                        x="24" y="-3" width="6" height="6"
                        fill="#ca8a04" stroke="#451a03"
                        transform={`rotate(${angle})`}
                      />
                    ))}
                    {/* Metal hub pin */}
                    <circle cx="0" cy="0" r="6" fill="#64748b" />
                  </g>

                  <text x="220" y="155" fill="#451a03" fontSize="9" textAnchor="middle" fontWeight="bold">Motor Crank</text>

                  {/* The missing Mesh Gear placeholder */}
                  {meshGearPlaced ? (
                    <g transform={`translate(220, 56) rotate(${-crankRotation * 1.5})`}>
                      <circle cx="0" cy="0" r="18" fill="#854d0e" stroke="#451a03" strokeWidth="3" />
                      <line x1="-18" y1="0" x2="18" y2="0" stroke="#451a03" strokeWidth="2.5" />
                      <line x1="0" y1="-18" x2="0" y2="18" stroke="#451a03" strokeWidth="2.5" />
                      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
                        <rect
                          key={angle}
                          x="15" y="-3" width="6" height="6"
                          fill="#854d0e" stroke="#451a03"
                          transform={`rotate(${angle})`}
                        />
                      ))}
                    </g>
                  ) : (
                    <g transform="translate(220, 56)">
                      {/* Dotted empty circle placeholder */}
                      <circle cx="0" cy="0" r="18" fill="none" stroke="#64748b" strokeWidth="2" strokeDasharray="4 4" className="animate-pulse" />
                      <text x="0" y="4" fill="#64748b" fontSize="14" textAnchor="middle" fontWeight="bold">?</text>
                    </g>
                  )}
                </svg>

                {/* Live gear clickable cards */}
                <div className="w-11/12 grid grid-cols-3 gap-2 bg-slate-50 dark:bg-slate-900 border p-2 rounded-xl">
                  <button
                    onClick={() => {
                      const opt = stage.options?.find(o => o.text.toLowerCase().includes('small'));
                      if (opt) handleSelectOption(opt);
                      setMeshGearPlaced(false);
                      playSynthesizedTone(280, 'triangle', 0.25);
                    }}
                    className="p-1 px-2 border rounded border-red-200 bg-red-500/5 hover:bg-red-500/10 text-[8px] font-mono uppercase font-bold"
                  >
                    ⚙️ Small Gear (Gap)
                  </button>
                  
                  <button
                    onClick={() => {
                      const opt = stage.options?.find(o => o.isCorrect);
                      if (opt) handleSelectOption(opt);
                      selectGearOption(true);
                    }}
                    className={`p-1 px-2 border rounded text-[8px] font-mono uppercase font-bold transition-all ${
                      meshGearPlaced ? 'border-emerald-500 bg-emerald-500/20 text-emerald-800 dark:text-emerald-300' : 'border-emerald-200 bg-emerald-500/5 hover:bg-emerald-500/10 text-emerald-700'
                    }`}
                  >
                    ⚙️ Medium Wooden (Fit)
                  </button>

                  <button
                    onClick={() => {
                      const opt = stage.options?.find(o => o.text.toLowerCase().includes('giant'));
                      if (opt) handleSelectOption(opt);
                      setMeshGearPlaced(false);
                      playSynthesizedTone(120, 'sawtooth', 0.4);
                    }}
                    className="p-1 px-2 border rounded border-amber-200 bg-amber-500/5 hover:bg-amber-500/10 text-[8px] font-mono uppercase font-bold"
                  >
                    ⚙️ Giant Gear (Jam)
                  </button>
                </div>
              </div>
            )}

            {/* 3. SCENE: Forest Birds Sound Tapestry Sequence repeating */}
            {stage.illustrationType === 'sounds' && (
              <div className="w-full h-full flex flex-col items-center justify-center p-6 space-y-4">
                
                {patternState === 'idle' && (
                  <button
                    onClick={playAuditorySequence}
                    className="flex flex-col items-center gap-3 py-6 px-10 bg-[#ca8a04]/10 border border-[#ca8a04]/20 rounded-2xl hover:bg-[#ca8a04]/20 transition-all cursor-pointer"
                  >
                    <PlayCircle className="w-12 h-12 text-[#9C6A28]" />
                    <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#9C6A28]">Play Sound Lock Pattern</span>
                  </button>
                )}

                {(patternState === 'playing' || patternState === 'listening' || patternState === 'failed' || patternState === 'success') && (
                  <div className="space-y-6 w-full max-w-md">
                    
                    {/* Status header indicator */}
                    <div className="text-center font-mono text-[10px] uppercase font-bold tracking-widest text-[#9C6A28] py-1 bg-[#ca8a04]/10 rounded">
                      {patternState === 'playing' && '🔊 Listen Carefully and Memorize...'}
                      {patternState === 'listening' && `🟢 Your turn: Repeat sequence! (${userSequence.length}/3)`}
                      {patternState === 'success' && '✨ Melodic Sequence Activated!'}
                      {patternState === 'failed' && '❌ Sequence mismatch!'}
                    </div>

                    {/* cute animal button pads */}
                    <div className="grid grid-cols-3 gap-4">
                      {stage.gameConfig?.availableSounds?.map((itm: any) => {
                        const isTappedHighlight = highlightedSndBtn === itm.id;
                        return (
                          <button
                            key={itm.id}
                            disabled={patternState !== 'listening'}
                            onClick={() => handleAuditoryTap(itm.id)}
                            className={`p-5 rounded-2xl border flex flex-col items-center justify-center gap-2 transition-all select-none ${
                              patternState !== 'listening' ? 'opacity-70 cursor-not-allowed' : 'cursor-pointer active:scale-95'
                            } ${
                              isTappedHighlight
                                ? 'bg-skills-end border-skills-end text-white scale-105 shadow-lg'
                                : 'bg-current/5 border-current/10 text-current hover:bg-[#1A1C19]/5'
                            }`}
                          >
                            <span className="text-3xl">
                              {itm.id === 'owl' && '🦉'}
                              {itm.id === 'frog' && '🐸'}
                              {itm.id === 'woodpecker' && '🐦'}
                            </span>
                            <span className="font-mono text-[9px] uppercase font-semibold">{itm.id}</span>
                          </button>
                        );
                      }) || (
                        ['owl', 'frog', 'woodpecker'].map(id => {
                          const isTappedHighlight = highlightedSndBtn === id;
                          return (
                            <button
                              key={id}
                              disabled={patternState !== 'listening'}
                              onClick={() => handleAuditoryTap(id)}
                              className={`p-5 rounded-2xl border flex flex-col items-center justify-center gap-2 transition-all select-none ${
                                patternState !== 'listening' ? 'opacity-70 cursor-not-allowed' : 'cursor-pointer active:scale-95'
                              } ${
                                isTappedHighlight
                                  ? 'bg-skills-end border-skills-end text-white scale-105 shadow-lg'
                                  : 'bg-current/5 border-current/10 text-current hover:bg-[#1A1C19]/5'
                              }`}
                            >
                              <span className="text-3xl">
                                {id === 'owl' && '🦉'}
                                {id === 'frog' && '🐸'}
                                {id === 'woodpecker' && '🐦'}
                              </span>
                              <span className="font-mono text-[9px] uppercase font-semibold">{id}</span>
                            </button>
                          );
                        })
                      )}
                    </div>

                    {patternState === 'failed' && (
                      <button
                        onClick={playAuditorySequence}
                        className="w-full text-center py-2 border border-[#ca8a04]/20 bg-[#ca8a04]/10 text-[#ca8a04] hover:underline font-mono text-[10px] font-bold uppercase tracking-wide rounded-xl cursor-pointer"
                      >
                        Listen & Try Again
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* 4. SCENE: Proportional River Weights Balancing Scale */}
            {stage.illustrationType === 'balance' && !['sc_fam_1', 'sc_fam_2', 'sc_fam_3', 'sc_fam_4'].includes(scenario.id) && (
              <div className="w-full h-full flex flex-col items-center justify-between p-4">
                
                {/* SVG Balance Scale. Weight imbalance tilts the scale beam! */}
                {(() => {
                  const leftPanMass = stage.gameConfig?.leftTotal || 6;
                  const rightPanMass = (stage.gameConfig?.rightBase || 2) + (addedStones * 3) + (addedClays * 1);
                  
                  // Math to calculate tilt angle in degrees:
                  // Balance translates to 0 degrees angle.
                  // heavy left results in clockwise tilt negative, heavy right is positive.
                  const weightDiff = rightPanMass - leftPanMass;
                  // Max angle 12 degrees
                  const tiltAngle = Math.max(-12, Math.min(12, weightDiff * 3.5));

                  return (
                    <div className="w-full h-48 relative flex items-center justify-center">
                      <svg className="w-72 h-44" viewBox="0 0 300 200">
                        {/* Static Scale support stand */}
                        <polygon points="140,200 160,200 152,80 148,80" fill="#475569" />
                        <rect x="135" y="196" width="30" height="4" fill="#1e293b" />
                        {/* Anchor fulcrum bolt */}
                        <circle cx="150" cy="80" r="5" fill="#f59e0b" />

                        {/* Tilting Group (beam scale) */}
                        <g transform={`rotate(${tiltAngle}, 150, 80)`}>
                          {/* Main Cross bar */}
                          <line x1="50" y1="80" x2="250" y2="80" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
                          {/* Hanging wires left */}
                          <line x1="50" y1="80" x2="35" y2="135" stroke="#94a3b8" strokeWidth="1.5" />
                          <line x1="50" y1="80" x2="65" y2="135" stroke="#94a3b8" strokeWidth="1.5" />
                          {/* Carrying Pan Left */}
                          <path d="M25,135 L75,135 L65,145 L35,145 Z" fill="#b45309" stroke="#78350f" strokeWidth="1.5" />
                          
                          {/* Hanging wires right */}
                          <line x1="250" y1="80" x2="235" y2="135" stroke="#94a3b8" strokeWidth="1.5" />
                          <line x1="250" y1="80" x2="265" y2="135" stroke="#94a3b8" strokeWidth="1.5" />
                          {/* Carrying Pan Right */}
                          <path d="M225,135 L275,135 L265,145 L235,145 Z" fill="#b45309" stroke="#78350f" strokeWidth="1.5" />

                          {/* LEFT SIDE ITEMS (Target weight) */}
                          <g transform="translate(42, 105)">
                            {/* Gold Jar */}
                            <path d="M0,30 L16,30 L12,12 L4,12 Z" fill="#fbbf24" stroke="#d97706" strokeWidth="1.5" />
                            <circle cx="8" cy="12" r="6" fill="#fbbf24" stroke="#d97706" />
                            <text x="8" y="24" fontSize="8" fill="#78350f" fontWeight="bold" textAnchor="middle" className="font-mono">{leftPanMass}kg</text>
                          </g>

                          {/* RIGHT SIDE ITEMS (Variable load based on state) */}
                          <g transform="translate(242, 105)">
                            {/* Wooden Box Base box */}
                            <rect x="0" y="18" width="16" height="12" fill="#d97706" stroke="#78350f" rx="1" />
                            <text x="8" y="27" fontSize="7" fill="#fff" textAnchor="middle" fontWeight="bold" className="font-mono">{(stage.gameConfig?.rightBase || 2)}kg</text>

                            {/* Dynamically drawing stacking stones and clay pots */}
                            {Array.from({ length: addedStones }).map((_, i) => (
                              <circle key={`st-${i}`} cx={12 + i * 1.5} cy={12 - i * 6} r="4.5" fill="#4b5563" stroke="#1f2937" />
                            ))}

                            {Array.from({ length: addedClays }).map((_, i) => (
                              <polygon key={`cl-${i}`} points={`${-4 - i*1.5},10 ${2 - i*1.5},10 ${i},18 ${-3},18`} fill="#ca8a04" stroke="#854d0e" />
                            ))}
                          </g>
                        </g>
                      </svg>

                      {/* Weight stats readout */}
                      <div className="absolute top-2 right-2 text-[10px] font-mono bg-slate-100 dark:bg-slate-800 border p-2 rounded-lg leading-tight space-y-0.5 opacity-90">
                        <p className="text-amber-700 font-bold">LEFT PAN: {leftPanMass}kg</p>
                        <p className="text-blue-700 font-bold">RIGHT PAN: {rightPanMass}kg</p>
                      </div>
                    </div>
                  );
                })()}

                {/* Weights controller panel */}
                <div className="w-11/12 grid grid-cols-2 gap-4 bg-slate-50 dark:bg-slate-900 border p-3 rounded-2xl">
                  {/* Heavy Stones: 3kg each */}
                  <div className="flex items-center justify-between gap-2 border-r pr-2">
                    <div className="leading-tight">
                      <span className="text-lg">🪨</span>
                      <span className="font-mono text-[9px] block">Stone (3kg)</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => {
                          setAddedStones(prev => Math.max(0, prev - 1));
                          playSynthesizedTone(200, 'triangle');
                        }}
                        className="px-2 py-0.5 rounded bg-slate-200 hover:bg-slate-300 font-bold font-mono text-sm cursor-pointer text-slate-800"
                      >
                        -
                      </button>
                      <span className="font-mono font-bold text-xs w-4 text-center">{addedStones}</span>
                      <button
                        onClick={() => {
                          setAddedStones(prev => {
                            const n = Math.min(4, prev + 1);
                            // Synced auto checker for click options
                            if (stage.interactiveType === 'click-option') {
                              // If they choose direct configurations, help selection
                            }
                            return n;
                          });
                          playSynthesizedTone(280, 'triangle');
                        }}
                        className="px-2 py-0.5 rounded bg-slate-200 hover:bg-slate-300 font-bold font-mono text-sm cursor-pointer text-slate-800"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Light Clay Pots: 1kg each */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="leading-tight">
                      <span className="text-lg">🏺</span>
                      <span className="font-mono text-[9px] block">Clay Pot (1kg)</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => {
                          setAddedClays(prev => Math.max(0, prev - 1));
                          playSynthesizedTone(300, 'sine');
                        }}
                        className="px-2 py-0.5 rounded bg-slate-200 hover:bg-slate-300 font-bold font-mono text-sm cursor-pointer text-slate-800"
                      >
                        -
                      </button>
                      <span className="font-mono font-bold text-xs w-4 text-center">{addedClays}</span>
                      <button
                        onClick={() => {
                          setAddedClays(prev => Math.min(6, prev + 1));
                          playSynthesizedTone(420, 'sine');
                        }}
                        className="px-2 py-0.5 rounded bg-slate-200 hover:bg-slate-300 font-bold font-mono text-sm cursor-pointer text-slate-800"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Core submission or evaluation buttons */}
          <div className="w-full flex justify-end gap-3 pt-3">
            {stage.interactiveType === 'drag-lever' && !hasAnswered && (
              <button
                onClick={evaluateSunDial}
                className="px-6 py-2.5 bg-[#1E4620] dark:bg-[#437A47] hover:bg-[#3C763D] text-white text-xs font-mono font-bold uppercase tracking-wider rounded-xl cursor-pointer"
              >
                Evaluate Shadow Alignment
              </button>
            )}

            {stage.interactiveType === 'balance-scale' && !hasAnswered && (
              <button
                onClick={submitBalance}
                className="px-6 py-2.5 bg-[#8B3A33] hover:opacity-95 text-white text-xs font-mono font-bold uppercase tracking-wider rounded-xl cursor-pointer"
              >
                Lock Scales Equilibrium
              </button>
            )}
          </div>

        </div>

        {/* Dynamic Cognitive Answer Panel & Option Selects (Right 5 Columns) */}
        <div className="md:col-span-5 flex flex-col justify-between p-6 rounded-3xl border border-current/10 bg-current/5 relative">
          
          <div className="space-y-6">
            <div className="space-y-1">
              <span className="font-mono text-[9px] opacity-60 uppercase block">Cognitive Calibration Index</span>
              <h3 className="font-serif text-lg font-serif-heading font-semibold text-skills-end">
                {scenario.cognitiveFocus}
              </h3>
            </div>

            {/* Dynamic Markdown Pedagogic Advice from CLP CMS */}
            {SIMULATION_CMS_MAP[scenario.id] && (
              <div className="bg-[#1E4620]/5 dark:bg-emerald-500/5 border border-[#1E4620]/15 dark:border-emerald-500/10 p-4.5 rounded-2xl text-[11px] leading-relaxed font-light text-current">
                <span className="font-mono text-[8.5px] tracking-widest text-[#2A5D2F] dark:text-emerald-400 font-bold block mb-1.5 uppercase">// PEDAGOGICAL ADVISORY (CMS)</span>
                <div className="markdown-body opacity-90 prose-xs text-inherit space-y-1.5 font-sans">
                  <Markdown>{SIMULATION_CMS_MAP[scenario.id]}</Markdown>
                </div>
              </div>
            )}

            {/* Answer feedback blocks */}
            <AnimatePresence mode="wait">
              {!hasAnswered ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-4"
                >
                  <p className="text-xs font-light opacity-80 leading-relaxed border-l-2 border-current/25 pl-3">
                    Kids aged {profile.age} are designed for experiential discovery. Let them explore the visual canvas, drag levers or listen to nature's clues.
                  </p>

                  {/* Render standard options if interaction matches MCQ */}
                  {stage.options && stage.options.length > 0 && (
                    <div className="space-y-2.5 pt-2">
                      {stage.options.map((opt) => (
                        <button
                          key={opt.id}
                          onClick={() => handleSelectOption(opt)}
                          className="w-full text-left p-3.5 rounded-2xl bg-[#F1F6F1] dark:bg-[#1E2E21] border border-current/10 hover:border-skills-end text-xs transition-all flex justify-between items-center gap-3 cursor-pointer group text-[#112415] dark:text-emerald-100"
                        >
                          <span className="font-medium opacity-100 group-hover:underline leading-relaxed">{opt.text}</span>
                          <span className="font-mono text-[9px] px-2 py-0.5 rounded bg-skills-end/10 text-[#2A5D2F] dark:text-emerald-300 ml-2 flex-shrink-0 font-bold">Pick</span>
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Render instructions if visual dragging simulation */}
                  {stage.interactiveType === 'drag-lever' && (
                    <div className="space-y-3 bg-[#F1F6F1] dark:bg-[#1E2E21] border border-current/10 p-4 rounded-2xl text-xs font-light text-[#112415] dark:text-emerald-100">
                      <p className="font-bold font-sans text-skills-end">Interactive Instructions:</p>
                      <ul className="list-disc pl-4 space-y-1.5 opacity-90 leading-relaxed">
                        <li>Toggle the sunrise-sunset slider to see how solar shadows move.</li>
                        <li>Slide the shadow line until it centers directly with the green, glowing North mossy marker.</li>
                        <li>Click "Evaluate Shadow Alignment" to verify direction.</li>
                      </ul>
                    </div>
                  )}

                  {stage.interactiveType === 'balance-scale' && (
                    <div className="space-y-3 bg-[#F1F6F1] dark:bg-[#1E2E21] border border-current/10 p-4 rounded-2xl text-xs font-light text-[#112415] dark:text-emerald-100">
                      <p className="font-bold font-sans text-skills-end">Leverage Balance Rules:</p>
                      <ul className="list-disc pl-4 space-y-1.5 opacity-90 leading-relaxed">
                        <li>The Golden Jar on Left is 6kg.</li>
                        <li>The right side holds a 2kg Box.</li>
                        <li>Use high-gravity Stones (+3kg) or light Clay pots (+1kg) to balance.</li>
                        <li>Solve: 2kg + what items equals 6kg exactly?</li>
                      </ul>
                    </div>
                  )}

                  {stage.interactiveType === 'tap-sequence' && (
                    <div className="space-y-3 bg-[#F1F6F1] dark:bg-[#1E2E21] border border-current/10 p-4 rounded-2xl text-xs font-light text-[#112415] dark:text-emerald-100">
                      <p className="font-bold font-sans text-[#9C6A28]">Rhythm Sequence Rules:</p>
                      <ul className="list-disc pl-4 space-y-1.5 opacity-90 leading-relaxed">
                        <li>Press the golden lock button to play the sequence: Owl 🦉 &rarr; Frog 🐸 &rarr; Woodpecker 🐦</li>
                        <li>Listen to the difference in volume and frequency.</li>
                        <li>Repeat the bird song dials in the exact same sequence to open!</li>
                      </ul>
                    </div>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="space-y-6"
                >
                  {/* Correct / Incorrect header frame */}
                  <div className={`p-4 rounded-2xl border flex items-start gap-3 ${
                    isCorrect 
                      ? 'bg-emerald-500/10 border-emerald-500/20 text-[#2A5D2F] dark:text-emerald-300' 
                      : 'bg-red-500/10 border-red-500/20 text-red-700 dark:text-red-400'
                  }`}>
                    {isCorrect ? <CheckCircle className="w-5 h-5 flex-shrink-0" /> : <AlertCircle className="w-5 h-5 flex-shrink-0" />}
                    <div className="text-xs space-y-1">
                      <p className="font-bold font-mono tracking-wider uppercase">
                        {isCorrect ? 'SUCCESS! INTUITION CONFIRMED' : 'CALIBRATION INADEQUATE'}
                      </p>
                      <p className="leading-relaxed opacity-90">{feedbackText}</p>
                    </div>
                  </div>

                  {/* Evolution score tracker */}
                  {isCorrect && (
                    <div className="p-4 rounded-2xl border border-current/10 bg-current/5 flex items-center justify-between text-xs font-mono">
                      <span className="opacity-70 flex items-center gap-1">
                        <Award className="w-4 h-4 text-amber-500 animate-bounce" />
                        EVOLUTION BONUS AWARDED:
                      </span>
                      <strong className="text-skills-end font-bold text-sm">+{earnedPoints} GP</strong>
                    </div>
                  )}

                  {/* Reset button if failed */}
                  {!isCorrect && (
                    <button
                      onClick={() => {
                        setHasAnswered(false);
                      }}
                      className="w-full py-3 border border-current/10 rounded-2xl text-[10px] font-mono font-bold tracking-wider hover:bg-current/5 flex items-center justify-center gap-2 cursor-pointer transition-all"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      RETRY SCENE SIMULATION
                    </button>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Bottom command panel */}
          <div className="pt-6 border-t border-current/10 mt-6 flex justify-between items-center">
            <span className="font-mono text-[9px] opacity-50 uppercase">
              CLP Child Diagnostic
            </span>

            {hasAnswered && (
              <button
                onClick={handleProceedNext}
                className="px-5 py-2.5 bg-skills-end text-white text-[10px] font-mono font-bold uppercase tracking-wider rounded-xl hover:opacity-90 flex items-center gap-2 cursor-pointer transition-transform duration-100 active:scale-95"
              >
                <span>{currentStageIdx >= scenario.stages.length - 1 ? 'COMPLETE EVALUATION' : 'PROCEED NEXT'}</span>
                <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              </button>
            )}
          </div>

        </div>

      </div>

    </div>
  );
}
