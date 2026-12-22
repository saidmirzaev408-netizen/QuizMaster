/**
 * QuizMasterIcon Component
 * Vector recreation of the glowing neon-purple squircle icon with:
 * - Bold white '?'
 * - Golden Graduation Cap + hanging tassel on top
 * - Sweeping golden orbit swoosh & golden sparkle stars
 */
export function QuizMasterIcon({ className = 'w-10 h-10' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 160 160"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="qm-neon-bg" cx="35%" cy="25%" r="85%">
          <stop offset="0%" stopColor="#3B1578" />
          <stop offset="52%" stopColor="#170936" />
          <stop offset="100%" stopColor="#090417" />
        </radialGradient>
        <linearGradient id="qm-rim-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#C084FC" />
          <stop offset="50%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#6D28D9" />
        </linearGradient>
        <linearGradient id="qm-gold-grad" x1="20%" y1="15%" x2="85%" y2="85%">
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="45%" stopColor="#FBBF24" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
        <linearGradient id="qm-swoosh-grad" x1="0%" y1="80%" x2="100%" y2="20%">
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="55%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#FEF08A" />
        </linearGradient>
        <linearGradient id="qm-qmark-grad" x1="50%" y1="30%" x2="50%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#CBD5E1" />
        </linearGradient>
      </defs>

      {/* Deep Cosmic Squircle with Neon Purple Rim */}
      <rect
        x="6"
        y="6"
        width="148"
        height="148"
        rx="36"
        fill="url(#qm-neon-bg)"
        stroke="url(#qm-rim-grad)"
        strokeWidth="5.5"
      />
      {/* Subtle Inner Purple Highlight */}
      <rect
        x="11"
        y="11"
        width="138"
        height="138"
        rx="32"
        stroke="#E9D5FF"
        strokeOpacity="0.22"
        strokeWidth="1.5"
      />

      {/* Back Part of Golden Orbit Swoosh */}
      <path
        d="M110 66 C134 66, 140 80, 125 95"
        stroke="url(#qm-swoosh-grad)"
        strokeWidth="6"
        strokeLinecap="round"
        opacity="0.85"
      />

      {/* Bold Glossy White Question Mark */}
      <path
        d="M59 83 C59 61, 104 61, 104 82 C104 96, 81 98, 81 113"
        stroke="url(#qm-qmark-grad)"
        strokeWidth="17"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="81" cy="134" r="9.5" fill="url(#qm-qmark-grad)" />

      {/* Front Part of Sweeping Golden Orbit Swoosh */}
      <path
        d="M126 94 C104 116, 48 134, 34 128 C25 124, 36 111, 56 104"
        stroke="url(#qm-swoosh-grad)"
        strokeWidth="7.5"
        strokeLinecap="round"
      />

      {/* Golden Graduation Cap on top of '?' */}
      {/* Cap Base Crown */}
      <path
        d="M56 54 C66 47, 94 47, 104 54 L100 66 C88 60, 72 60, 60 66 Z"
        fill="url(#qm-gold-grad)"
        stroke="#B45309"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Cap Diamond Top Board */}
      <path
        d="M80 23 L125 43 L80 57 L35 43 Z"
        fill="url(#qm-gold-grad)"
        stroke="#FEF3C7"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Hanging Golden Tassel on Left */}
      <path
        d="M39 45 L39 67"
        stroke="#FBBF24"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <circle cx="39" cy="68" r="3.5" fill="#FDE047" />
      <path
        d="M35 71 L43 71 L45 84 L33 84 Z"
        fill="url(#qm-gold-grad)"
      />

      {/* Golden 4-Point Sparkle Stars */}
      <path
        d="M35 96 L38 103 L45 106 L38 109 L35 116 L32 109 L25 106 L32 103 Z"
        fill="#FDE047"
      />
      <path
        d="M121 117 L123.5 122.5 L129 125 L123.5 127.5 L121 133 L118.5 127.5 L113 125 L118.5 122.5 Z"
        fill="#FBBF24"
      />
    </svg>
  );
}

/**
 * BrandLogo Component
 * Full QuizMaster AI brand lockup matching the uploaded logo image:
 * Neon-Purple Squircle icon + "Quiz" (white) + "Master" (gold gradient) + purple "AI" badge.
 */
export default function BrandLogo({ language = 'uz' }) {
  const tagline =
    language === 'ru'
      ? 'Умные тесты с ИИ-наставником'
      : language === 'en'
      ? 'Smart Quiz Management with AI Automation'
      : 'AI yordamida aqlli test platformasi';

  return (
    <span className="inline-flex items-center gap-2.5 sm:gap-3 select-none">
      <QuizMasterIcon className="w-10 h-10 sm:w-11 sm:h-11 shrink-0 drop-shadow-[0_0_12px_rgba(168,85,247,0.5)] group-hover:scale-105 transition-transform duration-200" />

      <span className="flex flex-col leading-none">
        <span className="text-lg sm:text-[22px] font-extrabold tracking-tight flex items-center gap-1.5">
          <span>
            <span className="text-white">Quiz</span>
            <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-amber-500 bg-clip-text text-transparent">
              Master
            </span>
          </span>
          <span className="px-1.5 py-0.5 rounded-md bg-gradient-to-br from-violet-500 to-purple-700 text-white text-[10px] sm:text-xs font-extrabold border border-purple-300/40 shadow-[0_0_10px_rgba(139,92,246,0.55)]">
            AI
          </span>
        </span>
        <span className="hidden xs:block sm:block text-[9px] font-medium tracking-wide text-slate-300 mt-1">
          {tagline}
        </span>
      </span>
    </span>
  );
}
