import { QuizMasterIcon } from './BrandLogo';
import CategoryIcon from './CategoryIcon';
import { quizData } from '../data/quizData';
import { getCategoryInfo } from '../utils/helpers';

/**
 * Sidebar Component — Obsidian Dark & Luxury Gold Rim Design
 * Matches the uploaded QuizMaster dark-gold screenshot with:
 * - Glowing gold right border
 * - Gold-gradient active navigation pill
 * - Subjects list with question counts
 * - Bottom gold-bordered Crown AI card with glowing gold pill button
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
        <svg className="w-[18px] h-[18px]" fill="currentColor" viewBox="0 0 24 24">
          <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
        </svg>
      )
    },
    {
      id: 'learn',
      label:
        language === 'ru'
          ? 'IT с нуля (0 - Pro)'
          : language === 'en'
            ? 'Learn IT (0 - Pro)'
            : 'IT Noldan (0 - Pro)',
      onClick: () => {
        onNavigate('learn');
        onCloseMobile();
      },
      icon: (
        <svg className="w-[18px] h-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.9">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
        </svg>
      )
    },
    {
      id: 'categories',
      label: ed.menuQuizzes,
      badge: Object.keys(quizData).length,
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
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 14a3 3 0 003-3V5a3 3 0 00-6 0v6a3 3 0 003 3zm5-3a5 5 0 01-10 0H5a7 7 0 006 6.92V21h2v-3.08A7 7 0 0019 11h-2z" />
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
    <div className="h-full flex flex-col justify-between bg-white dark:bg-[#0B0D14] border-r border-slate-200/80 dark:border-amber-500/45 dark:shadow-[2px_0_28px_rgba(245,158,11,0.16)] px-4 py-5 overflow-y-auto select-none">
      <div className="space-y-5">
        {/* Top Brand Block */}
        <button
          type="button"
          onClick={() => {
            onNavigate('home');
            onCloseMobile();
          }}
          className="w-full text-left flex items-center gap-3 px-1 group focus:outline-none"
        >
          <QuizMasterIcon className="w-11 h-11 shrink-0 drop-shadow-[0_0_12px_rgba(168,85,247,0.5)] group-hover:scale-105 transition-transform" />
          <div className="min-w-0">
            <span className="text-[17px] font-extrabold tracking-tight flex items-center gap-1.5 leading-none">
              <span>
                <span className="text-slate-900 dark:text-white">Quiz</span>
                <span className="bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-500 dark:from-amber-200 dark:via-amber-400 dark:to-amber-500 bg-clip-text text-transparent">
                  Master
                </span>
              </span>
              <span className="px-1.5 py-0.5 rounded-md bg-gradient-to-br from-violet-500 to-purple-700 text-white text-[9.5px] font-extrabold border border-purple-300/40 shadow-[0_0_8px_rgba(139,92,246,0.5)]">
                AI
              </span>
            </span>
            <p className="text-[10.5px] text-slate-400 dark:text-slate-400 mt-1 truncate">
              {language === 'ru'
                ? 'Умные тесты с ИИ'
                : language === 'en'
                  ? 'Smart Quiz with AI'
                  : 'Aqlli AI Test Platformasi'}
            </p>
          </div>
        </button>

        {/* Main Navigation Menu */}
        <nav aria-label="Sidebar navigation" className="space-y-1.5">
          {mainNavItems.map((item) => {
            const isActive = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={item.onClick}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-[13px] transition-all focus:outline-none ${isActive
                    ? 'bg-[#EEF5FF] text-[#1967E5] dark:bg-gradient-to-r dark:from-[#F5B041] dark:via-[#C97B24] dark:to-[#2C1C0B] dark:text-white font-bold dark:shadow-[0_0_20px_rgba(245,176,65,0.32)]'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100/80 dark:hover:bg-white/[0.06] font-medium'
                  }`}
              >
                <span className="flex items-center gap-3 truncate">
                  <span
                    className={
                      isActive
                        ? 'text-[#1967E5] dark:text-white'
                        : 'text-slate-400 dark:text-amber-200/70'
                    }
                  >
                    {item.icon}
                  </span>
                  <span className="truncate">{item.label}</span>
                </span>

                {item.badge && (
                  <span className="w-5 h-5 rounded-full bg-amber-500/20 dark:bg-amber-500/30 border border-amber-400/40 text-amber-700 dark:text-amber-300 text-[10px] font-extrabold flex items-center justify-center shrink-0">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Subjects Shortcuts */}
        <div className="pt-3 border-t border-slate-100 dark:border-white/10">
          <p className="px-3 mb-2 text-[10px] font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500">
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
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-colors ${isSelected
                      ? 'bg-[#EEF5FF] dark:bg-amber-500/15 text-[#1967E5] dark:text-amber-300 font-bold border border-transparent dark:border-amber-500/30'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100/80 dark:hover:bg-white/[0.05] font-medium'
                    }`}
                >
                  <span className="flex items-center gap-2.5 truncate">
                    <CategoryIcon categoryKey={catKey} className="w-4 h-4 text-slate-400 dark:text-amber-300/75 shrink-0" />
                    <span className="truncate">{info.title}</span>
                  </span>
                  <span className="text-[11px] text-slate-400 dark:text-slate-500 font-semibold">
                    {quizData[catKey].length}
                  </span>
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => {
                onOpenHelp();
                onCloseMobile();
              }}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-slate-600 dark:text-slate-400 hover:bg-slate-100/80 dark:hover:bg-white/[0.05] transition-colors"
            >
              <span className="w-4 h-4 rounded-full border border-current text-[10px] font-bold flex items-center justify-center shrink-0">
                ?
              </span>
              <span>{ed.menuRules}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                onCloseMobile();
                onLogout?.();
              }}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-red-600 dark:text-rose-400 hover:bg-red-50 dark:hover:bg-rose-950/30 transition-colors"
            >
              <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.9">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              <span>{t.auth.logoutBtn}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Gold-Bordered Crown Promo Card (matching "Upgrade to Pro" card in screenshot) */}
      <div className="mt-6 rounded-2xl bg-gradient-to-br from-amber-50 to-orange-50 dark:from-[#2B1D0D] dark:via-[#16110E] dark:to-[#0C0D12] border border-amber-200 dark:border-amber-500/45 p-4 dark:shadow-[0_0_24px_rgba(245,158,11,0.14)]">
        <div className="flex items-center gap-3 mb-3">
          <span className="w-9 h-9 rounded-xl bg-amber-400/20 border border-amber-400/40 text-amber-500 dark:text-amber-300 flex items-center justify-center shrink-0">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M3 18h18v2H3v-2zm0-2l2-9 5 4 2-6 2 6 5-4 2 9H3z" />
            </svg>
          </span>
          <div className="min-w-0">
            <h4 className="text-xs font-extrabold text-slate-900 dark:text-amber-200 truncate">
              {ed.meetTitle}
            </h4>
            <p className="text-[10.5px] text-slate-500 dark:text-slate-400 leading-tight mt-0.5 line-clamp-2">
              {ed.meetDesc}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            onOpenUstozAi();
            onCloseMobile();
          }}
          className="w-full py-2 rounded-full bg-gradient-to-r from-[#FCD34D] to-[#F59E0B] hover:from-[#FDE68A] hover:to-[#F59E0B] text-slate-950 text-xs font-extrabold shadow-[0_4px_16px_rgba(245,158,11,0.35)] transition-all"
        >
          {ed.meetBtn} →
        </button>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block w-[248px] shrink-0 h-screen sticky top-0 z-30">
        {sidebarContent}
      </aside>

      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex bg-black/65 backdrop-blur-sm"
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
