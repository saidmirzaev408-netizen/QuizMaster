import { quizData } from '../data/quizData';
import { getAvatarColor, getInitials, getCategoryInfo } from '../utils/helpers';
import {
  CATEGORY_NEON_THEMES,
  NeonStatCards,
  GoldenTrophyHeader,
  NeonCategoryGrid
} from './ObsidianQuizHub';

/**
 * Categories / My Quizzes Component
 * Unified Obsidian-Gold neon cards + Category Mastery & Top Quizzers insights.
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

  const topFour = [...leaderboard]
    .sort((a, b) => (b.score !== a.score ? b.score - a.score : a.timeTaken - b.timeTaken))
    .slice(0, 4);

  return (
    <section className="animate-fade-in space-y-6">
      {/* Top 4 Neon Stat Cards */}
      <NeonStatCards
        stats={stats}
        t={t}
        onBrowseCategories={() => {}}
        onViewLeaderboard={onViewLeaderboard}
      />

      {/* Golden Trophy Section Header */}
      <GoldenTrophyHeader language={language} t={t} />

      {/* 6 Glowing Neon Category Cards */}
      <NeonCategoryGrid
        leaderboard={leaderboard}
        language={language}
        t={t}
        onSelectCategory={onSelectCategory}
      />

      {/* Bottom Insights Row: Mastery Bars + Top Quizzers */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 pt-1">
        <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#0D1017] border border-slate-200/80 dark:border-amber-500/25 p-5 sm:p-6 shadow-sm">
          <div className="flex items-center justify-between mb-5">
            <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
              {t.categories.engagementTitle}
            </h3>
            <span className="text-xs text-slate-400 font-medium">
              {t.categories.bestScorePercent}
            </span>
          </div>

          <div className="space-y-4">
            {categoryKeys.map((catKey) => {
              const meta = getCategoryInfo(catKey, language);
              const theme = CATEGORY_NEON_THEMES[catKey] || CATEGORY_NEON_THEMES.html;
              const best = getCategoryBest(catKey);
              return (
                <div key={catKey} className="grid grid-cols-12 items-center gap-3">
                  <span className="col-span-4 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200 truncate">
                    {meta.title} {t.categories.quizSuffix}
                  </span>
                  <div className="col-span-6 h-2 rounded-full bg-slate-100 dark:bg-white/10 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${theme.bar}`}
                      style={{ width: `${Math.max(best, 4)}%` }}
                    />
                  </div>
                  <span className="col-span-2 text-right text-xs font-bold text-slate-600 dark:text-amber-300">
                    {best}%
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#0D1017] border border-slate-200/80 dark:border-amber-500/25 p-5 sm:p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                {t.categories.topQuizzers}
              </h3>
              <button
                type="button"
                onClick={onViewLeaderboard}
                className="text-xs font-bold text-amber-600 dark:text-amber-400 hover:underline"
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
                    <div
                      key={entry.id}
                      className="flex items-center justify-between py-2 px-2.5 rounded-xl bg-slate-50 dark:bg-white/[0.03] border border-slate-100 dark:border-white/5"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={`w-9 h-9 rounded-full ${getAvatarColor(
                            entry.name
                          )} text-white text-xs font-extrabold flex items-center justify-center shrink-0`}
                        >
                          {getInitials(entry.name)}
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-bold text-slate-800 dark:text-white truncate">
                            {entry.name}
                          </p>
                          <p className="text-xs text-slate-400">
                            {entryCat.title}
                          </p>
                        </div>
                      </div>
                      <span className="text-xs sm:text-sm font-extrabold text-amber-600 dark:text-amber-300 shrink-0">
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
