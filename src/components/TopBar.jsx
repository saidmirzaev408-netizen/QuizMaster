import { useState, useEffect, useRef } from 'react';
import { LANGUAGES } from '../data/translations';
import { quizData } from '../data/quizData';
import {
  getCategoryInfo,
  getInitials,
  formatDate,
  readStorage,
  writeStorage
} from '../utils/helpers';

const READ_NOTIFS_STORAGE_KEY = 'quizmaster_read_notifs';

/**
 * TopBar Component
 * EduNova AI-inspired crisp white top bar with:
 * - Interactive Search input ('⌘ K')
 * - UZ / RU / EN language switcher
 * - Fully working Notification Center (live unread badge, mark-as-read, clickable alerts, click-outside close)
 * - Ustoz AI chat shortcut, Dark/Light mode toggle, and Profile Logout dropdown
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
  const [readNotifIds, setReadNotifIds] = useState(() =>
    readStorage(READ_NOTIFS_STORAGE_KEY, [])
  );

  const searchInputRef = useRef(null);
  const notifRef = useRef(null);
  const profileRef = useRef(null);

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

  // Close Notification or Profile dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setShowNotif(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setShowProfileMenu(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Localized labels for the Notification Center
  const notifLabels =
    language === 'ru'
      ? {
        markAllRead: 'Прочитать все',
        allCaughtUp: 'Все уведомления прочитаны!',
        newBadge: 'Новое',
        aiTitle: `${t.ustozAi.name} онлайн`,
        aiDesc: 'Голосовой наставник и мини-тесты готовы к работе.',
        reactTitle: 'Новые тесты: React JS и Tailwind',
        reactDesc: 'Добавлено 20 новых вопросов по современному фронтенду.',
        timerTitle: 'Таймер обновлён до 30 сек',
        timerDesc: 'Теперь на каждый вопрос даётся 30 секунд.',
        cloudTitle: 'Supabase подключён',
        cloudDesc: 'Результаты синхронизируются с облачной базой.'
      }
      : language === 'en'
        ? {
          markAllRead: 'Mark all read',
          allCaughtUp: 'You are all caught up!',
          newBadge: 'New',
          aiTitle: `${t.ustozAi.name} is Online`,
          aiDesc: 'Voice assistant & interactive mini-quizzes are ready.',
          reactTitle: 'New Quizzes: React JS & Tailwind',
          reactDesc: '20 fresh questions added for modern web development.',
          timerTitle: '30-Second Timer Active',
          timerDesc: 'Every quiz question now gives you 30 seconds.',
          cloudTitle: 'Supabase Cloud Connected',
          cloudDesc: 'Your scores sync automatically to the leaderboard.'
        }
        : {
          markAllRead: 'Barchasini o‘qish',
          allCaughtUp: 'Barcha xabarlar o‘qilgan!',
          newBadge: 'Yangi',
          aiTitle: `${t.ustozAi.name} faol`,
          aiDesc: 'Ovozli yordamchi va ichki mini-testlar tayyor.',
          reactTitle: 'Yangi testlar: React JS va Tailwind',
          reactDesc: 'Zamonaviy frontend bo‘yicha 20 ta yangi savol qo‘shildi.',
          timerTitle: '30 soniyalik taymer yoqildi',
          timerDesc: 'Endi har bir savol uchun 30 soniya vaqt beriladi.',
          cloudTitle: 'Supabase bazasi ulandi',
          cloudDesc: 'Test natijalari bulutli reyting bilan sinxronlanadi.'
        };

  // Build live notifications list (latest 2 quiz completions + 4 system/feature notifications = 6 total!)
  const recentAttempts = [...leaderboard]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 2);

  const notifications = [
    ...recentAttempts.map((entry) => {
      const catInfo = getCategoryInfo(entry.category, language);
      return {
        id: `score-${entry.id}`,
        icon: '🏆',
        iconBg: 'bg-amber-50 text-amber-600 dark:bg-amber-900/40 dark:text-amber-300',
        title: `${catInfo.title} — ${entry.score}/100`,
        desc: `${entry.name} • ${entry.timeTaken}s`,
        time: formatDate(entry.date, language),
        action: () => onNavigate('leaderboard')
      };
    }),
    {
      id: 'sys-ustoz-ai',
      icon: '🎙',
      iconBg: 'bg-purple-50 text-purple-600 dark:bg-purple-900/40 dark:text-purple-300',
      title: notifLabels.aiTitle,
      desc: notifLabels.aiDesc,
      time: ed.justNow,
      action: () => onOpenUstozAi()
    },
    {
      id: 'sys-react-tailwind',
      icon: '⚛️',
      iconBg: 'bg-cyan-50 text-cyan-600 dark:bg-cyan-900/40 dark:text-cyan-300',
      title: notifLabels.reactTitle,
      desc: notifLabels.reactDesc,
      time: ed.justNow,
      action: () => onSelectCategory('react')
    },
    {
      id: 'sys-timer-30s',
      icon: '⏱',
      iconBg: 'bg-blue-50 text-[#1967E5] dark:bg-blue-900/40 dark:text-sky-300',
      title: notifLabels.timerTitle,
      desc: notifLabels.timerDesc,
      time: ed.justNow,
      action: () => onNavigate('categories')
    },
    {
      id: 'sys-supabase',
      icon: '☁️',
      iconBg: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-300',
      title: notifLabels.cloudTitle,
      desc: notifLabels.cloudDesc,
      time: ed.justNow,
      action: () => onNavigate('leaderboard')
    }
  ];

  const unreadCount = notifications.filter((n) => !readNotifIds.includes(n.id)).length;

  function markSingleRead(id) {
    if (!readNotifIds.includes(id)) {
      const updated = [...readNotifIds, id];
      setReadNotifIds(updated);
      writeStorage(READ_NOTIFS_STORAGE_KEY, updated);
    }
  }

  function handleMarkAllRead() {
    const allIds = Array.from(
      new Set([...readNotifIds, ...notifications.map((n) => n.id)])
    );
    setReadNotifIds(allIds);
    writeStorage(READ_NOTIFS_STORAGE_KEY, allIds);
  }

  function handleNotificationClick(notif) {
    markSingleRead(notif.id);
    setShowNotif(false);
    notif.action?.();
  }

  // Build live search matches across categories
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
    <header className="bg-white/95 dark:bg-[#090C13]/95 backdrop-blur border-b border-slate-200/75 dark:border-white/10 sticky top-0 z-20 px-4 sm:px-7 py-3 transition-colors">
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
            <div className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-[#F5F7FB] dark:bg-[#121621] border border-slate-200/80 dark:border-white/10 focus-within:border-[#1967E5] dark:focus-within:border-amber-400/60 focus-within:bg-white dark:focus-within:bg-[#161B28] transition-all">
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
          {/* Language Pill Switcher */}
          <div className="inline-flex items-center p-0.5 rounded-xl bg-[#F3F6FB] dark:bg-[#141824] border border-slate-200/80 dark:border-white/10">
            {LANGUAGES.map((item) => {
              const active = language === item.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => onChangeLanguage(item.code)}
                  title={item.name}
                  className={`px-2 py-1 rounded-lg text-[11px] font-bold transition-all ${active
                      ? 'bg-[#1967E5] dark:bg-gradient-to-r dark:from-amber-400 dark:to-amber-500 text-white dark:text-slate-950 shadow-sm'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white'
                    }`}
                >
                  {item.short}
                </button>
              );
            })}
          </div>

          {/* Sun / Moon Pill Switch (matching screenshot top-right toggle) */}
          <button
            type="button"
            onClick={onToggleTheme}
            title={darkMode ? t.nav.switchToLight : t.nav.switchToDark}
            aria-label={darkMode ? t.nav.switchToLight : t.nav.switchToDark}
            className="inline-flex items-center gap-1 p-1 rounded-full bg-slate-100 dark:bg-[#151824] border border-slate-200 dark:border-amber-500/35 transition-colors"
          >
            <span
              className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${!darkMode
                  ? 'bg-amber-400 text-slate-950 shadow-sm'
                  : 'text-slate-500'
                }`}
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            </span>
            <span
              className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${darkMode
                  ? 'bg-amber-400/20 text-amber-300 ring-1 ring-amber-400/60 shadow-[0_0_10px_rgba(251,191,36,0.35)]'
                  : 'text-slate-400'
                }`}
            >
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
              </svg>
            </span>
          </button>

          {/* Interactive Notification Bell + Dropdown Panel */}
          <div ref={notifRef} className="relative">
            <button
              type="button"
              onClick={() => {
                setShowNotif((p) => !p);
                setShowProfileMenu(false);
              }}
              aria-label={t.nav.notificationsTitle}
              aria-expanded={showNotif}
              className={`relative p-2 rounded-xl transition-colors focus:outline-none focus:ring-2 focus:ring-[#1967E5]/50 ${showNotif
                  ? 'bg-[#EEF5FF] dark:bg-slate-700 text-[#1967E5] dark:text-sky-400'
                  : 'text-slate-500 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 px-1 min-w-[16px] h-[16px] rounded-full bg-red-500 text-white text-[9.5px] font-extrabold flex items-center justify-center leading-none shadow-sm">
                  {unreadCount}
                </span>
              )}
            </button>

            {showNotif && (
              <div className="absolute right-0 mt-2 w-[310px] sm:w-[345px] rounded-2xl bg-white dark:bg-slate-800 shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden z-50 animate-fade-in">
                {/* Dropdown Header */}
                <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <h3 className="text-xs sm:text-sm font-extrabold text-slate-900 dark:text-white">
                      {t.nav.notificationsTitle}
                    </h3>
                    {unreadCount > 0 && (
                      <span className="px-1.5 py-0.5 rounded-full bg-red-50 dark:bg-red-900/40 text-red-600 dark:text-red-300 text-[10px] font-bold">
                        {unreadCount} {notifLabels.newBadge}
                      </span>
                    )}
                  </div>

                  {unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={handleMarkAllRead}
                      className="text-[11px] font-bold text-[#1967E5] dark:text-sky-400 hover:underline"
                    >
                      {notifLabels.markAllRead}
                    </button>
                  )}
                </div>

                {/* Scrollable Notification Items */}
                <div className="max-h-[340px] overflow-y-auto divide-y divide-slate-100 dark:divide-slate-700/70">
                  {notifications.map((item) => {
                    const isUnread = !readNotifIds.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleNotificationClick(item)}
                        className={`w-full text-left px-4 py-3 flex items-start gap-3 transition-colors hover:bg-slate-50 dark:hover:bg-slate-700/50 ${isUnread ? 'bg-blue-50/40 dark:bg-blue-950/20' : ''
                          }`}
                      >
                        <span
                          className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm shrink-0 ${item.iconBg}`}
                        >
                          {item.icon}
                        </span>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                              {item.title}
                            </p>
                            {isUnread && (
                              <span className="w-2 h-2 rounded-full bg-[#1967E5] shrink-0" />
                            )}
                          </div>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                            {item.desc}
                          </p>
                          <p className="text-[10px] text-slate-400 mt-1">
                            {item.time}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Footer Status */}
                {unreadCount === 0 && (
                  <div className="px-4 py-2.5 bg-slate-50 dark:bg-slate-900/50 text-center text-[11px] font-medium text-emerald-600 dark:text-emerald-400 border-t border-slate-100 dark:border-slate-700">
                    ✓ {notifLabels.allCaughtUp}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Chat Message Bubble Icon -> Opens Ustoz AI */}
          <button
            type="button"
            onClick={onOpenUstozAi}
            title={t.ustozAi.name}
            aria-label={t.ustozAi.name}
            className="hidden sm:inline-flex p-2 rounded-xl text-slate-500 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
          </button>

          {/* Profile Block + Logout Dropdown */}
          <div ref={profileRef} className="relative">
            <button
              type="button"
              onClick={() => {
                setShowProfileMenu((p) => !p);
                setShowNotif(false);
              }}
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
              <div className="absolute right-0 mt-2 w-56 rounded-2xl bg-white dark:bg-slate-800 shadow-xl border border-slate-200 dark:border-slate-700 p-2 text-xs z-50 animate-fade-in">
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
