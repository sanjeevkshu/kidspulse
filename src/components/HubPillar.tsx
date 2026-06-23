import { useState } from 'react';
import { motion } from 'motion/react';
import { Copy, Check, Terminal, Play, RotateCcw, Laptop, BookOpen, Layers, CheckCircle } from 'lucide-react';
import { FONT_PAIRINGS } from '../types';

interface HubPillarProps {
  isDark: boolean;
}

export default function HubPillar({ isDark }: HubPillarProps) {
  // Current values in the real-time token playground
  const [tokens, setTokens] = useState({
    bgPrimary: isDark ? '#121315' : '#FDFBF7',
    bgSecondary: isDark ? '#202326' : '#EAE3D2',
    textPrimary: isDark ? '#FDFBF7' : '#1A1C19',
    techStart: '#1D2E4D',
    techEnd: '#4A6FA5',
    healthStart: '#1E4620',
    healthEnd: '#437A47',
    skillsStart: '#8B3A33',
    skillsEnd: '#C55B4B',
  });

  const [copied, setCopied] = useState(false);
  const [selectedFont, setSelectedFont] = useState(0);

  // Storybook state simulation
  const [isBtnHovered, setIsBtnHovered] = useState(false);
  const [isBtnPressed, setIsBtnPressed] = useState(false);
  const [isBtnDisabled, setIsBtnDisabled] = useState(false);

  const designTokensJson = JSON.stringify({
    "clp": {
      "color": {
        "background": {
          "primary": { "value": tokens.bgPrimary, "type": "color" },
          "secondary": { "value": tokens.bgSecondary, "type": "color" }
        },
        "text": {
          "primary": { "value": tokens.textPrimary, "type": "color" }
        },
        "discipline": {
          "tech": {
            "start": { "value": tokens.techStart, "type": "color" },
            "end": { "value": tokens.techEnd, "type": "color" }
          },
          "health": {
            "start": { "value": tokens.healthStart, "type": "color" },
            "end": { "value": tokens.healthEnd, "type": "color" }
          },
          "skills": {
            "start": { "value": tokens.skillsStart, "type": "color" },
            "end": { "value": tokens.skillsEnd, "type": "color" }
          }
        }
      },
      "typography": {
        "family": {
          "heading": { "value": FONT_PAIRINGS[selectedFont].heading, "type": "fontFamilies" },
          "body": { "value": FONT_PAIRINGS[selectedFont].body, "type": "fontFamilies" }
        }
      }
    }
  }, null, 2);

  const handleCopy = () => {
    navigator.clipboard.writeText(designTokensJson);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    setTokens({
      bgPrimary: isDark ? '#121315' : '#FDFBF7',
      bgSecondary: isDark ? '#202326' : '#EAE3D2',
      textPrimary: isDark ? '#FDFBF7' : '#1A1C19',
      techStart: '#1D2E4D',
      techEnd: '#4A6FA5',
      healthStart: '#1E4620',
      healthEnd: '#437A47',
      skillsStart: '#8B3A33',
      skillsEnd: '#C55B4B',
    });
    setSelectedFont(0);
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-6 py-12 space-y-16">
      
      {/* Intro Header */}
      <div className="space-y-4 text-center max-w-2xl mx-auto">
        <span className="font-mono text-xs uppercase px-3 py-1 bg-tech-start/10 text-[#4A6FA5] font-semibold rounded-full">
          Developer &amp; Designer Central
        </span>
        <h1 className="font-serif text-4xl md:text-5xl tracking-tight font-serif-heading">
          The Design as Code Portal
        </h1>
        <p className="font-light opacity-80 text-sm">
          A truly decoupled, headless style hub where design decisions in Figma flow as atomic JSON tokens through GitHub Style Dictionary straight to Storybook containers and production builds.
        </p>
      </div>

      {/* Bento Grid: Tokens Live Playground */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Token Controllers Panel (Left, span 5) */}
        <div className="lg:col-span-5 border border-current/10 bg-current/5 rounded-3xl p-6 md:p-8 space-y-6 flex flex-col justify-between">
          <div className="space-y-6">
            <div className="flex justify-between items-center pb-4 border-b border-current/10">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-[#4A6FA5]" />
                <span className="font-mono text-xs uppercase tracking-wider font-bold">Token Adjustments</span>
              </div>
              <button
                onClick={handleReset}
                className="p-1 px-2.5 rounded border border-current/10 hover:bg-current/10 text-[10px] font-mono flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                Reset
              </button>
            </div>

            {/* Canvas Colors */}
            <div className="space-y-3">
              <span className="text-xs font-mono font-bold uppercase opacity-60">1. Global Canvas Tokens</span>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-mono opacity-80">Bg Primary</label>
                  <div className="flex items-center gap-2 p-1.5 rounded-lg bg-current/5 border border-current/10">
                    <input
                      type="color"
                      value={tokens.bgPrimary}
                      onChange={(e) => setTokens({ ...tokens, bgPrimary: e.target.value })}
                      className="w-6 h-6 rounded cursor-pointer border-0 bg-transparent"
                    />
                    <span className="font-mono text-[10px] uppercase">{tokens.bgPrimary}</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-mono opacity-80">Bg Secondary</label>
                  <div className="flex items-center gap-2 p-1.5 rounded-lg bg-current/5 border border-current/10">
                    <input
                      type="color"
                      value={tokens.bgSecondary}
                      onChange={(e) => setTokens({ ...tokens, bgSecondary: e.target.value })}
                      className="w-6 h-6 rounded cursor-pointer border-0 bg-transparent"
                    />
                    <span className="font-mono text-[10px] uppercase">{tokens.bgSecondary}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono opacity-80">Text Primary</label>
                <div className="flex items-center gap-2 p-1.5 rounded-lg bg-current/5 border border-current/10">
                  <input
                    type="color"
                    value={tokens.textPrimary}
                    onChange={(e) => setTokens({ ...tokens, textPrimary: e.target.value })}
                    className="w-6 h-6 rounded cursor-pointer border-0 bg-transparent"
                  />
                  <span className="font-mono text-[10px] uppercase">{tokens.textPrimary}</span>
                </div>
              </div>
            </div>

            {/* Discipline Colors */}
            <div className="space-y-3">
              <span className="text-xs font-mono font-bold uppercase opacity-60">2. Earth Gradient Tokens</span>
              
              <div className="space-y-2">
                <label className="text-[10px] font-mono uppercase tracking-wider block opacity-75">Technology &amp; AI</label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="color"
                    value={tokens.techStart}
                    onChange={(e) => setTokens({ ...tokens, techStart: e.target.value })}
                    className="w-full h-8 rounded cursor-pointer border-0 p-0"
                  />
                  <input
                    type="color"
                    value={tokens.techEnd}
                    onChange={(e) => setTokens({ ...tokens, techEnd: e.target.value })}
                    className="w-full h-8 rounded cursor-pointer border-0 p-0"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-mono uppercase tracking-wider block opacity-75">Health &amp; Bio</label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="color"
                    value={tokens.healthStart}
                    onChange={(e) => setTokens({ ...tokens, healthStart: e.target.value })}
                    className="w-full h-8 rounded cursor-pointer border-0 p-0"
                  />
                  <input
                    type="color"
                    value={tokens.healthEnd}
                    onChange={(e) => setTokens({ ...tokens, healthEnd: e.target.value })}
                    className="w-full h-8 rounded cursor-pointer border-0 p-0"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-mono uppercase tracking-wider block opacity-75">Future Skills</label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="color"
                    value={tokens.skillsStart}
                    onChange={(e) => setTokens({ ...tokens, skillsStart: e.target.value })}
                    className="w-full h-8 rounded cursor-pointer border-0 p-0"
                  />
                  <input
                    type="color"
                    value={tokens.skillsEnd}
                    onChange={(e) => setTokens({ ...tokens, skillsEnd: e.target.value })}
                    className="w-full h-8 rounded cursor-pointer border-0 p-0"
                  />
                </div>
              </div>
            </div>

            {/* Typography pairings */}
            <div className="space-y-2">
              <span className="text-xs font-mono font-bold uppercase opacity-60 block">3. Typography Lockups</span>
              <div className="space-y-1.5">
                {FONT_PAIRINGS.map((pair, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedFont(idx)}
                    className={`w-full text-left p-2.5 rounded-lg border text-xs flex flex-col gap-0.5 cursor-pointer transition-all ${
                      selectedFont === idx
                        ? 'border-skills-end bg-skills-end/5 text-current shadow-sm'
                        : 'border-current/10 bg-transparent hover:bg-current/5'
                    }`}
                  >
                    <span className="font-bold">{pair.name}</span>
                    <span className="opacity-70 text-[10px]">{pair.desc}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
          
          <div className="pt-4 border-t border-current/10 font-mono text-[9px] opacity-50 space-y-1">
            <p>COMPLIANCE ENFORCER: TECHNICAL UNIVERSALITY</p>
            <p>CONTRAST EVAL LEVEL: WCAG AA 4.5:1 SECURE</p>
          </div>
        </div>

        {/* Live Playground Showcase Container (Right, span 7) */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          
          {/* Real-time UI Sandbox container */}
          <div
            style={{
              backgroundColor: tokens.bgPrimary,
              color: tokens.textPrimary,
              fontFamily: FONT_PAIRINGS[selectedFont].body === 'JetBrains Mono' ? 'var(--font-mono)' : 'var(--font-sans)',
            }}
            className="flex-1 rounded-3xl border border-current/10 p-6 md:p-8 space-y-6 shadow-xl transition-all duration-300 min-h-[400px]"
          >
            <div className="flex justify-between items-center opacity-80 border-b border-current/10 pb-4">
              <span className="font-mono text-xs tracking-widest uppercase">Live UI Showcase Sandbox</span>
              <Laptop className="w-4 h-4" />
            </div>

            {/* Dynamic Headlines styled with active typography tokens */}
            <div className="space-y-2">
              <p className="text-[10px] font-mono uppercase opacity-50 block">Header Typography Preview</p>
              <h2
                style={{
                  fontFamily: FONT_PAIRINGS[selectedFont].heading === 'Playfair Display' ? 'var(--font-serif)' : 'Georgia',
                  fontWeight: 600
                }}
                className="text-3xl md:text-4xl tracking-tight leading-tight"
              >
                Grounded Earth Evolution
              </h2>
              <p className="text-sm font-light opacity-80 max-w-md">
                This area dynamically models how your website layout refines itself based on the design tokens configured on the left panel.
              </p>
            </div>

            {/* Simulated interactive components with token values */}
            <div className="space-y-4 pt-4">
              <p className="text-[10px] font-mono uppercase opacity-50 block">Atomic Element Playground</p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* 1. Technical Button */}
                <div
                  style={{ backgroundColor: tokens.bgSecondary }}
                  className="p-4 rounded-xl border border-current/10 space-y-3"
                >
                  <span className="text-[10px] font-mono uppercase opacity-50">CLP Primary Buttons</span>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <button
                      className="px-4 py-2 text-xs font-semibold rounded-full bg-brand-light-text text-brand-light-primary dark:bg-brand-dark-text dark:text-brand-dark-primary shadow transition-transform active:scale-95 cursor-pointer hover:opacity-90"
                      style={{
                        backgroundColor: tokens.textPrimary,
                        color: tokens.bgPrimary,
                      }}
                    >
                      Default Code
                    </button>
                    <button
                      disabled
                      className="px-4 py-2 text-xs font-semibold rounded-full bg-current/20 text-current opacity-30 cursor-not-allowed text-[10px]"
                    >
                      Disabled Style
                    </button>
                  </div>
                </div>

                {/* 2. Decoupled Color Badges */}
                <div
                  style={{ backgroundColor: tokens.bgSecondary }}
                  className="p-4 rounded-xl border border-current/10 space-y-3"
                >
                  <span className="text-[10px] font-mono uppercase opacity-50">Sub-Brand Badges</span>
                  <div className="flex flex-wrap gap-2 pt-1">
                    <span
                      style={{
                        background: `linear-gradient(135deg, ${tokens.techStart}, ${tokens.techEnd})`
                      }}
                      className="text-[9px] font-mono uppercase font-bold tracking-widest text-white px-3 py-1 rounded-full shadow"
                    >
                      CLP Tech
                    </span>
                    <span
                      style={{
                        background: `linear-gradient(135deg, ${tokens.healthStart}, ${tokens.healthEnd})`
                      }}
                      className="text-[9px] font-mono uppercase font-bold tracking-widest text-white px-3 py-1 rounded-full shadow"
                    >
                      CLP Bio
                    </span>
                    <span
                      style={{
                        background: `linear-gradient(135deg, ${tokens.skillsStart}, ${tokens.skillsEnd})`
                      }}
                      className="text-[9px] font-mono uppercase font-bold tracking-widest text-white px-3 py-1 rounded-full shadow"
                    >
                      CLP Craft
                    </span>
                  </div>
                </div>

              </div>

              {/* Dynamic Interactive Card mimicking a content piece */}
              <div
                style={{
                  background: `linear-gradient(135deg, ${tokens.techStart}15, ${tokens.skillsStart}15)`,
                  borderColor: tokens.bgSecondary
                }}
                className="p-5 rounded-2xl border-2 space-y-3"
              >
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-ping" />
                  <span className="font-mono text-[9px] uppercase tracking-widest font-bold text-skills-end">
                    Connected Node active
                  </span>
                </div>
                <h4 className="font-serif text-lg font-serif-heading">The Atmospheric Gradient Test</h4>
                <p className="text-xs opacity-75 leading-relaxed font-light">
                  A hybrid code-block simulation. This custom notification block displays colors mixed via design variables. Drag the color pins on the left and see it pulse!
                </p>
              </div>

            </div>
          </div>

          {/* Interactive Action: Storybook Preview Tab */}
          <div className="border border-current/10 bg-current/5 rounded-3xl p-6 space-y-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-skills-end" />
                <span className="font-mono text-xs uppercase tracking-wider font-bold">Atomic Storybook Code Block</span>
              </div>
              <button
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 p-1 px-3 text-xs bg-current/5 border border-current/10 hover:bg-current/10 rounded-full cursor-pointer font-mono"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? 'Copied' : 'Copy JSON'}
              </button>
            </div>
            
            <p className="text-xs opacity-80 font-light">
              This compiled output represents the valid design tokens which are ingested straight by Style Dictionary for React, iOS and Android compilers.
            </p>

            <div className="relative">
              <div className="absolute top-3 right-3 px-2 py-0.5 rounded bg-black/40 text-white font-mono text-[8px] uppercase tracking-wider">
                StyleDictionary.json
              </div>
              <pre className="p-4 rounded-xl bg-neutral-900 border border-white/10 text-emerald-400 font-mono text-xs overflow-x-auto max-h-48 scrollbar">
                <code>{designTokensJson}</code>
              </pre>
            </div>
          </div>

        </div>
      </div>

      {/* Advisory Matrix for future disciplines */}
      <div className="space-y-6 pt-8 border-t border-current/10">
        <h3 className="font-serif text-2xl font-serif-heading flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-skills-end" />
          Sub-Brand Advisory Guidelines
        </h3>
        <p className="font-light opacity-80 text-sm max-w-xl">
          Guidelines for brand extensions. For any upcoming branch representing Continuous Learning Progressive, follow these contrast ratios and semantic requirements:
        </p>

        <div className="overflow-x-auto rounded-2xl border border-current/10 bg-current/5">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-current/10 text-[10px] font-mono uppercase tracking-wider opacity-60 bg-current/5">
                <th className="p-4">Discipline Title</th>
                <th className="p-4">Earth Color Palette</th>
                <th className="p-4">Semantic Profile</th>
                <th className="p-4">Technical Universality Guidelines</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-current/10 font-sans">
              
              <tr>
                <td className="p-4 font-bold flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-gradient-to-r from-[#1D2E4D] to-[#4A6FA5]" />
                  Technology &amp; AI
                </td>
                <td className="p-4 font-mono">Deep Ocean Navy &amp; Slate (#1D2E4D)</td>
                <td className="p-4 opacity-80">Depth, logic, database infrastructure, and unlimited scale.</td>
                <td className="p-4 text-[11px] text-sky-600 dark:text-sky-400 font-semibold">Strict 4.5:1 ratio enforced against white core text.</td>
              </tr>

              <tr>
                <td className="p-4 font-bold flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-gradient-to-r from-[#1E4620] to-[#437A47]" />
                  Health &amp; Bio
                </td>
                <td className="p-4 font-mono">Rich Forest Green &amp; Moss (#1E4620)</td>
                <td className="p-4 opacity-80">Organic cells, biological CADENCE, pine flora, ecological silence.</td>
                <td className="p-4 text-[11px] text-green-600 dark:text-green-400 font-semibold">Avoid neon lime hues; strictly apply deep, high-shadow pine hase.</td>
              </tr>

              <tr>
                <td className="p-4 font-bold flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-gradient-to-r from-[#8B3A33] to-[#C55B4B]" />
                  Future Skills
                </td>
                <td className="p-4 font-mono">Terracotta Red &amp; Clay (#8B3A33)</td>
                <td className="p-4 opacity-80">Physical carpentry, hardware, building tools, carbon earth.</td>
                <td className="p-4 text-[11px] text-amber-600 dark:text-amber-400 font-semibold">Calibrate and test for red-green color blindness safety (protanopia).</td>
              </tr>

              <tr>
                <td className="p-4 font-bold flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-gradient-to-r from-[#9C6A28] to-[#C58B3B]" />
                  Arts &amp; Philosophy
                </td>
                <td className="p-4 font-mono">Sunset Ochre &amp; Gold (#9C6A28)</td>
                <td className="p-4 opacity-80">Human sentience, sketching, poetry, handwriting, and philosophy.</td>
                <td className="p-4 text-[11px] text-yellow-600 dark:text-yellow-400 font-semibold">Darken ochre hues specifically when utilizing light-mode canvases.</td>
              </tr>

            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
