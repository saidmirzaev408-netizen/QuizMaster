import { useState, useEffect, useRef } from 'react';
import { LANGUAGES } from '../data/translations';
import { quizData } from '../data/quizData';
import { getCategoryInfo, getInitials } from '../utils/helpers';

/**
 * TopBar Component
 * EduNova AI-inspired crisp white top bar:
 * - Left: Mobile menu button + Interactive Search input with '⌘ K' shortcut
 * - Right: UZ/RU/EN switcher, Bell notification with red count badge, Chat bubble (opens Ustoz AI),
 *   Dark/Light mode toggle, and User Profile pill ("Ms. Ria / Student" style)
 */
export default function TopBar({
  language,
  onChangeLanguage,
  darkMode,
  onToggleTheme,
  t,
  username,
  userEmail = '',
  leaderboard = [],
  onOpenMobileMenu,
  onSelectCategory,
  onOpenUstozAi,
  onNavigate,
  onLogout
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [showNotif, setShowNotif] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const searchInputRef = useRef(null);

  const ed = t.edunova;

  // Support Ctrl+K / Cmd+K keyboard shortcut to focus search bar
  useEffect(() => {
    function handleKeyDown(e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Build live search matches across categories & leaderboard players
  const trimmedQ = searchQuery.trim().toLowerCase();
  const matchingCategories = trimmedQ
    ? Object.keys(quizData)
        .map((key) => getCategoryInfo(key, language))
        .filter(
          (info) =>
            info.title.toLowerCase().includes(trimmedQ) ||
            info.subtitle.toLowerCase().includes(trimmedQ) ||
            info.description.toLowerCase().includes(trimmedQ)
        )
    : [];

  const displayName = username?.trim() || ed.roleLabel;

  return (
    <header className="bg-white/95 dark:bg-slate-800/95 backdrop-blur border-b border-slate-200/75 dark:border-slate-700/80 sticky top-0 z-20 px-4 sm:px-7 py-3 transition-colors">
      <div className="flex items-center justify-between gap-3">
        {/* Left: Hamburger (mobile) + Wide Search Bar */}
        <div className="flex items-center gap-3 flex-1 max-w-lg">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open menu"
            className="lg:hidden p-2 rounded-xl bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-200 hover:bg-slate-200"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          {/* Search Box with ⌘K badge */}
          <div className="relative flex-1">
            <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-[#F5F7FB] dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700 focus-within:border-[#1967E5] focus-within:bg-white dark:focus-within:bg-slate-900 transition-all">
              <svg className="w-4 h-4 text-slate-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.35-4.35M17 10.5a6.5 6.5 0 11-13 0 6.5 6.5 0 0113 0z" />
              </svg>
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setTimeout(() => setSearchFocused(false), 160)}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={ed.searchPlaceholder}
                className="w-full bg-transparent text-xs sm:text-[13px] text-slate-800 dark:text-slate-100 placeholder-slate-400 focus:outline-none"
              />
              <kbd className="hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[10px] font-semibold text-slate-400 shrink-0">
                ⌘ K
              </kbd>
            </div>

            {/* Instant Search Dropdown */}
            {searchFocused && trimmedQ && (
              <div className="absolute left-0 right-0 mt-1.5 rounded-xl bg-white dark:bg-slate-800 shadow-lg border border-slate-200 dark:border-slate-700 p-2 z-40 space-y-1">
                {matchingCategories.length === 0 ? (
                  <p className="text-xs text-slate-400 px-3 py-2">
                    {ed.noSearchMatch} &ldquo;{searchQuery}&rdquo;
                  </p>
                ) : (
                  matchingCategories.map((cat) => (
                    <button
                      key={cat.key}
                      type="button"
                      onMouseDown={() => {
                        onSelectCategory(cat.key);
                        setSearchQuery('');
                      }}
                      className="w-full text-left px-3 py-2 rounded-lg hover:bg-[#EEF5FF] dark:hover:bg-slate-700 flex items-center justify-between text-xs"
                    >
                      <span className="font-bold text-slate-800 dark:text-white">
                        {cat.title} — <span className="font-normal text-slate-500">{cat.subtitle}</span>
                      </span>
                      <span className="text-[#1967E5] dark:text-sky-400 font-semibold">
                        {ed.startSearchBtn}
                      </span>
                    </button>
                  ))
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right Utility Icons + Language Pills + Profile */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Light/Dark Clean Language Pill Switcher */}
          <div className="inline-flex items-center p-0.5 rounded-xl bg-[#F3F6FB] dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700">
            {LANGUAGES.map((item) => {
              const active = language === item.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => onChangeLanguage(item.code)}
                  title={item.name}
                  className={`px-2 py-1 rounded-lg text-[11px] font-bold transition-all ${
                    active
                      ? 'bg-[#1967E5] text-white shadow-sm'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white'
                  }`}
                >
                  {item.short}
                </button>
              );
            })}
          </div>

          {/* Notification Bell with Red Count Badge ('6') */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowNotif((p) => !p)}
              aria-label={t.nav.notificationsTitle}
              className="relative p-2 rounded-xl text-slate-500 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              <span className="absolute top-1 right-1 px-1 min-w-[15px] h-[15px] rounded-full bg-red-500 text-white text-[9px] font-extrabold flex items-center justify-center leading-none">
                {Object.keys(quizData).length}
              </span>
            </button>

            {showNotif && (
              <div
                onMouseLeave={() => setShowNotif(false)}
                className="absolute right-0 mt-2 w-64 rounded-2xl bg-white dark:bg-slate-800 shadow-xl border border-slate-200 dark:border-slate-700 p-3.5 text-xs z-50"
              >
                <p className="font-bold text-slate-900 dark:text-white mb-1">
                  {t.nav.notificationsTitle}
                </p>
                <p className="text-slate-500 dark:text-slate-400">
                  6 {ed.metric1Title} • 60 {ed.rowTotalQ} • {leaderboard.length} {ed.rowAttempts}
                </p>
              </div>
            )}
          </div>

          {/* Chat Message Bubble Icon -> Opens Ustoz AI */}
          <button
            type="button"
            onClick={onOpenUstozAi}
            title={t.ustozAi.name}
            aria-label={t.ustozAi.name}
            className="hidden sm:inline-flex p-2 rounded-xl text-slate-500 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </button>

          {/* Dark / Light Mode Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            title={darkMode ? t.nav.switchToLight : t.nav.switchToDark}
            aria-label={darkMode ? t.nav.switchToLight : t.nav.switchToDark}
            className="p-2 rounded-xl text-slate-500 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
          >
            {darkMode ? (
              <svg className="w-5 h-5 text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            )}
          </button>

          {/* Profile Block + Logout Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowProfileMenu((p) => !p)}
              className="flex items-center gap-2.5 pl-2 pr-1.5 py-1 rounded-xl hover:bg-slate-100/80 dark:hover:bg-slate-700/60 transition-colors text-left"
            >
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#1967E5] to-[#7C3AED] text-white text-xs font-extrabold flex items-center justify-center ring-2 ring-blue-100 dark:ring-slate-700 shrink-0">
                {getInitials(displayName)}
              </div>
              <div className="hidden md:block leading-tight">
                <p className="text-xs font-bold text-slate-800 dark:text-white truncate max-w-[110px]">
                  {displayName}
                </p>
                <p className="text-[10.5px] text-slate-400">{ed.roleLabel}</p>
              </div>
              <svg className="hidden md:block w-3.5 h-3.5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {showProfileMenu && (
              <div
                onMouseLeave={() => setShowProfileMenu(false)}
                className="absolute right-0 mt-2 w-56 rounded-2xl bg-white dark:bg-slate-800 shadow-xl border border-slate-200 dark:border-slate-700 p-2 text-xs z-50"
              >
                <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-700">
                  <p className="font-bold text-slate-900 dark:text-white truncate">
                    {displayName}
                  </p>
                  {userEmail && (
                    <p className="text-[11px] text-slate-400 truncate mt-0.5">
                      {userEmail}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setShowProfileMenu(false);
                    onNavigate('leaderboard');
                  }}
                  className="w-full text-left px-3 py-2 mt-1 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 font-medium text-slate-700 dark:text-slate-200"
                >
                  {ed.menuStudents}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setShowProfileMenu(false);
                    onLogout?.();
                  }}
                  className="w-full text-left px-3 py-2 rounded-xl hover:bg-red-50 dark:hover:bg-red-950/40 font-bold text-red-600 dark:text-red-400 flex items-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  <span>{t.auth.logoutBtn}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

