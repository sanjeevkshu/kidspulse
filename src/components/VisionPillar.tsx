import { motion } from 'motion/react';
import { ArrowDown, Cpu, ShieldAlert, Heart, Hammer, Sparkles } from 'lucide-react';

interface VisionPillarProps {
  onStartDiagnostic: () => void;
  isDark: boolean;
}

export default function VisionPillar({ onStartDiagnostic, isDark }: VisionPillarProps) {
  return (
    <div className="relative w-full max-w-5xl mx-auto px-6 py-12 md:py-20">
      {/* Cinematic Hero Header */}
      <div className="flex flex-col items-center text-center space-y-6 md:space-y-8 mb-20 md:mb-32">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="inline-block px-4 py-1.5 rounded-full border border-current/10 font-mono text-xs tracking-widest uppercase opacity-75 backdrop-blur-sm"
        >
          Introductory Manifesto
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.8 }}
          className="font-serif text-5xl md:text-7xl lg:text-8xl tracking-tight leading-tight max-w-4xl font-serif-heading"
        >
          The Rhythm of <br />
          <span className="italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-tech-end to-skills-end animate-pulse-slow">
            Human Evolution
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-lg md:text-xl max-w-2xl font-light opacity-80 leading-relaxed font-sans"
        >
          Addressing the metabolic rift between rapid technological velocity and our core biological roots. A framework for scalable progress, anchored in timeless human values.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="flex flex-col sm:flex-row items-center gap-4 pt-6"
        >
          <button
            onClick={onStartDiagnostic}
            className="group relative px-8 py-4 bg-brand-light-text text-brand-light-primary dark:bg-brand-dark-text dark:text-brand-dark-primary rounded-full overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 font-medium tracking-wide"
          >
            <span className="relative z-10 flex items-center gap-2">
              Begin Your Horizon Diagnostic
              <Sparkles className="w-4 h-4 text-skills-end transition-transform group-hover:rotate-12" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-skills-start to-tech-start opacity-0 group-hover:opacity-15 transition-opacity duration-300" />
          </button>
          
          <a
            href="#rift"
            className="flex items-center gap-2 px-6 py-4 rounded-full border border-current/10 hover:bg-current/5 transition-all duration-300 font-mono text-xs uppercase tracking-wider"
          >
            Read Philosophy
            <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
          </a>
        </motion.div>
      </div>

      {/* Act I: The Metabolic Rift Section */}
      <section id="rift" className="scroll-mt-24 mb-24 md:mb-40">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 items-start">
          <div className="md:col-span-5 space-y-4">
            <span className="font-mono text-xs uppercase tracking-widest text-skills-end font-semibold">
              The Fundamental Problem
            </span>
            <h2 className="font-serif text-4xl md:text-5xl tracking-tight font-serif-heading">
              The Metabolic Rift
            </h2>
            <p className="text-sm font-mono opacity-60">
              COGNITIVE FREQUENCY OVERLOAD
            </p>
          </div>
          
          <div className="md:col-span-7 space-y-6 font-sans text-md md:text-lg leading-relaxed font-light opacity-90">
            <p>
              Humans evolved over millions of years at a biological cadence governed by the rising sun, seasonal transitions, and physical contact with tactile matter. Our cognition is deeply embodied—we think with our hands, our muscles, and our physical environment.
            </p>
            <p className="border-l-2 border-skills-start pl-4 py-1 italic font-serif">
              "We are running 21st-century technological systems, utilizing million-year-old biological bodies, with the attention spans of a dopamine-starved algorithm."
            </p>
            <p>
              The rift occurs because technology scales exponentially, while human biology remains locked in organic, generational time. As AI systems take over creative and analytical cycles, we risk losing our foundational craft, our sensory connection, and the natural rhythm of human presence.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Demonstration: The Tug of War */}
      <section className="mb-24 md:mb-40 px-6 py-8 md:px-12 md:py-16 rounded-3xl bg-current/5 backdrop-blur-md relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-skills-start/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-tech-start/5 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-3xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <span className="font-mono text-xs uppercase tracking-widest opacity-60">Interactive Balance Simulator</span>
            <h3 className="font-serif text-3xl md:text-4xl font-serif-heading">Tactile Craft vs. Infinite Pixels</h3>
            <p className="text-sm opacity-70">Slide to visually explore how cognitive focus alters between the biological and artificial.</p>
          </div>

          {/* Interactive Split-Screen Preview based on sliding balance */}
          <div className="relative w-full aspect-[16/9] md:aspect-[2.4] rounded-2xl overflow-hidden shadow-2xl bg-neutral-900 border border-white/5">
            {/* Left side: Analog (Grounded Warm Sandstone) */}
            <div className="absolute inset-0 bg-[#EAE3D2] flex flex-col justify-center items-start p-6 md:p-12 text-[#1A1C19]">
              <div className="max-w-xs space-y-3">
                <span className="font-mono text-xs uppercase tracking-widest text-amber-800 font-bold">Nature & Physics</span>
                <p className="font-serif text-xl md:text-2xl font-semibold leading-tight">Embodied Physicality</p>
                <p className="text-xs md:text-sm opacity-80">Heavy linen, wood carvings, mechanical clocks, natural light, and biological stillness.</p>
                <div className="h-0.5 w-12 bg-amber-800 opacity-60" />
                <span className="font-mono text-[10px] opacity-60">CADENCE: 1.0Hz</span>
              </div>
            </div>

            {/* Right side: Digital (Sleek tech cyber space) */}
            <motion.div
              style={{ width: '50%' }}
              className="absolute inset-y-0 right-0 bg-[#121315] border-l border-white/10 flex flex-col justify-center items-end p-6 md:p-12 text-[#FDFBF7] text-right overflow-hidden shadow-2xl"
              animate={{ width: '50%' }}
              id="sliderHighlightWidth"
            >
              <div className="max-w-xs space-y-3 select-none">
                <span className="font-mono text-xs uppercase tracking-widest text-sky-400 font-bold">Silicon & Speed</span>
                <p className="font-serif text-xl md:text-2xl font-semibold leading-tight">Digital Velocity</p>
                <p className="text-xs md:text-sm opacity-80 font-light">Cloud nodes, 120Hz refresh rates, algorithmic prediction feeds, and zero latency.</p>
                <div className="h-0.5 w-12 bg-sky-400 opacity-60 ml-auto" />
                <span className="font-mono text-[10px] opacity-60">CADENCE: 120Hz+</span>
              </div>
            </motion.div>

            {/* Drag Handle Indicator */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 opacity-60 pointer-events-none">
              <span className="font-mono text-[9px] uppercase tracking-wider text-black bg-[#EAE3D2]/80 px-2 py-0.5 rounded-l">Analog</span>
              <div className="w-1 h-12 bg-skills-end rounded-full" />
              <span className="font-mono text-[9px] uppercase tracking-wider text-white bg-black/80 px-2 py-0.5 rounded-r">Digital</span>
            </div>
          </div>

          <div className="flex flex-col space-y-3">
            <label className="font-mono text-xs flex justify-between items-center opacity-80">
              <span>Rhythm Equilibrium Ratio</span>
              <span className="font-mono-data font-bold tracking-widest" id="eqPercent">50 / 50</span>
            </label>
            <input
              type="range"
              min="0"
              max="100"
              defaultValue="50"
              className="w-full h-1 bg-current/10 rounded-lg appearance-none cursor-pointer accent-skills-end transition-all focus:outline-none"
              onChange={(e) => {
                const val = e.target.value;
                const rightDiv = document.getElementById('sliderHighlightWidth');
                const textPercent = document.getElementById('eqPercent');
                if (rightDiv) {
                  rightDiv.style.width = `${100 - parseInt(val)}%`;
                }
                if (textPercent) {
                  textPercent.innerText = `${val} / ${100 - parseInt(val)}`;
                }
              }}
            />
            <div className="flex justify-between font-mono text-[10px] opacity-50">
              <span>100% EMBODIED CADENCE</span>
              <span>100% ARTIFICIAL COGNITION</span>
            </div>
          </div>
        </div>
      </section>

      {/* The 4 Architectural Pillars under the Umbrella */}
      <section className="mb-24 md:mb-40">
        <div className="text-center space-y-4 mb-16">
          <span className="font-mono text-xs uppercase tracking-widest text-[#4A6FA5] font-semibold">The System Profile</span>
          <h2 className="font-serif text-4xl md:text-5xl tracking-tight font-serif-heading">The Four Core Disciplines</h2>
          <p className="text-md font-sans max-w-xl mx-auto opacity-70">
            How CLP organizes human sustainable evolution. Supported by Technical Universality contrast criteria to remain universally legible.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 1: Technology & AI */}
          <div className="p-8 rounded-3xl border border-current/10 bg-current/5 space-y-6 flex flex-col justify-between hover:border-[#4A6FA5]/40 transition-all duration-300">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#1D2E4D] to-[#4A6FA5] flex items-center justify-center text-white">
                <Cpu className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-2xl font-serif-heading">Technology &amp; Artificial Intelligence</h3>
              <p className="text-sm font-light opacity-80">
                Building highly scalable AI ecosystems, tools, and developer channels that complement rather than replace cognitive human capacity. This represents depth, logic, and pure engineering integrity.
              </p>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-current/10">
              <span className="font-mono text-xs uppercase tracking-wider opacity-60">Color Hex Spectrum</span>
              <span className="font-mono text-xs px-3 py-1 bg-[#1D2E4D] text-white rounded font-bold">#1D2E4D → #4A6FA5</span>
            </div>
          </div>

          {/* Card 2: Health & Bio */}
          <div className="p-8 rounded-3xl border border-current/10 bg-current/5 space-y-6 flex flex-col justify-between hover:border-[#437A47]/40 transition-all duration-300">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#1E4620] to-[#437A47] flex items-center justify-center text-white">
                <Heart className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-2xl font-serif-heading">Health &amp; Biological Integrity</h3>
              <p className="text-sm font-light opacity-80">
                Preserving biological rhythms, endocrine health, deep sleep, and eye-health guidelines against retinal light fatigue. Grounded in organic forests, and rich biological silence.
              </p>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-current/10">
              <span className="font-mono text-xs uppercase tracking-wider opacity-60">Color Hex Spectrum</span>
              <span className="font-mono text-xs px-3 py-1 bg-[#1E4620] text-white rounded font-bold">#1E4620 → #437A47</span>
            </div>
          </div>

          {/* Card 3: Future Skills */}
          <div className="p-8 rounded-3xl border border-current/10 bg-current/5 space-y-6 flex flex-col justify-between hover:border-[#C55B4B]/40 transition-all duration-300">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#8B3A33] to-[#C55B4B] flex items-center justify-center text-white">
                <Hammer className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-2xl font-serif-heading">Future &amp; Physical Craft Skills</h3>
              <p className="text-sm font-light opacity-80">
                Nurturing manual coordination, hardware interaction, gardening, physical machinery mechanics, and hand-to-medium workflows. Countering cognitive atrophy by maintaining tactile physical control.
              </p>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-current/10">
              <span className="font-mono text-xs uppercase tracking-wider opacity-60">Color Hex Spectrum</span>
              <span className="font-mono text-xs px-3 py-1 bg-[#8B3A33] text-white rounded font-bold">#8B3A33 → #C55B4B</span>
            </div>
          </div>

          {/* Card 4: Arts & Humanity */}
          <div className="p-8 rounded-3xl border border-current/10 bg-current/5 space-y-6 flex flex-col justify-between hover:border-[#C58B3B]/40 transition-all duration-300">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#9C6A28] to-[#C58B3B] flex items-center justify-center text-white">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="font-serif text-2xl font-serif-heading">Arts, Letters &amp; Philosophy</h3>
              <p className="text-sm font-light opacity-80">
                Advocating manual letters, drawing, poetry, and analog photography as critical expressions of human sentience that bypass algorithmic filters. Bridging digital systems with physical poetry.
              </p>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-current/10">
              <span className="font-mono text-xs uppercase tracking-wider opacity-60">Color Hex Spectrum</span>
              <span className="font-mono text-xs px-3 py-1 bg-[#9C6A28] text-white rounded font-bold">#9C6A28 → #C58B3B</span>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="text-center space-y-6 max-w-2xl mx-auto py-12 border-t border-current/10">
        <h3 className="font-serif text-3xl font-serif-heading">Ready to Discover Your Genetic Position?</h3>
        <p className="font-light opacity-80 text-sm">
          Run your self-diagnostic profiling tool. Based on 9 lighthearted daily lifestyle options, our biological visualizers will paint your customized Horizon Poster in real time.
        </p>
        <button
          onClick={onStartDiagnostic}
          className="px-8 py-3.5 bg-skills-end hover:bg-skills-start text-white font-medium rounded-full cursor-pointer shadow transition-all duration-300 transform hover:-translate-y-1"
        >
          Diagnose Your Rhythm Spectrum
        </button>
      </section>
    </div>
  );
}
