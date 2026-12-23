import {
  NeonStatCards,
  GoldenTrophyHeader,
  NeonCategoryGrid
} from './ObsidianQuizHub';

/**
 * Home / Dashboard Component
 * Obsidian Dark & Luxury Gold neon-rim dashboard layout matching the reference design,
 * with quick access to Learn IT (0 → Pro), Voice Ustoz AI, and Leaderboard.
 */
export default function Home({
  stats,
  leaderboard,
  language,
  t,
  onSelectCategory,
  onLearnCategory,
  onBrowseCategories,
  onOpenLearnIT,
  onViewLeaderboard,
  onOpenUstozAi
}) {
  const quickCopy = {
    uz: {
      learnTitle: 'IT Noldan O‘rganish (0 → Pro)',
      learnDesc: '6 ta modul, 18 ta dars va jonli kod misollari',
      learnBtn: 'Darslarni ochish →',
      aiTitle: 'Ustoz AI (Ovozli Mentor)',
      aiDesc: 'Savollaringizga ovozli va matnli javob beradi',
      aiBtn: 'Ustoz AI bilan suhbat →'
    },
    ru: {
      learnTitle: 'Изучать IT с нуля (0 → Pro)',
      learnDesc: '6 модулей, 18 уроков и живые примеры кода',
      learnBtn: 'Открыть уроки →',
      aiTitle: 'ИИ Учитель (Голосовой)',
      aiDesc: 'Объясняет темы голосом и помогает с тестами',
      aiBtn: 'Спросить ИИ →'
    },
    en: {
      learnTitle: 'Learn IT from Scratch (0 → Pro)',
      learnDesc: '6 modules, 18 structured lessons & live code examples',
      learnBtn: 'Open Lessons →',
      aiTitle: 'AI Teacher (Voice Mentor)',
      aiDesc: 'Talks with students by voice and explains IT concepts',
      aiBtn: 'Chat with AI →'
    }
  }[language] || {
    learnTitle: 'Learn IT from Scratch (0 → Pro)',
    learnDesc: '6 modules, 18 structured lessons & live code examples',
    learnBtn: 'Open Lessons →',
    aiTitle: 'AI Teacher (Voice Mentor)',
    aiDesc: 'Talks with students by voice and explains IT concepts',
    aiBtn: 'Chat with AI →'
  };

  return (
    <section className="animate-fade-in space-y-6">
      {/* Row 1: 4 Glowing Neon-Rim Stat Cards */}
      <NeonStatCards
        stats={stats}
        t={t}
        onBrowseCategories={onBrowseCategories}
        onViewLeaderboard={onViewLeaderboard}
      />

      {/* Row 2: "Choose a Quiz Category" + Golden Trophy with Laurel Wreath */}
      <GoldenTrophyHeader language={language} t={t} />

      {/* Row 3: 6 Color-Coded Glowing Category Cards (Learn-First, Optional Quiz) */}
      <NeonCategoryGrid
        leaderboard={leaderboard}
        language={language}
        t={t}
        onSelectCategory={onSelectCategory}
        onLearnCategory={onLearnCategory}
      />

      {/* Row 4: Sleek Obsidian-Gold Quick Access Cards (Learn IT + Voice AI Teacher) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
        <div className="rounded-2xl bg-white dark:bg-[#0D1017] dark:bg-[radial-gradient(ellipse_at_top_right,rgba(245,158,11,0.14),transparent_65%)] border border-amber-200 dark:border-amber-500/35 p-4 sm:p-5 flex items-center justify-between gap-4 shadow-sm dark:shadow-[0_0_24px_rgba(245,158,11,0.08)]">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-11 h-11 rounded-xl bg-amber-100 dark:bg-amber-500/15 border border-amber-300/60 dark:border-amber-400/30 flex items-center justify-center text-xl shrink-0">
              🎓
            </div>
            <div className="min-w-0">
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-amber-200 truncate">
                {quickCopy.learnTitle}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                {quickCopy.learnDesc}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenLearnIT}
            className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 hover:from-amber-200 hover:to-amber-400 text-slate-950 text-xs font-extrabold shadow-[0_0_14px_rgba(245,158,11,0.35)] transition-all shrink-0"
          >
            {quickCopy.learnBtn}
          </button>
        </div>

        <div className="rounded-2xl bg-white dark:bg-[#0D1017] dark:bg-[radial-gradient(ellipse_at_top_right,rgba(168,85,247,0.16),transparent_65%)] border border-purple-200 dark:border-purple-500/35 p-4 sm:p-5 flex items-center justify-between gap-4 shadow-sm dark:shadow-[0_0_24px_rgba(168,85,247,0.08)]">
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="w-11 h-11 rounded-xl bg-purple-100 dark:bg-purple-500/15 border border-purple-300/60 dark:border-purple-400/30 flex items-center justify-center text-xl shrink-0">
              🎙️
            </div>
            <div className="min-w-0">
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-purple-200 truncate">
                {quickCopy.aiTitle}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 truncate">
                {quickCopy.aiDesc}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenUstozAi}
            className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-violet-500 via-purple-500 to-fuchsia-500 hover:from-violet-400 hover:to-fuchsia-400 text-white text-xs font-extrabold shadow-[0_0_14px_rgba(168,85,247,0.35)] transition-all shrink-0"
          >
            {quickCopy.aiBtn}
          </button>
        </div>
      </div>
    </section>
  );
}
