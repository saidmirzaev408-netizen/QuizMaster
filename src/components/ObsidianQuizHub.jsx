import { quizData, SECONDS_PER_QUESTION } from '../data/quizData';
import { getCategoryInfo } from '../utils/helpers';

/**
 * Per-category Obsidian-Gold neon visual themes matching the reference dashboard
 */
export const CATEGORY_NEON_THEMES = {
  html: {
    border: 'border-orange-200 dark:border-amber-500/45 dark:hover:border-amber-400/80',
    glow: 'dark:shadow-[0_0_28px_rgba(245,158,11,0.12)] dark:hover:shadow-[0_0_36px_rgba(245,158,11,0.24)]',
    bgRadial: 'dark:bg-[radial-gradient(ellipse_at_bottom_right,rgba(234,88,12,0.16),transparent_65%)]',
    pill: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-400/35',
    bar: 'bg-gradient-to-r from-orange-500 via-amber-400 to-yellow-300 shadow-[0_0_10px_rgba(245,158,11,0.65)]',
    btn: 'bg-gradient-to-r from-amber-300 via-amber-400 to-orange-400 hover:from-amber-200 hover:to-orange-300 text-slate-950 shadow-[0_0_18px_rgba(245,158,11,0.45)]',
    watermarkColor: 'text-orange-500/10 dark:text-amber-400/[0.06]'
  },
  css: {
    border: 'border-sky-200 dark:border-sky-500/45 dark:hover:border-sky-400/80',
    glow: 'dark:shadow-[0_0_28px_rgba(56,189,248,0.12)] dark:hover:shadow-[0_0_36px_rgba(56,189,248,0.24)]',
    bgRadial: 'dark:bg-[radial-gradient(ellipse_at_bottom_right,rgba(14,165,233,0.17),transparent_65%)]',
    pill: 'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-500/15 dark:text-sky-300 dark:border-sky-400/35',
    bar: 'bg-gradient-to-r from-blue-500 via-sky-400 to-cyan-300 shadow-[0_0_10px_rgba(56,189,248,0.65)]',
    btn: 'bg-gradient-to-r from-sky-400 via-blue-500 to-blue-600 hover:from-sky-300 hover:to-blue-500 text-white shadow-[0_0_18px_rgba(56,189,248,0.45)]',
    watermarkColor: 'text-sky-500/10 dark:text-sky-400/[0.06]'
  },
  javascript: {
    border: 'border-yellow-200 dark:border-yellow-500/45 dark:hover:border-yellow-400/80',
    glow: 'dark:shadow-[0_0_28px_rgba(234,179,8,0.12)] dark:hover:shadow-[0_0_36px_rgba(234,179,8,0.24)]',
    bgRadial: 'dark:bg-[radial-gradient(ellipse_at_bottom_right,rgba(234,179,8,0.16),transparent_65%)]',
    pill: 'bg-yellow-50 text-yellow-800 border-yellow-200 dark:bg-yellow-500/15 dark:text-yellow-300 dark:border-yellow-400/35',
    bar: 'bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-200 shadow-[0_0_10px_rgba(250,204,21,0.65)]',
    btn: 'bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-500 hover:from-amber-200 hover:to-yellow-400 text-slate-950 shadow-[0_0_18px_rgba(250,204,21,0.45)]',
    watermarkColor: 'text-yellow-500/10 dark:text-yellow-400/[0.06]'
  },
  react: {
    border: 'border-cyan-200 dark:border-cyan-500/45 dark:hover:border-cyan-400/80',
    glow: 'dark:shadow-[0_0_28px_rgba(34,211,238,0.12)] dark:hover:shadow-[0_0_36px_rgba(34,211,238,0.24)]',
    bgRadial: 'dark:bg-[radial-gradient(ellipse_at_bottom_right,rgba(6,182,212,0.17),transparent_65%)]',
    pill: 'bg-cyan-50 text-cyan-700 border-cyan-200 dark:bg-cyan-500/15 dark:text-cyan-300 dark:border-cyan-400/35',
    bar: 'bg-gradient-to-r from-teal-400 via-cyan-400 to-sky-300 shadow-[0_0_10px_rgba(34,211,238,0.65)]',
    btn: 'bg-gradient-to-r from-cyan-300 via-cyan-400 to-teal-400 hover:from-cyan-200 hover:to-teal-300 text-slate-950 shadow-[0_0_18px_rgba(34,211,238,0.45)]',
    watermarkColor: 'text-cyan-500/10 dark:text-cyan-400/[0.06]'
  },
  tailwind: {
    border: 'border-teal-200 dark:border-teal-500/45 dark:hover:border-teal-400/80',
    glow: 'dark:shadow-[0_0_28px_rgba(45,212,191,0.12)] dark:hover:shadow-[0_0_36px_rgba(45,212,191,0.24)]',
    bgRadial: 'dark:bg-[radial-gradient(ellipse_at_bottom_right,rgba(20,184,166,0.17),transparent_65%)]',
    pill: 'bg-teal-50 text-teal-700 border-teal-200 dark:bg-teal-500/15 dark:text-teal-300 dark:border-teal-400/35',
    bar: 'bg-gradient-to-r from-sky-400 via-teal-400 to-cyan-300 shadow-[0_0_10px_rgba(45,212,191,0.65)]',
    btn: 'bg-gradient-to-r from-sky-300 via-cyan-400 to-teal-400 hover:from-sky-200 hover:to-teal-300 text-slate-950 shadow-[0_0_18px_rgba(45,212,191,0.45)]',
    watermarkColor: 'text-teal-500/10 dark:text-teal-400/[0.06]'
  },
  informatika: {
    border: 'border-purple-200 dark:border-purple-500/45 dark:hover:border-purple-400/80',
    glow: 'dark:shadow-[0_0_28px_rgba(168,85,247,0.13)] dark:hover:shadow-[0_0_36px_rgba(168,85,247,0.25)]',
    bgRadial: 'dark:bg-[radial-gradient(ellipse_at_bottom_right,rgba(147,51,234,0.18),transparent_65%)]',
    pill: 'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-500/15 dark:text-purple-300 dark:border-purple-400/35',
    bar: 'bg-gradient-to-r from-violet-500 via-purple-400 to-fuchsia-400 shadow-[0_0_10px_rgba(168,85,247,0.65)]',
    btn: 'bg-gradient-to-r from-violet-400 via-purple-500 to-fuchsia-500 hover:from-violet-300 hover:to-fuchsia-400 text-white shadow-[0_0_18px_rgba(168,85,247,0.45)]',
    watermarkColor: 'text-purple-500/10 dark:text-purple-400/[0.07]'
  }
};

/**
 * Authentic colorful Tech Badge Icons matching the reference image
 * (HTML5 orange shield, CSS3 blue shield, JS yellow box, React cyan atom, Tailwind wave, Purple CPU)
 */
export function TechBadgeIcon({ categoryKey, className = 'w-12 h-12' }) {
  switch (categoryKey) {
    case 'html':
      return (
        <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <path d="M8 6L11 38L24 42L37 38L40 6H8Z" fill="#E44D26" />
          <path d="M24 9V39L34.5 35.8L37 9H24Z" fill="#F16529" />
          <path
            d="M15 14H33L32.3 19H20.3L20.8 23.5H31.8L30.8 33.5L24 35.5L17.2 33.5L16.7 28H21.2L21.5 30.2L24 31L26.5 30.2L26.8 27H16.5L15 14Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case 'css':
      return (
        <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <path d="M8 6L11 38L24 42L37 38L40 6H8Z" fill="#1572B6" />
          <path d="M24 9V39L34.5 35.8L37 9H24Z" fill="#33A9DC" />
          <path
            d="M15.2 14H33L32.3 19H24.2L31.9 22.3L30.9 33.4L24 35.5L17.1 33.4L16.6 28H21.2L21.5 30.2L24 31L26.6 30.2L27 26.5H16.5L16 22H24L15.6 18.5L15.2 14Z"
            fill="#FFFFFF"
          />
        </svg>
      );
    case 'javascript':
      return (
        <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <rect x="6" y="6" width="36" height="36" rx="7" fill="#F7DF1E" />
          <text
            x="24"
            y="34"
            textAnchor="middle"
            fill="#111827"
            fontSize="19"
            fontWeight="900"
            fontFamily="system-ui, -apple-system, sans-serif"
          >
            JS
          </text>
        </svg>
      );
    case 'react':
      return (
        <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <circle cx="24" cy="24" r="3.6" fill="#22D3EE" />
          <ellipse cx="24" cy="24" rx="18" ry="7.2" stroke="#22D3EE" strokeWidth="2.4" />
          <ellipse
            cx="24"
            cy="24"
            rx="18"
            ry="7.2"
            stroke="#22D3EE"
            strokeWidth="2.4"
            transform="rotate(60 24 24)"
          />
          <ellipse
            cx="24"
            cy="24"
            rx="18"
            ry="7.2"
            stroke="#22D3EE"
            strokeWidth="2.4"
            transform="rotate(120 24 24)"
          />
        </svg>
      );
    case 'tailwind':
      return (
        <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <path
            d="M24 13C18.6 13 15.2 15.7 13.8 21C15.8 18.3 18.2 17.3 20.9 18C22.4 18.4 23.5 19.5 24.7 20.7C26.7 22.7 29 25 34.2 25C39.6 25 43 22.3 44.4 17C42.4 19.7 40 20.7 37.3 20C35.8 19.6 34.7 18.5 33.5 17.3C31.5 15.3 29.2 13 24 13ZM13.8 25C8.4 25 5 27.7 3.6 33C5.6 30.3 8 29.3 10.7 30C12.2 30.4 13.3 31.5 14.5 32.7C16.5 34.7 18.8 37 24 37C29.4 37 32.8 34.3 34.2 29C32.2 31.7 29.8 32.7 27.1 32C25.6 31.6 24.5 30.5 23.3 29.3C21.3 27.3 19 25 13.8 25Z"
            fill="url(#twGlowGrad)"
          />
          <defs>
            <linearGradient id="twGlowGrad" x1="4" y1="13" x2="44" y2="37" gradientUnits="userSpaceOnUse">
              <stop stopColor="#38BDF8" />
              <stop offset="1" stopColor="#2DD4BF" />
            </linearGradient>
          </defs>
        </svg>
      );
    case 'informatika':
    default:
      return (
        <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <rect
            x="13"
            y="13"
            width="22"
            height="22"
            rx="5"
            fill="url(#cpuGrad)"
            stroke="#C084FC"
            strokeWidth="2"
          />
          <rect x="19" y="19" width="10" height="10" rx="2" fill="#F3E8FF" />
          <path
            d="M18 7V13M24 7V13M30 7V13M18 35V41M24 35V41M30 35V41M7 18H13M7 24H13M7 30H13M35 18H41M35 24H41M35 30H41"
            stroke="#A855F7"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <defs>
            <linearGradient id="cpuGrad" x1="13" y1="13" x2="35" y2="35" gradientUnits="userSpaceOnUse">
              <stop stopColor="#7C3AED" />
              <stop offset="1" stopColor="#A855F7" />
            </linearGradient>
          </defs>
        </svg>
      );
  }
}

/**
 * Rising Trend Arrow SVG (↗) used on the right side of the 4 Neon Stat Cards
 */
function TrendUpArrow({ className = 'w-6 h-6' }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.3" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 17l6-6 4 4 8-8m0 0h-5m5 0v5" />
    </svg>
  );
}

/**
 * 4 Neon-Rim Glass Stat Cards matching the top row of the Obsidian-Gold reference image
 */
export function NeonStatCards({ stats, t, onBrowseCategories, onViewLeaderboard }) {
  const cards = [
    {
      id: 'quizzes',
      value: stats.totalQuizzes,
      label: t.categories.statQuizzes,
      onClick: onBrowseCategories,
      border: 'border-amber-200 dark:border-amber-500/45 dark:hover:border-amber-400/80',
      glow: 'dark:shadow-[0_0_24px_rgba(245,158,11,0.14)]',
      bgRadial: 'dark:bg-[radial-gradient(ellipse_at_bottom_right,rgba(245,158,11,0.22),transparent_68%)]',
      arrowColor: 'text-amber-500 dark:text-amber-400',
      icon: (
        <div className="w-11 h-11 rounded-xl bg-amber-100 dark:bg-amber-500/15 border border-amber-300/60 dark:border-amber-400/35 flex items-center justify-center text-amber-600 dark:text-amber-300 shadow-[0_0_14px_rgba(245,158,11,0.25)]">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M9 2a1 1 0 00-1 1H6a2 2 0 00-2 2v14a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2h-2a1 1 0 00-1-1H9zm0 2h6v2H9V4zm-1 6h8v2H8v-2zm0 4h8v2H8v-2z" />
          </svg>
        </div>
      )
    },
    {
      id: 'questions',
      value: stats.totalQuestions,
      label: t.categories.statQuestions,
      onClick: onBrowseCategories,
      border: 'border-purple-200 dark:border-purple-500/45 dark:hover:border-purple-400/80',
      glow: 'dark:shadow-[0_0_24px_rgba(168,85,247,0.14)]',
      bgRadial: 'dark:bg-[radial-gradient(ellipse_at_bottom_right,rgba(168,85,247,0.24),transparent_68%)]',
      arrowColor: 'text-purple-500 dark:text-purple-400',
      icon: (
        <div className="w-11 h-11 rounded-xl bg-purple-100 dark:bg-purple-500/15 border border-purple-300/60 dark:border-purple-400/35 flex items-center justify-center text-purple-600 dark:text-purple-300 shadow-[0_0_14px_rgba(168,85,247,0.28)]">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M4 5a2 2 0 012-2h12a2 2 0 012 2v10a2 2 0 01-2 2h-4l-4 4v-4H6a2 2 0 01-2-2V5zm8 2a3 3 0 00-3 3h2a1 1 0 112 0c0 .6-.4.9-1.1 1.4-.6.5-1.1 1.1-1.1 2.1h2c0-.5.2-.8.8-1.2.8-.6 1.4-1.2 1.4-2.3a3 3 0 00-3-3zm-1 8v2h2v-2h-2z" />
          </svg>
        </div>
      )
    },
    {
      id: 'players',
      value: stats.totalPlayers,
      label: t.categories.statPlayers,
      onClick: onViewLeaderboard,
      border: 'border-emerald-200 dark:border-emerald-500/45 dark:hover:border-emerald-400/80',
      glow: 'dark:shadow-[0_0_24px_rgba(16,185,129,0.14)]',
      bgRadial: 'dark:bg-[radial-gradient(ellipse_at_bottom_right,rgba(16,185,129,0.22),transparent_68%)]',
      arrowColor: 'text-emerald-500 dark:text-emerald-400',
      icon: (
        <div className="w-11 h-11 rounded-xl bg-emerald-100 dark:bg-emerald-500/15 border border-emerald-300/60 dark:border-emerald-400/35 flex items-center justify-center text-emerald-600 dark:text-emerald-300 shadow-[0_0_14px_rgba(16,185,129,0.28)]">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M16 11a3 3 0 100-6 3 3 0 000 6zm-8 0a3 3 0 100-6 3 3 0 000 6zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2c0-2.66-5.33-4-7-4z" />
          </svg>
        </div>
      )
    },
    {
      id: 'bestScore',
      value: stats.bestScore !== null ? stats.bestScore : 90,
      label: t.categories.statBestScore,
      onClick: onViewLeaderboard,
      border: 'border-sky-200 dark:border-sky-500/45 dark:hover:border-sky-400/80',
      glow: 'dark:shadow-[0_0_24px_rgba(56,189,248,0.14)]',
      bgRadial: 'dark:bg-[radial-gradient(ellipse_at_bottom_right,rgba(14,165,233,0.24),transparent_68%)]',
      arrowColor: 'text-sky-500 dark:text-sky-400',
      icon: (
        <div className="w-11 h-11 rounded-xl bg-sky-100 dark:bg-sky-500/15 border border-sky-300/60 dark:border-sky-400/35 flex items-center justify-center text-sky-600 dark:text-sky-300 shadow-[0_0_14px_rgba(56,189,248,0.28)]">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
            <path d="M5 3h14a1 1 0 011 1v3a5 5 0 01-4.001 4.9A5.002 5.002 0 0113 15.9V19h4v2H7v-2h4v-3.1a5.002 5.002 0 01-2.999-3.999A5 5 0 014 7V4a1 1 0 011-1zm1 2v2a3 3 0 002.006 2.83A5.03 5.03 0 018 9V5H6zm12 0h-2v4c0 .283-.024.56-.07.83A3 3 0 0018 7V5z" />
          </svg>
        </div>
      )
    }
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map((card) => (
        <button
          key={card.id}
          type="button"
          onClick={card.onClick}
          className={`group relative overflow-hidden text-left rounded-2xl bg-white dark:bg-[#0D1017] ${card.bgRadial} border ${card.border} ${card.glow} px-4 sm:px-5 py-4 flex items-center justify-between gap-3 transition-all duration-200 hover:-translate-y-0.5`}
        >
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="shrink-0">{card.icon}</div>
            <div className="min-w-0">
              <p className="text-2xl sm:text-[28px] font-extrabold text-slate-900 dark:text-white leading-none tracking-tight">
                {card.value}
              </p>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-1.5 truncate">
                {card.label}
              </p>
            </div>
          </div>

          <TrendUpArrow
            className={`w-6 h-6 shrink-0 opacity-85 group-hover:scale-110 transition-transform ${card.arrowColor}`}
          />
        </button>
      ))}
    </div>
  );
}

/**
 * Golden Trophy + Laurel Wreath Section Header matching the reference image
 */
export function GoldenTrophyHeader({ language, t }) {
  const titleLead =
    language === 'ru'
      ? 'Выберите'
      : language === 'en'
      ? 'Choose a'
      : 'Tanlang:';
  const titleGold =
    language === 'ru'
      ? 'Категорию Теста'
      : language === 'en'
      ? 'Quiz Category'
      : 'Quiz Kategoriyasi';

  return (
    <div className="relative flex items-center justify-between gap-4 py-2 overflow-visible">
      {/* Subtle diagonal gold beam in dark mode */}
      <div
        aria-hidden="true"
        className="hidden dark:block pointer-events-none absolute -right-10 top-1/2 -translate-y-1/2 w-80 h-28 bg-gradient-to-r from-transparent via-amber-400/15 to-amber-300/20 blur-2xl -rotate-12"
      />

      {/* Left Heading with Glowing Vertical Gold Bar */}
      <div className="flex items-start gap-3.5 z-10">
        <span className="w-1.5 h-12 rounded-full bg-gradient-to-b from-amber-200 via-amber-400 to-amber-600 shadow-[0_0_14px_rgba(245,158,11,0.75)] shrink-0 mt-0.5" />
        <div>
          <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            {titleLead}{' '}
            <span className="bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 dark:from-amber-200 dark:via-amber-400 dark:to-yellow-500 bg-clip-text text-transparent">
              {titleGold}
            </span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            {t.categories.sectionSubtitle}
          </p>
        </div>
      </div>

      {/* Right Glowing 3D-Style Golden Trophy + Laurel Wreath SVG */}
      <div className="hidden sm:flex items-center justify-center relative shrink-0 pr-2 sm:pr-4 z-10">
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-amber-400/25 dark:bg-amber-400/30 blur-2xl scale-110"
        />
        <svg
          className="w-24 h-20 sm:w-28 sm:h-24 relative drop-shadow-[0_0_16px_rgba(245,158,11,0.55)]"
          viewBox="0 0 120 96"
          fill="none"
          aria-hidden="true"
        >
          {/* Left Golden Laurel Wreath */}
          <path
            d="M36 74 C22 65, 18 46, 26 26"
            stroke="url(#goldLaurel)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <ellipse cx="22" cy="58" rx="5.5" ry="2.6" transform="rotate(-35 22 58)" fill="#FBBF24" />
          <ellipse cx="20" cy="46" rx="5.5" ry="2.6" transform="rotate(-18 20 46)" fill="#FDE68A" />
          <ellipse cx="22" cy="34" rx="5.5" ry="2.6" transform="rotate(8 22 34)" fill="#F59E0B" />
          <ellipse cx="29" cy="67" rx="5" ry="2.5" transform="rotate(-50 29 67)" fill="#F59E0B" />
          <ellipse cx="30" cy="52" rx="4.5" ry="2.2" transform="rotate(20 30 52)" fill="#FBBF24" />
          <ellipse cx="30" cy="39" rx="4.5" ry="2.2" transform="rotate(35 30 39)" fill="#FDE68A" />

          {/* Right Golden Laurel Wreath */}
          <path
            d="M84 74 C98 65, 102 46, 94 26"
            stroke="url(#goldLaurel)"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <ellipse cx="98" cy="58" rx="5.5" ry="2.6" transform="rotate(35 98 58)" fill="#FBBF24" />
          <ellipse cx="100" cy="46" rx="5.5" ry="2.6" transform="rotate(18 100 46)" fill="#FDE68A" />
          <ellipse cx="98" cy="34" rx="5.5" ry="2.6" transform="rotate(-8 98 34)" fill="#F59E0B" />
          <ellipse cx="91" cy="67" rx="5" ry="2.5" transform="rotate(50 91 67)" fill="#F59E0B" />
          <ellipse cx="90" cy="52" rx="4.5" ry="2.2" transform="rotate(-20 90 52)" fill="#FBBF24" />
          <ellipse cx="90" cy="39" rx="4.5" ry="2.2" transform="rotate(-35 90 39)" fill="#FDE68A" />

          {/* Trophy Handles */}
          <path
            d="M42 24 C32 24, 30 42, 43 46"
            stroke="url(#goldCup)"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d="M78 24 C88 24, 90 42, 77 46"
            stroke="url(#goldCup)"
            strokeWidth="4"
            strokeLinecap="round"
          />

          {/* Trophy Cup Body */}
          <path
            d="M40 16 H80 L76 44 C75 54, 68 60, 60 60 C52 60, 45 54, 44 44 L40 16 Z"
            fill="url(#goldCup)"
            stroke="#FEF3C7"
            strokeWidth="1.2"
          />
          {/* Cup Shine */}
          <path
            d="M48 21 L50 44 C51 49, 53 53, 56 55"
            stroke="#FFFBEB"
            strokeWidth="2.5"
            strokeLinecap="round"
            opacity="0.7"
          />
          {/* Stem & Pedestal */}
          <rect x="56" y="59" width="8" height="14" rx="2" fill="url(#goldCup)" />
          <path d="M46 73 H74 L78 82 H42 L46 73 Z" fill="url(#goldBase)" stroke="#FDE68A" strokeWidth="1" />
          <rect x="38" y="81" width="44" height="5" rx="2.5" fill="#B45309" />

          {/* Sparkles */}
          <circle cx="34" cy="14" r="2" fill="#FEF08A" />
          <circle cx="88" cy="16" r="1.8" fill="#FDE047" />
          <circle cx="60" cy="8" r="2.2" fill="#FFFBEB" />

          <defs>
            <linearGradient id="goldCup" x1="40" y1="16" x2="80" y2="62" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FEF08A" />
              <stop offset="0.45" stopColor="#F59E0B" />
              <stop offset="1" stopColor="#B45309" />
            </linearGradient>
            <linearGradient id="goldBase" x1="42" y1="73" x2="78" y2="82" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FDE68A" />
              <stop offset="1" stopColor="#D97706" />
            </linearGradient>
            <linearGradient id="goldLaurel" x1="20" y1="26" x2="100" y2="74" gradientUnits="userSpaceOnUse">
              <stop stopColor="#FEF08A" />
              <stop offset="1" stopColor="#D97706" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
  );
}

/**
 * 6 Color-Coded Glowing Neon Category Cards Grid matching the reference image
 */
export function NeonCategoryGrid({
  leaderboard,
  language,
  t,
  onSelectCategory,
  onLearnCategory
}) {
  const categoryKeys = Object.keys(quizData);
  const learnBtnLabel =
    language === 'ru' ? 'Учить урок →' : language === 'en' ? 'Learn Lesson →' : 'O‘rganish →';
  const quizBtnLabel =
    language === 'ru' ? 'Тест' : language === 'en' ? 'Quiz' : 'Test';

  function getCategoryBest(catKey) {
    const matches = leaderboard.filter((entry) => entry.category === catKey);
    if (matches.length === 0) return 0;
    return Math.max(...matches.map((m) => m.score));
  }

  function getCategoryAttempts(catKey) {
    return leaderboard.filter((entry) => entry.category === catKey).length;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
      {categoryKeys.map((catKey) => {
        const meta = getCategoryInfo(catKey, language);
        const theme = CATEGORY_NEON_THEMES[catKey] || CATEGORY_NEON_THEMES.html;
        const questionCount = quizData[catKey].length;
        const bestCatScore = getCategoryBest(catKey);
        const attempts = getCategoryAttempts(catKey);
        const displayPercent = bestCatScore > 0 ? bestCatScore : 0;

        return (
          <div
            key={catKey}
            className={`group relative overflow-hidden rounded-2xl bg-white dark:bg-[#0D1017] ${theme.bgRadial} border ${theme.border} ${theme.glow} p-5 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1`}
          >
            {/* Faint decorative watermark icon in bottom-right */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute -right-4 bottom-8 opacity-80 select-none ${theme.watermarkColor}`}
            >
              <TechBadgeIcon categoryKey={catKey} className="w-28 h-28 opacity-20 dark:opacity-15" />
            </div>

            <div className="relative z-10">
              {/* Top Row: Tech Icon + Title/Subtitle + "10 Questions" Pill */}
              <div className="flex items-start justify-between gap-2.5">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-12 h-12 rounded-xl bg-slate-50 dark:bg-white/[0.04] border border-slate-200/70 dark:border-white/10 flex items-center justify-center shrink-0 p-1.5 group-hover:scale-105 transition-transform">
                    <TechBadgeIcon categoryKey={catKey} className="w-10 h-10" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-lg font-extrabold text-slate-900 dark:text-white leading-tight truncate">
                      {meta.title}
                    </h3>
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                      {meta.subtitle}
                    </p>
                  </div>
                </div>

                <span
                  className={`px-2.5 py-1 rounded-full text-[11px] font-bold border whitespace-nowrap shrink-0 ${theme.pill}`}
                >
                  {questionCount} {t.categories.questionsCount}
                </span>
              </div>

              {/* Description */}
              <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300/90 mt-4 leading-relaxed min-h-[40px]">
                {meta.description}
              </p>

              {/* Best Mastery Progress Bar */}
              <div className="mt-4">
                <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">
                  <span>
                    {t.categories.bestMastery} ({attempts}{' '}
                    {attempts === 1 ? t.categories.playSingular : t.categories.playPlural})
                  </span>
                  <span className="font-extrabold text-slate-800 dark:text-white">
                    {displayPercent}%
                  </span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-slate-200/80 dark:bg-white/10 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${theme.bar}`}
                    style={{ width: `${Math.max(displayPercent, 6)}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Bottom Row: Learn-First Primary Button + Optional Quiz Button */}
            <div className="relative z-10 mt-5 pt-4 border-t border-slate-100 dark:border-white/10 flex items-center justify-between gap-2">
              {onLearnCategory ? (
                <>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(catKey)}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-white/[0.06] dark:hover:bg-white/15 border border-slate-200/80 dark:border-white/10 text-slate-700 dark:text-slate-200 text-xs font-bold transition-all whitespace-nowrap"
                  >
                    <span>⚡</span>
                    <span>{quizBtnLabel}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onLearnCategory(catKey)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-[13px] font-extrabold transition-all hover:scale-[1.03] active:scale-[0.98] whitespace-nowrap ${theme.btn}`}
                  >
                    <span>📖</span>
                    <span>{learnBtnLabel}</span>
                  </button>
                </>
              ) : (
                <>
                  <span className="text-[11.5px] font-medium text-slate-500 dark:text-slate-400">
                    ⏱ {SECONDS_PER_QUESTION}
                    {t.categories.perQuestion}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(catKey)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-[13px] font-extrabold transition-all hover:scale-[1.03] active:scale-[0.98] whitespace-nowrap ${theme.btn}`}
                  >
                    <span>{t.categories.startQuiz}</span>
                    <span>→</span>
                  </button>
                </>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
