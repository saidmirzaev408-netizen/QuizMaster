/**
 * QuizMasterIcon Component
 * Vector recreation of the purple-to-cyan squircle icon with the golden 3-pearl crown and white '?'.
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
        <linearGradient id="qm-logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#7B3FF2" />
          <stop offset="52%" stopColor="#4485EC" />
          <stop offset="100%" stopColor="#0FC5E8" />
        </linearGradient>
      </defs>

      {/* Rounded Squircle Background */}
      <rect x="4" y="4" width="152" height="152" rx="38" fill="url(#qm-logo-grad)" />

      {/* Golden Crown + 3 Pearls */}
      <path
        d="M39 56 L52 34 L80 50 L108 34 L121 56 Z"
        fill="#FCE068"
        stroke="#FCE068"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <circle cx="52" cy="33" r="6.5" fill="#FCE068" />
      <circle cx="80" cy="22" r="6.5" fill="#FCE068" />
      <circle cx="108" cy="33" r="6.5" fill="#FCE068" />

      {/* White Question Mark */}
      <path
        d="M58 83 C58 64, 103 64, 103 84 C103 97, 80 98, 80 112"
        stroke="#FFFFFF"
        strokeWidth="15.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="80" cy="135" r="9" fill="#FFFFFF" />
    </svg>
  );
}

/**
 * BrandLogo Component
 * Full QuizMaster brand lockup matching the uploaded logo image:
 * Squircle icon + "Quiz" (white) + "Master" (sky-to-cyan gradient) + "TEST · YUTUQ · REYTING" subtitle.
 */
export default function BrandLogo({ language = 'uz' }) {
  const tagline =
    language === 'ru'
      ? 'ТЕСТ · УСПЕХ · РЕЙТИНГ'
      : language === 'en'
      ? 'QUIZ · ACHIEVEMENT · RANKING'
      : 'TEST · YUTUQ · REYTING';

  return (
    <span className="inline-flex items-center gap-2.5 sm:gap-3 select-none">
      <QuizMasterIcon className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 drop-shadow-sm group-hover:scale-105 transition-transform duration-200" />

      <span className="flex flex-col leading-none">
        <span className="text-lg sm:text-[22px] font-extrabold tracking-tight flex items-center">
          <span className="text-white">Quiz</span>
          <span className="bg-gradient-to-r from-[#69B7FF] via-[#3AC5F8] to-[#12D6F2] bg-clip-text text-transparent">
            Master
          </span>
        </span>
        <span className="hidden xs:block sm:block text-[8.5px] sm:text-[9.5px] font-semibold tracking-[0.22em] text-[#9CC9F8] uppercase mt-1">
          {tagline}
        </span>
      </span>
    </span>
  );
}

