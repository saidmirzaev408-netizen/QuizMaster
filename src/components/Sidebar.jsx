import { QuizMasterIcon } from './BrandLogo';
import CategoryIcon from './CategoryIcon';
import { quizData } from '../data/quizData';
import { getCategoryInfo } from '../utils/helpers';

/**
 * Cute 3D-style Vector AI Robot Mascot (matching "Meet Nova AI" robot in reference bottom-left)
 */
function CuteRobotIllustration() {
  return (
    <svg
      className="w-16 h-16 shrink-0 drop-shadow-sm"
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="bot-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#CFE4FF" />
        </linearGradient>
        <linearGradient id="bot-accent" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2A85FF" />
          <stop offset="100%" stopColor="#155EEF" />
        </linearGradient>
      </defs>
      {/* Antenna */}
      <line x1="40" y1="8" x2="40" y2="16" stroke="#3B82F6" strokeWidth="3" strokeLinecap="round" />
      <circle cx="40" cy="7" r="3.5" fill="#38BDF8" />
      {/* Ears */}
      <rect x="11" y="27" width="6" height="14" rx="3" fill="url(#bot-accent)" />
      <rect x="63" y="27" width="6" height="14" rx="3" fill="url(#bot-accent)" />
      {/* Head */}
      <rect x="16" y="16" width="48" height="36" rx="16" fill="url(#bot-body)" stroke="#BFDBFE" strokeWidth="1.5" />
      {/* Dark Visor Face */}
      <rect x="22" y="23" width="36" height="21" rx="9" fill="#0F172A" />
      {/* Glowing Cyan Eyes */}
      <circle cx="32" cy="33" r="4" fill="#38BDF8" />
      <circle cx="33.2" cy="31.8" r="1.2" fill="#FFFFFF" />
      <circle cx="48" cy="33" r="4" fill="#38BDF8" />
      <circle cx="49.2" cy="31.8" r="1.2" fill="#FFFFFF" />
      {/* Cute Smile */}
      <path d="M36 38.5 Q40 41.5 44 38.5" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" fill="none" />
      {/* Torso */}
      <rect x="25" y="54" width="30" height="19" rx="9" fill="url(#bot-body)" stroke="#BFDBFE" strokeWidth="1.5" />
      <rect x="33" y="59" width="14" height="7" rx="3.5" fill="url(#bot-accent)" />
      {/* Waving Arm */}
      <path d="M24 58 Q15 52 16 45" stroke="#93C5FD" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      <path d="M56 58 Q64 62 63 68" stroke="#93C5FD" strokeWidth="4.5" strokeLinecap="round" fill="none" />
    </svg>
  );
}

/**
 * Sidebar Component
 * EduNova AI-inspired left navigation sidebar with QuizMaster crown-'?' icon,
 * royal-blue platform banner, clean menu items, subject shortcuts, and "Meet Ustoz AI" robot card.
 */
export default function Sidebar({
  currentPage,
  selectedCategory,
  language,
  t,
  mobileOpen,
  onCloseMobile,
  onNavigate,
  onSelectCategory,
  onOpenUstozAi,
  onOpenHelp,
  onLogout
}) {
  const ed = t.edunova;
  const activeNav =
    currentPage === 'username' || currentPage === 'quiz' ? 'categories' : currentPage;

  const mainNavItems = [
    {
      id: 'home',
      label: ed.menuDashboard,
      onClick: () => {
        onNavigate('home');
        onCloseMobile();
      },
      icon: (
        <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.9">
          <rect x="3" y="3" width="7" height="7" rx="1.8" />
          <rect x="14" y="3" width="7" height="7" rx="1.8" />
          <rect x="3" y="14" width="7" height="7" rx="1.8" />
          <rect x="14" y="14" width="7" height="7" rx="1.8" />
        </svg>
      )
    },
    {
      id: 'categories',
      label: ed.menuQuizzes,
      onClick: () => {
        onNavigate('categories');
        onCloseMobile();
      },
      icon: (
        <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.9">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      )
    },
    {
      id: 'ustoz_ai',
      label: ed.menuAiTutor,
      onClick: () => {
        onOpenUstozAi();
        onCloseMobile();
      },
      icon: (
        <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.9">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23-.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
        </svg>
      )
    },
    {
      id: 'leaderboard',
      label: ed.menuStudents,
      onClick: () => {
        onNavigate('leaderboard');
        onCloseMobile();
      },
      icon: (
        <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.9">
          <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      )
    },
    {
      id: 'result',
      label: ed.menuResults,
      onClick: () => {
        onNavigate('result');
        onCloseMobile();
      },
      icon: (
        <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.9">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      )
    }
  ];

  const sidebarContent = (
    <div className="h-full flex flex-col justify-between bg-white dark:bg-slate-800 border-r border-slate-200/75 dark:border-slate-700/80 px-4 py-5 overflow-y-auto select-none">
      <div className="space-y-5">
        {/* Top Brand Block with Custom QuizMaster Crown-'?' Icon */}
        <button
          type="button"
          onClick={() => {
            onNavigate('home');
            onCloseMobile();
          }}
          className="w-full text-left flex items-start gap-2.5 px-1 group focus:outline-none"
        >
          <QuizMasterIcon className="w-10 h-10 shrink-0 drop-shadow-sm group-hover:scale-105 transition-transform" />
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="text-[17px] font-extrabold tracking-tight text-slate-900 dark:text-white">
                Quiz<span className="text-[#1967E5] dark:text-sky-400">Master</span>
              </span>
              <span className="px-1.5 py-0.5 rounded bg-blue-50 dark:bg-blue-900/40 text-[#1967E5] dark:text-sky-300 text-[9px] font-extrabold uppercase">
                AI
              </span>
            </div>
            <p className="text-[10px] text-slate-400 dark:text-slate-400 leading-tight mt-0.5 line-clamp-2">
              {ed.brandSubtitle}
            </p>
          </div>
        </button>

        {/* Highlighted Royal-Blue Pill Banner (like "EduNova AI ERP 2026" in reference) */}
        <div className="rounded-2xl bg-gradient-to-r from-[#1967E5] to-[#2B86FF] text-white p-3.5 shadow-md shadow-blue-500/20 flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
            <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
            </svg>
          </div>
          <div className="leading-tight">
            <p className="text-xs font-extrabold tracking-wide">{ed.erpPillTitle}</p>
            <p className="text-[11px] text-blue-100 font-medium mt-0.5">{ed.erpPillYear}</p>
          </div>
        </div>

        {/* Main Navigation Menu */}
        <nav aria-label="Sidebar navigation" className="space-y-1">
          {mainNavItems.map((item) => {
            const isActive = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={item.onClick}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] transition-all focus:outline-none ${
                  isActive
                    ? 'bg-[#EEF5FF] dark:bg-blue-950/60 text-[#1967E5] dark:text-sky-400 font-bold'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100/80 dark:hover:bg-slate-700/50 font-medium'
                }`}
              >
                <span className={isActive ? 'text-[#1967E5] dark:text-sky-400' : 'text-slate-400 dark:text-slate-400'}>
                  {item.icon}
                </span>
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Quick Subject Shortcuts */}
        <div className="pt-2 border-t border-slate-100 dark:border-slate-700/70">
          <p className="px-3 mb-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            {ed.menuSubjectsHeader}
          </p>
          <div className="space-y-0.5">
            {Object.keys(quizData).map((catKey) => {
              const info = getCategoryInfo(catKey, language);
              const isSelected =
                (currentPage === 'username' || currentPage === 'quiz') &&
                selectedCategory === catKey;

              return (
                <button
                  key={catKey}
                  type="button"
                  onClick={() => {
                    onSelectCategory(catKey);
                    onCloseMobile();
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-colors ${
                    isSelected
                      ? 'bg-[#EEF5FF] dark:bg-blue-950/60 text-[#1967E5] dark:text-sky-400 font-bold'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100/80 dark:hover:bg-slate-700/50 font-medium'
                  }`}
                >
                  <span className="flex items-center gap-2.5 truncate">
                    <CategoryIcon categoryKey={catKey} className="w-4 h-4 text-slate-400 shrink-0" />
                    <span className="truncate">{info.title}</span>
                  </span>
                  <span className="text-[10px] text-slate-400 font-semibold">10</span>
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => {
                onOpenHelp();
                onCloseMobile();
              }}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100/80 dark:hover:bg-slate-700/50 transition-colors"
            >
              <svg className="w-4 h-4 text-slate-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.9">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
              <span>{ed.menuRules}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onCloseMobile();
                onLogout?.();
              }}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/35 transition-colors"
            >
              <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.9">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              <span>{t.auth.logoutBtn}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom "Meet Ustoz AI" Robot Promo Card (matching "Meet Nova AI" in reference) */}
      <div className="mt-6 rounded-2xl bg-gradient-to-br from-[#EEF5FF] via-[#F4F8FF] to-[#DCEBFF] dark:from-slate-700/80 dark:to-slate-800 border border-blue-100 dark:border-slate-600 p-3.5 relative overflow-hidden">
        <div className="flex items-end justify-between gap-1">
          <div className="space-y-1.5 z-10 max-w-[138px]">
            <h4 className="text-xs font-extrabold text-slate-900 dark:text-white">
              {ed.meetTitle}
            </h4>
            <p className="text-[10.5px] text-slate-500 dark:text-slate-300 leading-snug">
              {ed.meetDesc}
            </p>
            <button
              type="button"
              onClick={() => {
                onOpenUstozAi();
                onCloseMobile();
              }}
              className="mt-1.5 inline-block px-3 py-1.5 rounded-lg bg-[#1967E5] hover:bg-blue-700 text-white text-[10.5px] font-bold shadow-sm transition-colors"
            >
              {ed.meetBtn}
            </button>
          </div>
          <CuteRobotIllustration />
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:block w-[248px] shrink-0 h-screen sticky top-0 z-30">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex bg-slate-900/45 backdrop-blur-sm"
          onClick={onCloseMobile}
        >
          <div
            className="w-[260px] max-w-[82vw] h-full"
            onClick={(e) => e.stopPropagation()}
          >
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
}

