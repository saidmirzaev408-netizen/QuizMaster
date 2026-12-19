import DonutChart from './DonutChart';
import { getCategoryInfo, getLocalizedText } from '../utils/helpers';

/**
 * Result Page Component
 * Localized score summary, SVG DonutChart, and full question-by-question review.
 */
export default function Result({
  resultData,
  language,
  t,
  onRetry,
  onChooseCategory,
  onViewLeaderboard,
  onAnalyzeWithUstoz
}) {
  if (!resultData) {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-xl p-8 text-center shadow-sm">
        <p className="text-slate-600 dark:text-slate-300 mb-4">
          {t.result.noResult}
        </p>
        <button
          type="button"
          onClick={onChooseCategory}
          className="px-5 py-2.5 rounded-xl bg-brand-600 text-white font-semibold"
        >
          {t.result.browseQuizzes}
        </button>
      </div>
    );
  }

  const {
    name,
    category,
    score,
    maxScore,
    percentage,
    correctCount,
    totalQuestions,
    timeTaken,
    answers
  } = resultData;

  const catInfo = getCategoryInfo(category, language);
  const wrongCount = totalQuestions - correctCount;

  const headline =
    percentage >= 90
      ? t.result.headline90
      : percentage >= 70
        ? t.result.headline70
        : percentage >= 50
          ? t.result.headline50
          : t.result.headlineLow;

  return (
    <section className="animate-fade-in space-y-7 max-w-4xl mx-auto">
      {/* Summary Card with SVG Donut Chart */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200/70 dark:border-slate-700/70 p-6 sm:p-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-5 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-slate-100 dark:border-slate-700 pb-6 md:pb-0 md:pr-6">
            <DonutChart percentage={percentage} label={t.result.accuracy} />

            <div className="flex items-center gap-5 mt-4 text-xs font-semibold">
              <span className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                {correctCount} {t.result.correct}
              </span>
              <span className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span>
                {wrongCount} {t.result.wrong}
              </span>
            </div>
          </div>

          <div className="md:col-span-7 space-y-5">
            <div>
              <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-brand-50 text-brand-600 dark:bg-indigo-900/40 dark:text-indigo-300">
                {catInfo.title} {t.result.completedBadge}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-2">
                {headline}
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                {t.result.savedMsgStart}{' '}
                <strong className="text-slate-700 dark:text-slate-200">{name}</strong>
                {t.result.savedMsgEnd}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-700">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {t.result.finalScore}
                </p>
                <p className="text-xl font-extrabold text-brand-600 dark:text-indigo-400 mt-0.5">
                  {score} <span className="text-xs font-semibold text-slate-400">/ {maxScore}</span>
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-700">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {t.result.percentage}
                </p>
                <p className="text-xl font-extrabold text-slate-900 dark:text-white mt-0.5">
                  {percentage}%
                </p>
              </div>
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-700">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {t.result.timeTaken}
                </p>
                <p className="text-xl font-extrabold text-slate-900 dark:text-white mt-0.5">
                  {timeTaken}
                  {t.result.secSuffix}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onRetry}
                className="px-5 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500"
              >
                {t.result.retryQuiz}
              </button>
              <button
                type="button"
                onClick={onAnalyzeWithUstoz}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 dark:bg-amber-900/30 dark:hover:bg-amber-900/50 border border-amber-200 dark:border-amber-700/60 text-amber-800 dark:text-amber-200 text-sm font-bold transition-colors focus:outline-none focus:ring-2 focus:ring-amber-400"
              >
                <span>✨</span>
                <span>{t.ustozAi.resultAnalyzeBtn}</span>
              </button>
              <button
                type="button"
                onClick={onChooseCategory}
                className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-100 text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400"
              >
                {t.result.chooseAnother}
              </button>
              <button
                type="button"
                onClick={onViewLeaderboard}
                className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700/60 text-slate-700 dark:text-slate-200 text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400"
              >
                {t.result.viewLeaderboard}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Detailed Answer Review Section */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200/70 dark:border-slate-700/70 p-6 sm:p-8">
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">
          {t.result.reviewTitle}
        </h3>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mb-6">
          {t.result.reviewSubtitle}
        </p>

        <div className="space-y-4">
          {answers.map((item, index) => {
            const userAnswerText =
              item.userIndex !== null
                ? getLocalizedText(item.options[item.userIndex], language)
                : t.result.timedOut;
            const correctAnswerText = getLocalizedText(
              item.options[item.correctIndex],
              language
            );

            return (
              <div
                key={index}
                className={`p-4 sm:p-5 rounded-xl border transition-colors ${item.isCorrect
                    ? 'border-emerald-200 bg-emerald-50/50 dark:border-emerald-800/70 dark:bg-emerald-950/25'
                    : 'border-red-200 bg-red-50/50 dark:border-red-800/70 dark:bg-red-950/25'
                  }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <h4 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white">
                    {index + 1}. {getLocalizedText(item.question, language)}
                  </h4>
                  <span
                    className={`shrink-0 px-2.5 py-0.5 rounded-full text-xs font-bold ${item.isCorrect
                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-300'
                        : 'bg-red-100 text-red-800 dark:bg-red-900/60 dark:text-red-300'
                      }`}
                  >
                    {item.isCorrect ? t.result.plusTen : t.result.zeroPts}
                  </span>
                </div>

                <div className="mt-3 space-y-1.5 text-xs sm:text-sm">
                  <p
                    className={`font-medium ${item.isCorrect
                        ? 'text-emerald-700 dark:text-emerald-300'
                        : 'text-red-700 dark:text-red-300'
                      }`}
                  >
                    <span className="font-bold">{t.result.yourAnswer}</span>
                    {userAnswerText}
                  </p>

                  {!item.isCorrect && (
                    <p className="font-medium text-emerald-700 dark:text-emerald-300">
                      <span className="font-bold">{t.result.correctAnswer}</span>
                      {correctAnswerText}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
