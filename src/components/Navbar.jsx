import { useState } from 'react';
import ThemeToggle from './ThemeToggle';
import LanguageSwitcher from './LanguageSwitcher';
import BrandLogo from './BrandLogo';
import { getInitials } from '../utils/helpers';

/**
 * Navbar Component
 * Exact QUIZIGO-inspired royal indigo top bar:
 * - Top row: QUIZMASTER wordmark | Crown action pill, UZ/RU/EN switcher, Bell with badge, '?' Help circle, Theme toggle, Dark navy avatar
 * - Bottom row: 4 left-aligned navigation tabs (HOME, MY QUIZZES, TEAMS, REPORTS) with active white bottom bar
 */
export default function Navbar({
  currentPage,
  onNavigate,
  onQuickStart,
  onOpenHelp,
  onOpenUstozAi,
  darkMode,
  onToggleTheme,
  language,
  onChangeLanguage,
  t,
  username,
  totalPlays = 0
}) {
  const [showNotif, setShowNotif] = useState(false);

  const navTabs = [
    { id: 'home', label: t.nav.home },
    { id: 'categories', label: t.nav.quizzes },
    { id: 'leaderboard', label: t.nav.leaderboard },
    { id: 'result', label: t.nav.reports }
  ];

  // Highlight MY QUIZZES while entering username or actively playing a quiz
  const activeTabId =
    currentPage === 'username' || currentPage === 'quiz'
      ? 'categories'
      : currentPage;

  return (
    <header className="bg-brand-600 dark:bg-slate-800 dark:border-b dark:border-slate-700 text-white shadow-sm sticky top-0 z-40 transition-colors duration-300">
      <div className="max-w-[1220px] mx-auto px-4 sm:px-7">
        {/* Top row */}
        <div className="flex items-center justify-between gap-2 pt-3.5 pb-2">
          {/* QuizMaster Icon + Gradient Wordmark + Tagline */}
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="group text-left focus:outline-none focus:ring-2 focus:ring-white/60 rounded-lg px-0.5 shrink-0"
          >
            <BrandLogo language={language} />
          </button>

          {/* Right controls matching reference screenshot */}
          <div className="flex items-center gap-2 sm:gap-3.5">
            {/* Ustoz AI Glowing Pill Button */}
            <button
              type="button"
              onClick={onOpenUstozAi}
              className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full bg-white/15 hover:bg-white/25 border border-amber-300/60 text-[11px] font-bold tracking-wider uppercase text-white transition-all focus:outline-none focus:ring-2 focus:ring-white/60"
            >
              <svg className="w-3.5 h-3.5 text-amber-300" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zm0 14.2L5 13.38V17c0 2.76 3.13 5 7 5s7-2.24 7-5v-3.62l-7 3.82z" />
              </svg>
              <span className="hidden xs:inline sm:inline">{t.ustozAi.navBtn}</span>
            </button>

            {/* Outlined Pill Button with Gold Crown (like "👑 UPGRADE PLAN" in reference) */}
            <button
              type="button"
              onClick={onQuickStart}
              className="hidden lg:inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/60 hover:border-white hover:bg-white/10 text-[11px] font-semibold tracking-wider uppercase transition-all focus:outline-none focus:ring-2 focus:ring-white/60"
            >
              <svg className="w-3.5 h-3.5 text-amber-300" fill="currentColor" viewBox="0 0 24 24">
                <path d="M3 18h18v2H3v-2zm0-2l2-9 5 4 2-6 2 6 5-4 2 9H3z" />
              </svg>
              <span>{t.nav.quickQuizBtn}</span>
            </button>

            {/* UZ / RU / EN Switcher */}
            <LanguageSwitcher
              language={language}
              onChangeLanguage={onChangeLanguage}
              ariaLabel={t.nav.languageLabel}
            />

            {/* Notification Bell with orange-red dot */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowNotif((prev) => !prev)}
                title={t.nav.notificationsTitle}
                aria-label={t.nav.notificationsTitle}
                className="relative p-1.5 rounded-full hover:bg-white/15 transition-colors focus:outline-none focus:ring-2 focus:ring-white/60"
              >
                <svg className="w-4 h-4 sm:w-[18px] sm:h-[18px] text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 22a2.5 2.5 0 002.45-2h-4.9A2.5 2.5 0 0012 22zm6-6v-5c0-3.07-1.63-5.64-4.5-6.32V4a1.5 1.5 0 00-3 0v.68C7.64 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z" />
                </svg>
                <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-orange-500 ring-2 ring-brand-600 dark:ring-slate-800" />
              </button>

              {showNotif && (
                <div
                  onMouseLeave={() => setShowNotif(false)}
                  className="absolute right-0 mt-2 w-56 rounded-xl bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 shadow-lg border border-slate-200 dark:border-slate-700 p-3 text-xs z-50"
                >
                  <p className="font-bold text-slate-900 dark:text-white mb-1">
                    {t.nav.notificationsTitle}
                  </p>
                  <p className="text-slate-500 dark:text-slate-400">
                    {t.dashboard.statEvents}: <strong>{totalPlays}</strong> • 6 {t.dashboard.statQuizzes} (60 {t.dashboard.statQuestions})
                  </p>
                </div>
              )}
            </div>

            {/* White Circle '?' Help Icon */}
            <button
              type="button"
              onClick={onOpenHelp}
              title={t.nav.helpTitle}
              aria-label={t.nav.helpTitle}
              className="hidden sm:flex w-5 h-5 rounded-full bg-white text-brand-600 dark:text-slate-900 font-extrabold text-xs items-center justify-center hover:scale-105 transition-transform focus:outline-none focus:ring-2 focus:ring-white/60"
            >
              ?
            </button>

            {/* Dark / Light Mode Toggle */}
            <ThemeToggle
              darkMode={darkMode}
              onToggle={onToggleTheme}
              labelLight={t.nav.switchToLight}
              labelDark={t.nav.switchToDark}
            />

            {/* Dark Navy Initials Avatar Circle (like 'NM' in reference) */}
            <div
              className="w-8 h-8 rounded-full bg-[#182052] border border-white/20 flex items-center justify-center text-[11px] font-bold tracking-wider select-none shrink-0"
              title={username ? `${t.nav.playingAs}: ${username}` : t.nav.guestPlayer}
            >
              {getInitials(username)}
            </div>
          </div>
        </div>

        {/* Bottom row: 4 Left-aligned Tabs with flush bottom white underline */}
        <nav
          aria-label="Main navigation"
          className="flex items-center gap-6 sm:gap-10 mt-1 overflow-x-auto no-scrollbar"
        >
          {navTabs.map((tab) => {
            const isActive = activeTabId === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onNavigate(tab.id)}
                className={`relative py-2.5 text-[11px] sm:text-xs font-semibold tracking-wider uppercase whitespace-nowrap transition-colors focus:outline-none ${isActive ? 'text-white' : 'text-indigo-100/75 hover:text-white'
                  }`}
              >
                {tab.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[3px] bg-white rounded-t-sm" />
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
