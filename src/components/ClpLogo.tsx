import React from 'react';

interface ClpLogoProps {
  startColor?: string;
  endColor?: string;
  size?: number;
  className?: string;
  showText?: boolean;
  showSubText?: boolean;
  subText?: string;
}

export default function ClpLogo({
  startColor = '#1D2E4D',
  endColor = '#E65F2B',
  size = 48,
  className = '',
  showText = false,
  showSubText = false,
  subText
}: ClpLogoProps) {
  // Unique gradient ID to prevent collisions when rendering multiple logos
  const gradientId = React.useId().replace(/:/g, '');

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg
        width={size}
        height={size * 0.52}
        viewBox="0 0 100 52"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="transition-all duration-500 hover:scale-105"
      >
        <defs>
          <linearGradient id={`clpGrad-${gradientId}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={startColor} />
            <stop offset="100%" stopColor={endColor} />
          </linearGradient>
          
          {/* Mask to create geometric lines on the left side of the loop */}
          <pattern id={`gridPattern-${gradientId}`} width="6" height="6" patternUnits="userSpaceOnUse">
            <line x1="0" y1="3" x2="6" y2="3" stroke="white" strokeWidth="1" />
            <line x1="3" y1="0" x2="3" y2="6" stroke="white" strokeWidth="1" />
          </pattern>
        </defs>

        {/* LEFT LOBE: GEOMETRIC STRUCTURE - Representing Technology and Digital Velocity */}
        <path
          d="M 50 26 C 36 10, 14 10, 14 26 C 14 42, 36 42, 50 26 Z"
          fill="none"
          stroke={`url(#clpGrad-${gradientId})`}
          strokeWidth="6"
          strokeLinecap="round"
          className="opacity-90"
        />
        {/* Decorative Grid overlay on left loop */}
        <path
          d="M 50 26 C 36 10, 14 10, 14 26 C 14 42, 36 42, 50 26 Z"
          fill="none"
          stroke="url(#gridPattern-mask)"
          strokeWidth="3.5"
          className="mix-blend-overlay opacity-40"
        />
        {/* Geometric dots representing code coordinates on the left side */}
        <circle cx="14" cy="26" r="2.5" fill={startColor} />
        <circle cx="30" cy="15" r="1.5" fill={startColor} className="animate-pulse" />
        <circle cx="30" cy="37" r="1.5" fill={startColor} />

        {/* RIGHT LOBE: ORGANIC SWEEPING BRUSHSTROKE - Representing Biological Flow */}
        <path
          d="M 50 26 C 64 42, 86 42, 86 26 C 86 10, 64 10, 50 26 Z"
          fill="none"
          stroke={`url(#clpGrad-${gradientId})`}
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray="140"
          strokeDashoffset="10"
          className="transition-all duration-500"
          style={{
            strokeLinejoin: 'round',
          }}
        />
        {/* Soft highlight sweeping wave inside the right loop */}
        <path
          d="M 54 29 C 66 40, 82 38, 82 26 C 82 14, 66 12, 52 24"
          fill="none"
          stroke="#FDFBF7"
          strokeWidth="1.5"
          className="opacity-40 mix-blend-overlay stroke-round"
        />

        {/* Central junction anchor representing human harmony */}
        <circle cx="50" cy="26" r="3" fill="#1A1C19" stroke="#FDFBF7" strokeWidth="1.5" />
      </svg>

      {showText && (
        <div className="flex items-center select-none">
          <span className="font-mono text-xl font-bold tracking-widest text-[#1E4620] dark:text-emerald-300">
            CLP
          </span>
          {showSubText && (
            <>
              <div className="w-[1px] h-4 bg-current opacity-30 mx-1.5" />
              <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[#2A5D2F] dark:text-emerald-300 font-mono text-[8.5px] font-bold uppercase tracking-wider whitespace-nowrap animate-pulse">
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-emerald-500 dark:text-emerald-400"
                >
                  {/* Precise vector dynamic heartbeat ECG pulsewave path */}
                  <path d="M3 12h3l3-7 4 14 3-11 2 4h4" />
                </svg>
                <span>{subText || "KIDS PULSE IQ"}</span>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
