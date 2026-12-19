import { useState } from 'react';
import CategoryIcon from './CategoryIcon';
import { quizData } from '../data/quizData';
import { getCategoryInfo, getInitials, formatDate } from '../utils/helpers';

/**
 * Vector Teacher / Mentor Illustration matching the Hero Greeting Card in EduNova AI screenshot
 */
function MentorHeroIllustration() {
  return (
    <svg
      className="w-28 sm:w-36 h-32 sm:h-40 shrink-0 select-none drop-shadow-sm -mb-6"
      viewBox="0 0 180 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Soft background circle glow */}
      <circle cx="90" cy="105" r="68" fill="#DCEBFF" opacity="0.7" />
      {/* Hair back */}
      <path d="M58 64 C52 95, 54 122, 62 132 L118 132 C126 120, 127 92, 121 64 Z" fill="#4A2C2A" />
      {/* Neck & White Shirt */}
      <rect x="81" y="92" width="18" height="20" rx="6" fill="#F7C5A8" />
      <path d="M65 114 L90 145 L115 114 Z" fill="#FFFFFF" />
      {/* Sky-Blue Blazer */}
      <path
        d="M42 198 L48 128 C50 116, 62 110, 75 110 L90 138 L105 110 C118 110, 130 116, 132 128 L138 198 Z"
        fill="#7FB3E6"
      />
      {/* Blazer Lapels */}
      <path d="M75 110 L90 144 L66 138 Z" fill="#5D96D1" />
      <path d="M105 110 L90 144 L114 138 Z" fill="#5D96D1" />
      {/* Dark Folder / Tablet held in left arm */}
      <rect x="52" y="138" width="44" height="54" rx="5" transform="rotate(-6 52 138)" fill="#1E293B" stroke="#CBD5E1" strokeWidth="2" />
      {/* Left Hand holding folder */}
      <circle cx="88" cy="166" r="8.5" fill="#F7C5A8" />
      {/* Pointing Right Arm & Hand (pointing up with inspiration!) */}
      <path d="M126 154 L147 118" stroke="#7FB3E6" strokeWidth="17" strokeLinecap="round" />
      <circle cx="150" cy="108" r="8" fill="#F7C5A8" />
      <line x1="151" y1="104" x2="152" y2="91" stroke="#F7C5A8" strokeWidth="5.5" strokeLinecap="round" />
      {/* Face */}
      <rect x="65" y="42" width="50" height="56" rx="24" fill="#FAD2B8" />
      {/* Hair bangs */}
      <path d="M63 62 C65 38, 115 36, 117 62 C106 49, 95 48, 86 54 C77 48, 69 53, 63 62 Z" fill="#5C3834" />
      {/* Stylish Glasses */}
      <rect x="71" y="63" width="15" height="11" rx="4" stroke="#334155" strokeWidth="2.2" fill="#FFFFFF" fillOpacity="0.35" />
      <rect x="94" y="63" width="15" height="11" rx="4" stroke="#334155" strokeWidth="2.2" fill="#FFFFFF" fillOpacity="0.35" />
      <line x1="86" y1="68" x2="94" y2="68" stroke="#334155" strokeWidth="2.2" />
      {/* Eyes & Warm Smile */}
      <circle cx="78.5" cy="68.5" r="2" fill="#1E293B" />
      <circle cx="101.5" cy="68.5" r="2" fill="#1E293B" />
      <path d="M83 83 Q90 89 97 83" stroke="#C25E50" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    </svg>
  );
}

/**
 * Royal-Blue Circular Progress Ring matching "76% Submitted" in EduNova AI screenshot
 */
function BlueSubmissionRing({ percentage, label }) {
  const size = 108;
  const stroke = 9;
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const clamped = Math.min(100, Math.max(0, percentage));
  const offset = c - (clamped / 100) * c;

  return (
    <div className="relative inline-flex items-center justify-center shrink-0">
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="transparent"
          stroke="currentColor"
          strokeWidth={stroke}
          className="text-slate-200 dark:text-slate-700"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="transparent"
          stroke="#1967E5"
          strokeWidth={stroke}
          strokeDasharray={c}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 0.6s ease-out' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="text-xl font-extrabold text-slate-900 dark:text-white leading-none">
          {clamped}%
        </span>
        <span className="text-[10px] font-medium text-slate-400 mt-1">
          {label}
        </span>
      </div>
    </div>
  );
}

/**
 * Home Component — EduNova AI Bento Dashboard Layout
 */
export default function Home({
  stats,
  leaderboard,
  language,
  t,
  username,
  onSelectCategory,
  onBrowseCategories,
  onViewLeaderboard,
  onViewReports,
  onOpenUstozAi
}) {
  const ed = t.edunova;
  const displayName = username?.trim() || ed.roleLabel;

  // Interactive calendar state (defaults to current month/year)
  const today = new Date();
  const [calYear, setCalYear] = useState(today.getFullYear());
  const [calMonth, setCalMonth] = useState(today.getMonth());

  function changeMonth(delta) {
    const next = new Date(calYear, calMonth + delta, 1);
    setCalYear(next.getFullYear());
    setCalMonth(next.getMonth());
  }

  // Build calendar grid cells
  const firstDayOfMonth = new Date(calYear, calMonth, 1).getDay();
  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
  const daysInPrevMonth = new Date(calYear, calMonth, 0).getDate();

  const calendarCells = [];
  for (let i = firstDayOfMonth - 1; i >= 0; i--) {
    calendarCells.push({ day: daysInPrevMonth - i, current: false });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    const isToday =
      d === today.getDate() &&
      calMonth === today.getMonth() &&
      calYear === today.getFullYear();
    calendarCells.push({
      day: d,
      current: true,
      isToday,
      hasDot: d % 4 === 0 || isToday
    });
  }
  while (calendarCells.length < 35) {
    calendarCells.push({
      day: calendarCells.length - (firstDayOfMonth + daysInMonth) + 1,
      current: false
    });
  }

  // Launch a random quiz immediately for "AI Quiz Generator"
  function handleRandomQuiz() {
    const keys = Object.keys(quizData);
    const pick = keys[Math.floor(Math.random() * keys.length)];
    onSelectCategory(pick);
  }

  // Compute overall submission & accuracy metrics
  const totalAttempts = leaderboard.length;
  const totalCorrect = leaderboard.reduce(
    (sum, item) => sum + Math.round((item.score || 0) / 10),
    0
  );
  const overallAccuracy =
    totalAttempts > 0
      ? Math.round(
          leaderboard.reduce((sum, item) => sum + (item.score || 0), 0) / totalAttempts
        )
      : 76;

  // Compute Average % and Top Score % per category for Paired Vertical Bar Chart
  const chartCategories = ['html', 'css', 'javascript', 'react', 'tailwind'];
  const barStats = chartCategories.map((catKey) => {
    const matches = leaderboard.filter((e) => e.category === catKey);
    const top = matches.length > 0 ? Math.max(...matches.map((m) => m.score)) : 65;
    const avg =
      matches.length > 0
        ? Math.round(matches.reduce((s, m) => s + m.score, 0) / matches.length)
        : 50;
    const shortTitle =
      catKey === 'javascript'
        ? 'JS'
        : catKey === 'tailwind'
        ? 'TW'
        : getCategoryInfo(catKey, language).title;
    return { key: catKey, label: shortTitle, avg, top };
  });

  // Top 3 Quizzers for "AI Quizzer Highlights" card
  const sortedQuizzers = [...leaderboard].sort((a, b) =>
    b.score !== a.score ? b.score - a.score : a.timeTaken - b.timeTaken
  );
  const highlightQuizzers = sortedQuizzers.slice(0, 3);

  // Recent 4 submissions for "Notifications" card
  const recentSubmissions = [...leaderboard]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 4);

  // Quick Links 7 tiles
  const quickLinkItems = [
    ...Object.keys(quizData).map((catKey) => {
      const info = getCategoryInfo(catKey, language);
      return {
        id: catKey,
        title: info.title,
        iconBg: info.iconBg,
        onClick: () => onSelectCategory(catKey),
        isAi: false
      };
    }),
    {
      id: 'ustoz_ai',
      title: t.ustozAi.name,
      iconBg: 'bg-purple-50 text-purple-600 dark:bg-purple-900/30 dark:text-purple-300',
      onClick: onOpenUstozAi,
      isAi: true
    }
  ];

  // Upcoming / Featured Quizzes list (4 items with pastel date-style badges)
  const upcomingQuizzes = [
    { key: 'react', code: 'RCT', num: '10', badge: 'bg-blue-50 text-blue-600 dark:bg-blue-900/40 dark:text-blue-300' },
    { key: 'tailwind', code: 'TW', num: '10', badge: 'bg-purple-50 text-purple-600 dark:bg-purple-900/40 dark:text-purple-300' },
    { key: 'javascript', code: 'JS', num: '10', badge: 'bg-amber-50 text-amber-600 dark:bg-amber-900/40 dark:text-amber-300' },
    { key: 'informatika', code: 'CS', num: '10', badge: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-300' }
  ];

  // Today's Schedule slots (Right column)
  const scheduleSlots = [
    { time1: '08:30', time2: '09:15', key: 'html', active: false },
    { time1: '09:30', time2: '10:15', key: 'react', active: true },
    { time1: '11:15', time2: '12:00', key: 'tailwind', active: false },
    { time1: '14:00', time2: '14:45', key: 'informatika', active: false }
  ];

  return (
    <div className="animate-fade-in space-y-4">
      {/* Top Page Title */}
      <h1 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
        {ed.pageHeading}
      </h1>

      {/* 12-Column Outer Grid: Main Bento Area (9 cols) + Right Calendar/Schedule Column (3 cols) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
        {/* ===================================================================
            LEFT / CENTER MAIN BENTO AREA (9 Columns)
           =================================================================== */}
        <div className="xl:col-span-9 space-y-5">
          {/* ROW 1: Hero Greeting Banner (8 cols) + 2 Stacked AI Action Cards (4 cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Hero Greeting Card */}
            <div className="lg:col-span-8 rounded-2xl bg-gradient-to-r from-[#E8F2FF] via-[#F1F7FF] to-[#E3EEFF] dark:from-slate-800 dark:via-slate-800 dark:to-indigo-950/70 border border-blue-100 dark:border-slate-700 px-5 sm:px-7 pt-5 pb-6 flex items-center justify-between gap-4 relative overflow-hidden shadow-sm">
              {/* Decorative background graduation cap watermark */}
              <svg
                className="absolute right-4 top-3 w-24 h-24 text-blue-300/25 dark:text-indigo-400/10 pointer-events-none"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3z" />
              </svg>

              <MentorHeroIllustration />

              <div className="flex-1 min-w-0 z-10 space-y-2">
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white leading-snug">
                  {ed.greetingMorning}, {displayName}! <span className="inline-block">👋</span>
                </h2>
                <p className="text-xs sm:text-sm font-medium text-slate-600 dark:text-slate-300">
                  {ed.heroTagline}
                </p>
                <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed">
                  {ed.heroSummaryStart}
                  <strong className="text-[#1967E5] dark:text-sky-400 font-bold">
                    {ed.heroSummaryQuizzes}
                  </strong>
                  {ed.heroSummaryMid}
                  <strong className="text-[#1967E5] dark:text-sky-400 font-bold">
                    {ed.heroSummaryQuestions}
                  </strong>
                </p>

                <div className="pt-2 flex justify-end">
                  <button
                    type="button"
                    onClick={onBrowseCategories}
                    className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2.5 rounded-xl bg-[#1967E5] hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-500/20 transition-all hover:-translate-y-0.5"
                  >
                    <span>{ed.heroCta}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right 2 Stacked AI Action Cards */}
            <div className="lg:col-span-4 flex flex-col justify-between gap-3.5">
              {/* AI Card 1: Ustoz AI Mentor */}
              <div className="flex-1 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/75 dark:border-slate-700 p-4 shadow-sm flex flex-col justify-between">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-300 flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.9">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-xs sm:text-[13px] font-extrabold text-slate-900 dark:text-white">
                      {ed.aiCard1Title}
                    </h3>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                      {ed.aiCard1Desc}
                    </p>
                  </div>
                </div>
                <div className="mt-3">
                  <button
                    type="button"
                    onClick={onOpenUstozAi}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#EEF5FF] hover:bg-blue-100 dark:bg-blue-950/60 dark:hover:bg-blue-900/60 text-[#1967E5] dark:text-sky-300 text-[11px] font-bold transition-colors"
                  >
                    <span>{ed.aiCard1Btn}</span>
                    <span>›</span>
                  </button>
                </div>
              </div>

              {/* AI Card 2: AI Quiz Generator */}
              <div className="flex-1 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/75 dark:border-slate-700 p-4 shadow-sm flex flex-col justify-between">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-900/30 text-[#1967E5] dark:text-sky-300 flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.9">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-xs sm:text-[13px] font-extrabold text-slate-900 dark:text-white">
                      {ed.aiCard2Title}
                    </h3>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">
                      {ed.aiCard2Desc}
                    </p>
                  </div>
                </div>
                <div className="mt-3">
                  <button
                    type="button"
                    onClick={handleRandomQuiz}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#EEF5FF] hover:bg-blue-100 dark:bg-blue-950/60 dark:hover:bg-blue-900/60 text-[#1967E5] dark:text-sky-300 text-[11px] font-bold transition-colors"
                  >
                    <span>{ed.aiCard2Btn}</span>
                    <span>›</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* ROW 2: 4 Pastel Tinted Metric Cards with SVG Sparklines */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Metric 1: Blue */}
            <button
              type="button"
              onClick={onBrowseCategories}
              className="text-left rounded-2xl bg-gradient-to-br from-white via-white to-[#EAF3FF] dark:from-slate-800 dark:to-slate-800 border border-blue-100/90 dark:border-slate-700 p-4 shadow-sm hover:shadow-md transition-all"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-[11px] font-bold text-slate-600 dark:text-slate-300">
                    {ed.metric1Title}
                  </p>
                  <p className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
                    {stats.totalQuizzes}
                  </p>
                </div>
                <span className="w-9 h-9 rounded-xl bg-blue-100/80 dark:bg-blue-900/40 text-[#1967E5] dark:text-sky-300 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.9">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </span>
              </div>
              <div className="mt-3 flex items-end justify-between gap-2">
                <span className="text-[10.5px] text-slate-500 dark:text-slate-400 leading-tight">
                  {ed.metric1Sub}
                </span>
                <svg className="w-16 h-6 text-[#1967E5] shrink-0" fill="none" viewBox="0 0 70 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" d="M2 20 Q14 10 24 15 T46 8 T68 11" />
                </svg>
              </div>
            </button>

            {/* Metric 2: Mint-Emerald */}
            <button
              type="button"
              onClick={onBrowseCategories}
              className="text-left rounded-2xl bg-gradient-to-br from-white via-white to-[#E8FBF2] dark:from-slate-800 dark:to-slate-800 border border-emerald-100/90 dark:border-slate-700 p-4 shadow-sm hover:shadow-md transition-all"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                    {ed.metric2Title}
                  </p>
                  <p className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
                    {stats.totalQuestions}
                  </p>
                </div>
                <span className="w-9 h-9 rounded-xl bg-emerald-100/80 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-300 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.9">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </span>
              </div>
              <div className="mt-3 flex items-end justify-between gap-2">
                <span className="text-[10.5px] text-slate-500 dark:text-slate-400 leading-tight">
                  {ed.metric2Sub}
                </span>
                <svg className="w-16 h-6 text-emerald-500 shrink-0" fill="none" viewBox="0 0 70 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" d="M2 19 Q16 18 26 11 T48 13 T68 5" />
                </svg>
              </div>
            </button>

            {/* Metric 3: Lavender-Purple */}
            <button
              type="button"
              onClick={onViewLeaderboard}
              className="text-left rounded-2xl bg-gradient-to-br from-white via-white to-[#F4EDFF] dark:from-slate-800 dark:to-slate-800 border border-purple-100/90 dark:border-slate-700 p-4 shadow-sm hover:shadow-md transition-all"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-[11px] font-bold text-purple-700 dark:text-purple-300">
                    {ed.metric3Title}
                  </p>
                  <p className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
                    {stats.totalPlayers}
                  </p>
                </div>
                <span className="w-9 h-9 rounded-xl bg-purple-100/80 dark:bg-purple-900/40 text-purple-600 dark:text-purple-300 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.9">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                  </svg>
                </span>
              </div>
              <div className="mt-3 flex items-end justify-between gap-2">
                <span className="text-[10.5px] text-slate-500 dark:text-slate-400 leading-tight">
                  {ed.metric3Sub(totalAttempts)}
                </span>
                <svg className="w-16 h-6 text-purple-500 shrink-0" fill="none" viewBox="0 0 70 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" d="M2 18 Q18 14 30 16 T52 10 T68 12" />
                </svg>
              </div>
            </button>

            {/* Metric 4: Warm-Amber */}
            <button
              type="button"
              onClick={onViewReports}
              className="text-left rounded-2xl bg-gradient-to-br from-white via-white to-[#FFF7E6] dark:from-slate-800 dark:to-slate-800 border border-amber-100/90 dark:border-slate-700 p-4 shadow-sm hover:shadow-md transition-all"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-[11px] font-bold text-amber-700 dark:text-amber-400">
                    {ed.metric4Title}
                  </p>
                  <p className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1">
                    {stats.bestScore !== null ? stats.bestScore : 90}
                  </p>
                </div>
                <span className="w-9 h-9 rounded-xl bg-amber-100/80 dark:bg-amber-900/40 text-amber-600 dark:text-amber-300 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.9">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </span>
              </div>
              <div className="mt-3 flex items-end justify-between gap-2">
                <span className="text-[10.5px] text-slate-500 dark:text-slate-400 leading-tight">
                  {ed.metric4Sub}
                </span>
                <svg className="w-16 h-6 text-amber-500 shrink-0" fill="none" viewBox="0 0 70 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" d="M2 19 Q16 12 28 17 T50 9 T68 7" />
                </svg>
              </div>
            </button>
          </div>

          {/* ROW 3: Quick Links (7 White Icon Tiles) */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">
                {ed.quickLinksTitle}
              </h3>
              <button
                type="button"
                onClick={onBrowseCategories}
                className="text-xs font-semibold text-[#1967E5] dark:text-sky-400 hover:underline inline-flex items-center gap-1"
              >
                <span>{ed.customizeLabel}</span>
                <span>→</span>
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
              {quickLinkItems.map((tile) => (
                <button
                  key={tile.id}
                  type="button"
                  onClick={tile.onClick}
                  className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200/75 dark:border-slate-700 p-3.5 flex flex-col items-center justify-center gap-2 shadow-sm hover:shadow-md hover:border-blue-300 dark:hover:border-sky-500 hover:-translate-y-0.5 transition-all"
                >
                  <span className={`w-9 h-9 rounded-xl flex items-center justify-center ${tile.iconBg}`}>
                    {tile.isAi ? (
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.9">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 14a3 3 0 003-3V5a3 3 0 00-6 0v6a3 3 0 003 3zm5-3a5 5 0 01-10 0H5a7 7 0 006 6.92V21h2v-3.08A7 7 0 0019 11h-2z" />
                      </svg>
                    ) : (
                      <CategoryIcon categoryKey={tile.id} className="w-5 h-5" />
                    )}
                  </span>
                  <span className="text-[11.5px] font-bold text-slate-700 dark:text-slate-200 truncate max-w-full">
                    {tile.title}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* ROW 4: 3 Analytics Cards (Upcoming Quizzes + Blue Donut Submissions + Paired Bar Chart) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Card 1: Upcoming / Recommended Quizzes */}
            <div className="lg:col-span-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/75 dark:border-slate-700 p-4 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3.5">
                  <h3 className="text-[13.5px] font-extrabold text-slate-900 dark:text-white">
                    {ed.upcomingTitle}
                  </h3>
                  <button
                    type="button"
                    onClick={onBrowseCategories}
                    className="text-[11px] font-bold text-[#1967E5] dark:text-sky-400 hover:underline"
                  >
                    {ed.viewAll}
                  </button>
                </div>

                <div className="space-y-3">
                  {upcomingQuizzes.map((item) => {
                    const info = getCategoryInfo(item.key, language);
                    return (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() => onSelectCategory(item.key)}
                        className="w-full text-left flex items-center gap-3 group hover:bg-slate-50 dark:hover:bg-slate-700/40 p-1 -m-1 rounded-xl transition-colors"
                      >
                        <div className={`w-10 h-10 rounded-xl flex flex-col items-center justify-center leading-none shrink-0 ${item.badge}`}>
                          <span className="text-[9px] font-bold uppercase">{item.code}</span>
                          <span className="text-xs font-extrabold mt-0.5">{item.num}</span>
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-slate-800 dark:text-slate-100 group-hover:text-[#1967E5] dark:group-hover:text-sky-400 truncate">
                            {info.title} — {info.subtitle}
                          </p>
                          <p className="text-[10.5px] text-slate-400 truncate mt-0.5">
                            {ed.roomLabel}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={onBrowseCategories}
                className="mt-4 w-full py-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 text-xs font-bold text-[#1967E5] dark:text-sky-400 transition-colors"
              >
                {ed.viewFullQuizzes}
              </button>
            </div>

            {/* Card 2: Quiz Submissions (Blue Donut + 4 Metric Rows) */}
            <div className="lg:col-span-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/75 dark:border-slate-700 p-4 shadow-sm flex flex-col justify-between">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-[13.5px] font-extrabold text-slate-900 dark:text-white">
                  {ed.submissionsTitle}
                </h3>
                <button
                  type="button"
                  onClick={onViewReports}
                  className="text-[11px] font-bold text-[#1967E5] dark:text-sky-400 hover:underline"
                >
                  {ed.viewAll}
                </button>
              </div>

              <div className="my-auto flex items-center justify-between gap-3 py-2">
                <BlueSubmissionRing
                  percentage={overallAccuracy}
                  label={ed.submittedLabel}
                />

                <div className="flex-1 space-y-2.5 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 dark:text-slate-400">{ed.rowTotalQ}</span>
                    <strong className="font-extrabold text-slate-800 dark:text-white">
                      {stats.totalQuestions}
                    </strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 dark:text-slate-400">{ed.rowCorrect}</span>
                    <strong className="font-extrabold text-emerald-600 dark:text-emerald-400">
                      {totalCorrect}
                    </strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 dark:text-slate-400">{ed.rowAttempts}</span>
                    <strong className="font-extrabold text-[#1967E5] dark:text-sky-400">
                      {totalAttempts}
                    </strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-500 dark:text-slate-400">{ed.rowBest}</span>
                    <strong className="font-extrabold text-amber-600 dark:text-amber-400">
                      {stats.bestScore ?? 90}
                    </strong>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 3: Category Performance Overview (Paired Vertical Column Bar Chart) */}
            <div className="lg:col-span-4 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/75 dark:border-slate-700 p-4 shadow-sm flex flex-col justify-between">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-[13.5px] font-extrabold text-slate-900 dark:text-white truncate">
                  {ed.perfTitle}
                </h3>
                <span className="text-[10.5px] text-slate-400 font-medium shrink-0">
                  {t.dashboard.thisMonth}
                </span>
              </div>

              {/* Paired Bars Chart Canvas */}
              <div className="flex items-end gap-2 h-32 pt-2 px-1 border-b border-slate-100 dark:border-slate-700">
                <div className="flex flex-col justify-between h-full text-[9px] text-slate-400 pr-1 pb-1 select-none">
                  <span>100</span>
                  <span>50</span>
                  <span>0</span>
                </div>

                <div className="flex-1 flex items-end justify-around h-full pb-1">
                  {barStats.map((b) => (
                    <button
                      key={b.key}
                      type="button"
                      onClick={() => onSelectCategory(b.key)}
                      title={`${b.label}: ${b.avg}% / ${b.top}%`}
                      className="flex flex-col items-center gap-1 h-full justify-end group"
                    >
                      <div className="flex items-end gap-1 h-[96px]">
                        <span
                          className="w-2.5 rounded-t bg-[#1967E5] group-hover:bg-blue-700 transition-all duration-500"
                          style={{ height: `${Math.max(12, b.avg)}%` }}
                        />
                        <span
                          className="w-2.5 rounded-t bg-[#93C5FD] dark:bg-sky-400/60 transition-all duration-500"
                          style={{ height: `${Math.max(16, b.top)}%` }}
                        />
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* X-axis Labels */}
              <div className="flex items-center justify-around pl-6 pt-1.5 text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                {barStats.map((b) => (
                  <span key={b.key}>{b.label}</span>
                ))}
              </div>

              {/* Bottom Legend */}
              <div className="flex items-center justify-center gap-4 mt-2.5 text-[10px] font-semibold text-slate-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#1967E5]" />
                  {ed.legendAvg}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-sm bg-[#93C5FD]" />
                  {ed.legendTop}
                </span>
              </div>
            </div>
          </div>

          {/* ROW 5: Bottom 2 Cards (AI Quizzer Highlights + Notifications) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Left: AI Quizzer Highlights */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/75 dark:border-slate-700 p-4 shadow-sm">
              <div className="flex items-center justify-between mb-3.5">
                <h3 className="text-[13.5px] font-extrabold text-slate-900 dark:text-white flex items-center gap-1.5">
                  <span className="w-5 h-5 rounded-md bg-rose-50 dark:bg-rose-900/40 text-rose-500 flex items-center justify-center text-xs">
                    ★
                  </span>
                  <span>{ed.alertsTitle}</span>
                </h3>
                <button
                  type="button"
                  onClick={onViewLeaderboard}
                  className="text-[11px] font-bold text-[#1967E5] dark:text-sky-400 hover:underline"
                >
                  {ed.viewAll}
                </button>
              </div>

              <div className="space-y-3">
                {highlightQuizzers.length === 0 ? (
                  <p className="text-xs text-slate-400 py-4 text-center">
                    {t.categories.noAttempts}
                  </p>
                ) : (
                  highlightQuizzers.map((entry, idx) => {
                    const catInfo = getCategoryInfo(entry.category, language);
                    const badgeStyle =
                      idx === 0
                        ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/40 dark:text-emerald-300'
                        : idx === 1
                        ? 'bg-blue-50 text-[#1967E5] dark:bg-blue-900/40 dark:text-sky-300'
                        : 'bg-amber-50 text-amber-600 dark:bg-amber-900/40 dark:text-amber-300';
                    const badgeText =
                      idx === 0 ? ed.badgeHigh : idx === 1 ? ed.badgeMed : ed.badgeLow;

                    return (
                      <div
                        key={entry.id}
                        className="flex items-center justify-between gap-3 p-2 rounded-xl bg-slate-50/70 dark:bg-slate-700/35"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#1967E5] to-indigo-600 text-white text-xs font-extrabold flex items-center justify-center shrink-0">
                            {getInitials(entry.name)}
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-slate-800 dark:text-white truncate">
                              {entry.name}
                            </p>
                            <p className="text-[10.5px] text-slate-400 truncate">
                              {catInfo.title} • {entry.score} {t.dashboard.pts}
                            </p>
                          </div>
                        </div>
                        <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold shrink-0 ${badgeStyle}`}>
                          {badgeText}
                        </span>
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            {/* Right: Recent Quiz Notifications */}
            <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/75 dark:border-slate-700 p-4 shadow-sm">
              <div className="flex items-center justify-between mb-3.5">
                <h3 className="text-[13.5px] font-extrabold text-slate-900 dark:text-white">
                  {ed.notifTitle}
                </h3>
                <button
                  type="button"
                  onClick={onViewLeaderboard}
                  className="text-[11px] font-bold text-[#1967E5] dark:text-sky-400 hover:underline"
                >
                  {ed.viewAll}
                </button>
              </div>

              <div className="space-y-3">
                {recentSubmissions.map((entry, idx) => {
                  const catInfo = getCategoryInfo(entry.category, language);
                  return (
                    <div key={entry.id} className="flex items-center justify-between gap-2.5">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${catInfo.iconBg}`}>
                          <CategoryIcon categoryKey={entry.category} className="w-4 h-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-slate-800 dark:text-slate-100 truncate">
                            {catInfo.title} — {entry.score}/100
                          </p>
                          <p className="text-[10.5px] text-slate-400 truncate">
                            {entry.name} • {entry.timeTaken}s
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <span className="text-[10px] text-slate-400">
                          {formatDate(entry.date, language)}
                        </span>
                        {idx < 2 && (
                          <span className="w-2 h-2 rounded-full bg-[#1967E5]" />
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* ===================================================================
            RIGHT SIDEBAR COLUMN: CALENDAR + TODAY'S SCHEDULE + SMART REMINDERS
           =================================================================== */}
        <div className="xl:col-span-3 space-y-5">
          {/* Widget 1: Interactive Monthly Calendar */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/75 dark:border-slate-700 p-4 shadow-sm">
            <h3 className="text-[13.5px] font-extrabold text-slate-900 dark:text-white mb-2.5">
              {ed.calendarTitle}
            </h3>

            <div className="flex items-center justify-between mb-3 px-1">
              <button
                type="button"
                onClick={() => changeMonth(-1)}
                className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-500 text-xs font-bold"
                aria-label="Previous month"
              >
                ‹
              </button>
              <span className="text-xs font-extrabold text-slate-800 dark:text-white">
                {ed.months[calMonth]} {calYear}
              </span>
              <button
                type="button"
                onClick={() => changeMonth(1)}
                className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-500 text-xs font-bold"
                aria-label="Next month"
              >
                ›
              </button>
            </div>

            <div className="grid grid-cols-7 gap-y-1.5 text-center">
              {ed.weekdays.map((wd) => (
                <span key={wd} className="text-[9.5px] font-bold text-slate-400 pb-1">
                  {wd}
                </span>
              ))}

              {calendarCells.map((cell, idx) => (
                <div key={idx} className="flex flex-col items-center justify-center py-0.5">
                  <span
                    className={`w-7 h-7 rounded-full text-[11px] flex items-center justify-center transition-colors ${
                      cell.isToday
                        ? 'bg-[#1967E5] text-white font-extrabold shadow-sm'
                        : cell.current
                        ? 'text-slate-700 dark:text-slate-200 font-medium hover:bg-slate-100 dark:hover:bg-slate-700'
                        : 'text-slate-300 dark:text-slate-600'
                    }`}
                  >
                    {cell.day}
                  </span>
                  {cell.current && cell.hasDot && !cell.isToday && (
                    <span className="w-1 h-1 rounded-full bg-[#1967E5] mt-0.5" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Widget 2: Today's Schedule */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/75 dark:border-slate-700 p-4 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-[13.5px] font-extrabold text-slate-900 dark:text-white">
                {ed.scheduleTitle}
              </h3>
              <button
                type="button"
                onClick={onBrowseCategories}
                className="text-[10.5px] font-bold text-[#1967E5] dark:text-sky-400 hover:underline"
              >
                {ed.viewAll}
              </button>
            </div>

            <div className="space-y-2.5">
              {scheduleSlots.map((slot) => {
                const info = getCategoryInfo(slot.key, language);
                return (
                  <button
                    key={slot.key}
                    type="button"
                    onClick={() => onSelectCategory(slot.key)}
                    className={`w-full text-left p-2.5 rounded-xl border flex items-center justify-between gap-2 transition-all ${
                      slot.active
                        ? 'bg-[#F0F7FF] dark:bg-blue-950/45 border-[#93C5FD] dark:border-sky-600 shadow-sm'
                        : 'bg-slate-50/70 dark:bg-slate-700/30 border-slate-100 dark:border-slate-700 hover:border-blue-200'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="text-[10px] font-bold text-slate-500 dark:text-slate-400 pr-2 border-r border-slate-200 dark:border-slate-600 leading-tight shrink-0">
                        <p className={slot.active ? 'text-[#1967E5] dark:text-sky-400' : ''}>{slot.time1}</p>
                        <p>{slot.time2}</p>
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-extrabold text-slate-800 dark:text-white truncate">
                          {info.title}
                        </p>
                        <p className="text-[10px] text-slate-400 truncate">
                          {info.subtitle}
                        </p>
                      </div>
                    </div>

                    {slot.active && (
                      <span className="px-2 py-0.5 rounded-md bg-[#1967E5] text-white text-[9.5px] font-extrabold shrink-0">
                        {ed.nowBadge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Widget 3: Smart Reminders */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/75 dark:border-slate-700 p-4 shadow-sm">
            <h3 className="text-[13.5px] font-extrabold text-slate-900 dark:text-white mb-3">
              {ed.remindersTitle}
            </h3>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => onSelectCategory('react')}
                className="w-full text-left p-2.5 rounded-xl bg-purple-50/50 hover:bg-purple-50 dark:bg-slate-700/40 dark:hover:bg-slate-700 flex items-center justify-between gap-2 transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-900/50 text-purple-600 dark:text-purple-300 flex items-center justify-center shrink-0 text-xs font-bold">
                    ⏱
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-800 dark:text-white truncate">
                      {ed.rem1Title}
                    </p>
                    <p className="text-[10px] text-slate-400 truncate">{ed.rem1Sub}</p>
                  </div>
                </div>
                <span className="text-slate-400 text-xs">→</span>
              </button>

              <button
                type="button"
                onClick={onViewReports}
                className="w-full text-left p-2.5 rounded-xl bg-amber-50/50 hover:bg-amber-50 dark:bg-slate-700/40 dark:hover:bg-slate-700 flex items-center justify-between gap-2 transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-8 h-8 rounded-full bg-amber-100 dark:bg-amber-900/50 text-amber-600 dark:text-amber-300 flex items-center justify-center shrink-0 text-xs font-bold">
                    📋
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-800 dark:text-white truncate">
                      {ed.rem2Title}
                    </p>
                    <p className="text-[10px] text-slate-400 truncate">{ed.rem2Sub}</p>
                  </div>
                </div>
                <span className="text-slate-400 text-xs">→</span>
              </button>

              <button
                type="button"
                onClick={onOpenUstozAi}
                className="w-full text-left p-2.5 rounded-xl bg-emerald-50/50 hover:bg-emerald-50 dark:bg-slate-700/40 dark:hover:bg-slate-700 flex items-center justify-between gap-2 transition-colors"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-300 flex items-center justify-center shrink-0 text-xs font-bold">
                    🎙
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-800 dark:text-white truncate">
                      {ed.rem3Title}
                    </p>
                    <p className="text-[10px] text-slate-400 truncate">{ed.rem3Sub}</p>
                  </div>
                </div>
                <span className="text-slate-400 text-xs">→</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onBrowseCategories}
              className="mt-3 w-full text-center text-[11px] font-bold text-[#1967E5] dark:text-sky-400 hover:underline"
            >
              {ed.viewAllReminders}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
