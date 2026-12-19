import CategoryIcon from './CategoryIcon';
import { quizData, SECONDS_PER_QUESTION } from '../data/quizData';
import { getAvatarColor, getInitials, getCategoryInfo } from '../utils/helpers';

/**
 * Categories / Dashboard Component
 * Localized SaaS dashboard layout with top stat cards, 6 category cards, and insights.
 */
export default function Categories({
  stats,
  leaderboard,
  language,
  t,
  onSelectCategory,
  onViewLeaderboard
}) {
  const categoryKeys = Object.keys(quizData);

  function getCategoryBest(catKey) {
    const matches = leaderboard.filter((entry) => entry.category === catKey);
    if (matches.length === 0) return 0;
    return Math.max(...matches.map((m) => m.score));
  }

  function getCategoryAttempts(catKey) {
    return leaderboard.filter((entry) => entry.category === catKey).length;
  }

  const topFour = [...leaderboard]
    .sort((a, b) => (b.score !== a.score ? b.score - a.score : a.timeTaken - b.timeTaken))
    .slice(0, 4);

  return (
    <section className="animate-fade-in space-y-7">
      {/* Top 4 SaaS Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200/70 dark:border-slate-700/70 p-5 flex items-center justify-between">
          <div>
            <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {stats.totalQuizzes}
            </p>
            <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400 mt-1">
              {t.categories.statQuizzes}
            </p>
          </div>
          <div className="text-brand-600 dark:text-indigo-400">
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
              <path d="M4 4h12a2 2 0 012 2v7a2 2 0 01-2 2H8l-4 4V6a2 2 0 012-2zm15 5h1a2 2 0 012 2v9l-3-3h-7a2 2 0 01-2-2v-1h7a2 2 0 002-2V9z" />
            </svg>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200/70 dark:border-slate-700/70 p-5 flex items-center justify-between">
          <div>
            <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {stats.totalQuestions}
            </p>
            <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400 mt-1">
              {t.categories.statQuestions}
            </p>
          </div>
          <div className="text-brand-600 dark:text-indigo-400">
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
              <path d="M9 2a1 1 0 00-1 1H6a2 2 0 00-2 2v15a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2h-2a1 1 0 00-1-1H9zm0 2h6v2H9V4zm-1 6h8v2H8v-2zm0 4h8v2H8v-2z" />
            </svg>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200/70 dark:border-slate-700/70 p-5 flex items-center justify-between">
          <div>
            <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {stats.totalPlayers}
            </p>
            <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400 mt-1">
              {t.categories.statPlayers}
            </p>
          </div>
          <div className="text-brand-600 dark:text-indigo-400">
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 12a4 4 0 100-8 4 4 0 000 8zm0 2c-4.418 0-8 2.015-8 4.5V20h16v-1.5c0-2.485-3.582-4.5-8-4.5z" />
            </svg>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200/70 dark:border-slate-700/70 p-5 flex items-center justify-between">
          <div>
            <p className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {stats.bestScore !== null ? `${stats.bestScore}` : '—'}
            </p>
            <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400 mt-1">
              {t.categories.statBestScore}
            </p>
          </div>
          <div className="text-brand-600 dark:text-indigo-400">
            <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24">
              <path d="M5 3h14a1 1 0 011 1v3a5 5 0 01-4.001 4.9A5.002 5.002 0 0113 15.9V19h4v2H7v-2h4v-3.1a5.002 5.002 0 01-2.999-3.999A5 5 0 014 7V4a1 1 0 011-1zm1 2v2a3 3 0 002.006 2.83A5.03 5.03 0 018 9V5H6zm12 0h-2v4c0 .283-.024.56-.07.83A3 3 0 0018 7V5z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Category Cards Grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              {t.categories.sectionTitle}
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              {t.categories.sectionSubtitle}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {categoryKeys.map((catKey) => {
            const meta = getCategoryInfo(catKey, language);
            const questionCount = quizData[catKey].length;
            const bestCatScore = getCategoryBest(catKey);
            const attempts = getCategoryAttempts(catKey);

            return (
              <div
                key={catKey}
                className="bg-white dark:bg-slate-800 rounded-xl shadow-sm hover:shadow-md border border-slate-200/70 dark:border-slate-700/70 p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${meta.iconBg}`}>
                        <CategoryIcon categoryKey={catKey} className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                          {meta.title}
                        </h3>
                        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          {meta.subtitle}
                        </p>
                      </div>
                    </div>

                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold whitespace-nowrap ${meta.badgeColor}`}>
                      {questionCount} {t.categories.questionsCount}
                    </span>
                  </div>

                  <p className="text-sm text-slate-600 dark:text-slate-300 mt-4 leading-relaxed">
                    {meta.description}
                  </p>

                  {/* Engagement / Best Mastery bar */}
                  <div className="mt-5">
                    <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5">
                      <span>
                        {t.categories.bestMastery} ({attempts}{' '}
                        {attempts === 1 ? t.categories.playSingular : t.categories.playPlural})
                      </span>
                      <span className="font-bold text-slate-700 dark:text-slate-200">
                        {bestCatScore}%
                      </span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-100 dark:bg-slate-700 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-brand-600 dark:bg-indigo-400 transition-all duration-500"
                        style={{ width: `${bestCatScore}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-700/70 flex items-center justify-between gap-2">
                  <span className="text-xs text-slate-400">
                    ⏱ {SECONDS_PER_QUESTION}
                    {t.categories.perQuestion}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(catKey)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 dark:focus:ring-offset-slate-800 whitespace-nowrap"
                  >
                    <span>{t.categories.startQuiz}</span>
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom SaaS Dashboard Insights Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200/70 dark:border-slate-700/70 p-6">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-base font-bold text-slate-900 dark:text-white">
              {t.categories.engagementTitle}
            </h3>
            <span className="text-xs text-slate-400 font-medium">
              {t.categories.bestScorePercent}
            </span>
          </div>

          <div className="space-y-4">
            {categoryKeys.map((catKey) => {
              const meta = getCategoryInfo(catKey, language);
              const best = getCategoryBest(catKey);
              return (
                <div key={catKey} className="grid grid-cols-12 items-center gap-3">
                  <span className="col-span-4 text-xs sm:text-sm font-medium text-slate-700 dark:text-slate-300 truncate">
                    {meta.title} {t.categories.quizSuffix}
                  </span>
                  <div className="col-span-6 h-2.5 rounded-full bg-slate-100 dark:bg-slate-700 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-brand-600 dark:bg-indigo-400 transition-all duration-500"
                      style={{ width: `${best}%` }}
                    />
                  </div>
                  <span className="col-span-2 text-right text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {best}%
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200/70 dark:border-slate-700/70 p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {t.categories.topQuizzers}
              </h3>
              <button
                type="button"
                onClick={onViewLeaderboard}
                className="text-xs font-semibold text-brand-600 dark:text-indigo-400 hover:underline"
              >
                {t.categories.viewAll}
              </button>
            </div>

            {topFour.length === 0 ? (
              <p className="text-sm text-slate-500 dark:text-slate-400 py-6 text-center">
                {t.categories.noAttempts}
              </p>
            ) : (
              <div className="space-y-3">
                {topFour.map((entry) => {
                  const entryCat = getCategoryInfo(entry.category, language);
                  return (
                    <div key={entry.id} className="flex items-center justify-between py-1.5">
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`w-9 h-9 rounded-full ${getAvatarColor(
                            entry.name
                          )} text-white text-xs font-bold flex items-center justify-center shrink-0`}
                        >
                          {getInitials(entry.name)}
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 truncate">
                            {entry.name}
                          </p>
                          <p className="text-xs text-slate-400">
                            {entryCat.title}
                          </p>
                        </div>
                      </div>
                      <span className="text-xs sm:text-sm font-bold text-slate-700 dark:text-slate-200 shrink-0">
                        {entry.score} {t.categories.pts}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
