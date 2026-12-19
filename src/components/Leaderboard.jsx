import { useState } from 'react';
import { quizData } from '../data/quizData';
import { getAvatarColor, getInitials, formatDate, getCategoryInfo } from '../utils/helpers';

/**
 * Leaderboard Page Component
 * Localized leaderboard with category filtering, Gold/Silver/Bronze Top 3 badges, and Clear confirmation.
 */
export default function Leaderboard({
  leaderboard,
  language,
  t,
  onClearLeaderboard,
  onStartQuiz
}) {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [confirmingClear, setConfirmingClear] = useState(false);

  const filterTabs = [
    { key: 'all', label: t.leaderboard.filterAll },
    ...Object.keys(quizData).map((key) => ({
      key,
      label: getCategoryInfo(key, language).title
    }))
  ];

  const filteredResults = leaderboard
    .filter((item) => selectedFilter === 'all' || item.category === selectedFilter)
    .sort((a, b) => {
      if (b.score !== a.score) return b.score - a.score;
      return (a.timeTaken || 9999) - (b.timeTaken || 9999);
    });

  function renderRankBadge(rank) {
    if (rank === 1) {
      return (
        <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-200 font-extrabold text-xs ring-2 ring-amber-400">
          🥇 1
        </span>
      );
    }
    if (rank === 2) {
      return (
        <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-200 font-extrabold text-xs ring-2 ring-slate-400">
          🥈 2
        </span>
      );
    }
    if (rank === 3) {
      return (
        <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-orange-100 text-orange-800 dark:bg-orange-900/60 dark:text-orange-200 font-extrabold text-xs ring-2 ring-orange-400">
          🥉 3
        </span>
      );
    }
    return (
      <span className="inline-flex items-center justify-center w-8 h-8 text-xs font-bold text-slate-500 dark:text-slate-400">
        #{rank}
      </span>
    );
  }

  return (
    <section className="animate-fade-in space-y-6">
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200/70 dark:border-slate-700/70 p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-700">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              {t.leaderboard.title}
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
              {t.leaderboard.subtitle}
            </p>
          </div>

          {leaderboard.length > 0 && (
            <div>
              {!confirmingClear ? (
                <button
                  type="button"
                  onClick={() => setConfirmingClear(true)}
                  className="px-4 py-2 rounded-lg text-xs font-semibold text-red-600 dark:text-red-400 bg-red-50 hover:bg-red-100 dark:bg-red-950/40 dark:hover:bg-red-900/50 transition-colors focus:outline-none focus:ring-2 focus:ring-red-400"
                >
                  {t.leaderboard.clearBtn}
                </button>
              ) : (
                <div className="flex flex-wrap items-center gap-2 bg-red-50 dark:bg-red-950/50 border border-red-200 dark:border-red-800 px-3 py-1.5 rounded-xl">
                  <span className="text-xs font-semibold text-red-700 dark:text-red-300">
                    {t.leaderboard.confirmPrompt}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      onClearLeaderboard();
                      setConfirmingClear(false);
                    }}
                    className="px-2.5 py-1 rounded-md bg-red-600 hover:bg-red-700 text-white text-xs font-bold"
                  >
                    {t.leaderboard.confirmYes}
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmingClear(false)}
                    className="px-2.5 py-1 rounded-md bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold"
                  >
                    {t.leaderboard.confirmCancel}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 my-5" role="tablist">
          {filterTabs.map((tab) => {
            const active = selectedFilter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedFilter(tab.key)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500 ${
                  active
                    ? 'bg-brand-600 text-white shadow-sm'
                    : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Leaderboard Table or Empty State */}
        {filteredResults.length === 0 ? (
          <div className="text-center py-12 px-4">
            <div className="w-14 h-14 mx-auto rounded-full bg-slate-100 dark:bg-slate-700 text-slate-400 flex items-center justify-center mb-3">
              <svg className="w-7 h-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
              </svg>
            </div>
            <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">
              {t.leaderboard.emptyTitle}
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 mb-5">
              {t.leaderboard.emptySubtitle}
            </p>
            <button
              type="button"
              onClick={onStartQuiz}
              className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold shadow-sm transition-colors"
            >
              {t.leaderboard.takeQuiz}
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-700 text-xs font-bold uppercase tracking-wider text-slate-400">
                  <th className="py-3 px-3">{t.leaderboard.colRank}</th>
                  <th className="py-3 px-3">{t.leaderboard.colPlayer}</th>
                  <th className="py-3 px-3">{t.leaderboard.colCategory}</th>
                  <th className="py-3 px-3">{t.leaderboard.colScore}</th>
                  <th className="py-3 px-3 hidden sm:table-cell">{t.leaderboard.colTime}</th>
                  <th className="py-3 px-3 hidden md:table-cell">{t.leaderboard.colDate}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-700/70 text-sm">
                {filteredResults.map((entry, idx) => {
                  const rank = idx + 1;
                  const rowHighlight =
                    rank === 1
                      ? 'bg-amber-50/60 dark:bg-amber-950/20'
                      : rank === 2
                      ? 'bg-slate-50/80 dark:bg-slate-700/25'
                      : rank === 3
                      ? 'bg-orange-50/50 dark:bg-orange-950/15'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-700/30';

                  const catInfo = getCategoryInfo(entry.category, language);

                  return (
                    <tr key={entry.id} className={`${rowHighlight} transition-colors`}>
                      <td className="py-3.5 px-3 whitespace-nowrap">
                        {renderRankBadge(rank)}
                      </td>
                      <td className="py-3.5 px-3">
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-9 h-9 rounded-full ${getAvatarColor(
                              entry.name
                            )} text-white text-xs font-bold flex items-center justify-center shrink-0`}
                          >
                            {getInitials(entry.name)}
                          </div>
                          <span className="font-semibold text-slate-900 dark:text-white truncate max-w-[160px] sm:max-w-[220px]">
                            {entry.name}
                          </span>
                        </div>
                      </td>
                      <td className="py-3.5 px-3 whitespace-nowrap">
                        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${catInfo.badgeColor}`}>
                          {catInfo.title}
                        </span>
                      </td>
                      <td className="py-3.5 px-3 whitespace-nowrap font-extrabold text-slate-900 dark:text-white">
                        {entry.score} {t.leaderboard.pts}
                      </td>
                      <td className="py-3.5 px-3 whitespace-nowrap text-slate-500 dark:text-slate-400 hidden sm:table-cell">
                        {entry.timeTaken}
                        {t.leaderboard.secSuffix}
                      </td>
                      <td className="py-3.5 px-3 whitespace-nowrap text-slate-500 dark:text-slate-400 hidden md:table-cell">
                        {formatDate(entry.date, language)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
