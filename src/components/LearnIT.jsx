import { useState } from 'react';
import { itCourses, LESSONS_STORAGE_KEY } from '../data/lessonsData';
import CategoryIcon from './CategoryIcon';
import { readStorage, writeStorage, getLocalizedText } from '../utils/helpers';

/**
 * Simple inline text formatter supporting **bold**, *italic*, and `code` inside lesson paragraphs
 */
function LessonText({ text }) {
  const tokens = String(text || '').split(/(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return (
    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
      {tokens.map((part, i) => {
        if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
          return (
            <code
              key={i}
              className="px-1.5 py-0.5 mx-0.5 rounded bg-blue-50 dark:bg-slate-900 text-[#1967E5] dark:text-sky-300 font-mono text-xs font-semibold"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
          return (
            <strong key={i} className="font-bold text-slate-900 dark:text-white">
              {part.slice(2, -2)}
            </strong>
          );
        }
        if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
          return (
            <em key={i} className="italic">
              {part.slice(1, -1)}
            </em>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </p>
  );
}

/**
 * LearnIT Component — Full "IT from Zero (0 → Pro)" Interactive Course Hub
 */
export default function LearnIT({
  language,
  t,
  onStartTopicQuiz,
  onAskUstozTopic
}) {
  const [selectedCourseId, setSelectedCourseId] = useState(itCourses[0].id);
  const [completedLessons, setCompletedLessons] = useState(() =>
    readStorage(LESSONS_STORAGE_KEY, [])
  );
  const [copiedId, setCopiedId] = useState(null);

  const ui =
    language === 'ru'
      ? {
          badge: 'Программа обучения с нуля',
          heroTitle: 'Изучайте IT с нуля (0 → Pro)',
          heroDesc:
            'Пошаговые уроки с понятными объяснениями, живыми примерами кода, проверкой знаний в тестах и голосовым ИИ Учителем.',
          progressLabel: 'Общий прогресс обучения',
          lessonsWord: 'уроков пройдено',
          roadmapTitle: '6 шагов пути в IT',
          takeQuiz: 'Пройти тест по теме',
          askAi: `Спросить ${t.ustozAi.name}`,
          copyCode: 'Копировать',
          copied: 'Скопировано ✓',
          tipLabel: 'Важно запомнить:',
          markDone: 'Отметить пройденным',
          doneLabel: 'Урок пройден ✓',
          lessonNum: (n) => `Урок ${n}`
        }
      : language === 'en'
      ? {
          badge: 'Zero-to-Pro Curriculum',
          heroTitle: 'Learn IT from Zero (0 → Pro)',
          heroDesc:
            'Step-by-step beginner lessons with clear explanations, copyable code examples, topic quizzes, and voice explanations from AI Teacher.',
          progressLabel: 'Overall Learning Progress',
          lessonsWord: 'lessons completed',
          roadmapTitle: '6-Step IT Roadmap',
          takeQuiz: 'Take Topic Quiz',
          askAi: `Ask ${t.ustozAi.name}`,
          copyCode: 'Copy',
          copied: 'Copied ✓',
          tipLabel: 'Key takeaway:',
          markDone: 'Mark Lesson Complete',
          doneLabel: 'Completed ✓',
          lessonNum: (n) => `Lesson ${n}`
        }
      : {
          badge: 'Noldan Pro darajagacha o‘quv dasturi',
          heroTitle: 'IT ni noldan o‘rganing (0 → Pro)',
          heroDesc:
            'Bosqichma-bosqich oddiy tushuntirishlar, tayyor kod namunalari, har bir mavzu bo‘yicha testlar va ovozli Ustoz AI yordami.',
          progressLabel: 'Umumiy o‘zlashtirish jarayoni',
          lessonsWord: 'ta dars yakunlandi',
          roadmapTitle: 'IT ga kirish — 6 bosqich',
          takeQuiz: 'Shu mavzudan test ishlash',
          askAi: `${t.ustozAi.name} dan so‘rash`,
          copyCode: 'Nusxalash',
          copied: 'Nusxalandi ✓',
          tipLabel: 'Eslab qoling:',
          markDone: 'Darsni tugatdim',
          doneLabel: 'Yakunlangan ✓',
          lessonNum: (n) => `${n}-dars`
        };

  const totalLessonsCount = itCourses.reduce((sum, c) => sum + c.lessons.length, 0);
  const overallPercent = Math.round(
    (completedLessons.length / Math.max(1, totalLessonsCount)) * 100
  );

  const activeCourse =
    itCourses.find((c) => c.id === selectedCourseId) || itCourses[0];

  function toggleLessonDone(lessonId) {
    setCompletedLessons((prev) => {
      const next = prev.includes(lessonId)
        ? prev.filter((id) => id !== lessonId)
        : [...prev, lessonId];
      writeStorage(LESSONS_STORAGE_KEY, next);
      return next;
    });
  }

  function handleCopyCode(lessonId, codeStr) {
    try {
      navigator.clipboard?.writeText(codeStr);
    } catch (e) {}
    setCopiedId(lessonId);
    setTimeout(() => setCopiedId(null), 1500);
  }

  return (
    <section className="animate-fade-in space-y-6">
      {/* Top Learning Hero Banner with Overall Progress Bar */}
      <div className="rounded-2xl bg-gradient-to-r from-[#1967E5] via-[#285BE8] to-[#4F46E5] text-white p-6 sm:p-8 shadow-md relative overflow-hidden">
        <div className="max-w-3xl space-y-3 relative z-10">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-[11px] font-bold tracking-wide">
            <span>🎓</span>
            <span>{ui.badge}</span>
          </span>

          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {ui.heroTitle}
          </h1>

          <p className="text-xs sm:text-sm text-blue-100 leading-relaxed max-w-2xl">
            {ui.heroDesc}
          </p>

          {/* Progress Bar */}
          <div className="pt-2 max-w-md">
            <div className="flex items-center justify-between text-xs font-bold mb-1.5">
              <span>{ui.progressLabel}</span>
              <span>
                {completedLessons.length}/{totalLessonsCount} {ui.lessonsWord} ({overallPercent}%)
              </span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-white/20 overflow-hidden">
              <div
                className="h-full rounded-full bg-emerald-400 transition-all duration-500"
                style={{ width: `${overallPercent}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* 2-Column Interactive Roadmap + Lesson Reader */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: 6-Step IT Roadmap */}
        <div className="lg:col-span-4 space-y-3">
          <h2 className="text-sm font-extrabold text-slate-800 dark:text-white px-1">
            {ui.roadmapTitle}
          </h2>

          {itCourses.map((course) => {
            const isActive = course.id === activeCourse.id;
            const doneInCourse = course.lessons.filter((l) =>
              completedLessons.includes(l.id)
            ).length;
            const isFullyDone = doneInCourse === course.lessons.length;

            return (
              <button
                key={course.id}
                type="button"
                onClick={() => setSelectedCourseId(course.id)}
                className={`w-full text-left p-4 rounded-2xl border transition-all flex items-start gap-3.5 ${
                  isActive
                    ? 'bg-white dark:bg-slate-800 border-[#1967E5] dark:border-sky-400 shadow-md ring-2 ring-blue-500/15'
                    : 'bg-white/85 dark:bg-slate-800/80 border-slate-200/80 dark:border-slate-700 hover:border-blue-300 dark:hover:border-slate-600 shadow-sm'
                }`}
              >
                <div
                  className={`w-11 h-11 rounded-xl bg-gradient-to-br ${course.color} text-white flex items-center justify-center shrink-0 shadow-sm`}
                >
                  <CategoryIcon categoryKey={course.id} className="w-5 h-5" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${course.badge}`}>
                      {getLocalizedText(course.level, language)}
                    </span>
                    <span
                      className={`text-[11px] font-extrabold ${
                        isFullyDone
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-slate-400'
                      }`}
                    >
                      {doneInCourse}/{course.lessons.length} {isFullyDone ? '✓' : ''}
                    </span>
                  </div>

                  <h3 className="text-sm font-extrabold text-slate-900 dark:text-white mt-1.5 leading-snug">
                    {getLocalizedText(course.title, language)}
                  </h3>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    ⏱ {getLocalizedText(course.duration, language)}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: Active Module Lessons & Code Examples */}
        <div className="lg:col-span-8 space-y-4">
          {/* Active Module Header Card */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200/75 dark:border-slate-700 p-5 sm:p-6 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold ${activeCourse.badge}`}>
                  {getLocalizedText(activeCourse.level, language)} •{' '}
                  {getLocalizedText(activeCourse.duration, language)}
                </span>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white mt-2">
                  {getLocalizedText(activeCourse.title, language)}
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
                  {getLocalizedText(activeCourse.summary, language)}
                </p>
              </div>

              <div className="flex flex-wrap sm:flex-col gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => onStartTopicQuiz(activeCourse.id)}
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#1967E5] hover:bg-blue-700 text-white text-xs font-bold shadow-sm transition-colors"
                >
                  <span>▶</span>
                  <span>{ui.takeQuiz}</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onAskUstozTopic(
                      activeCourse.id,
                      getLocalizedText(activeCourse.title, language)
                    )
                  }
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-purple-50 hover:bg-purple-100 dark:bg-purple-900/30 dark:hover:bg-purple-900/50 text-purple-700 dark:text-purple-200 border border-purple-200 dark:border-purple-700/60 text-xs font-bold transition-colors"
                >
                  <span>🎙</span>
                  <span>{ui.askAi}</span>
                </button>
              </div>
            </div>
          </div>

          {/* 3 Bite-Sized Lessons */}
          {activeCourse.lessons.map((lesson, idx) => {
            const isDone = completedLessons.includes(lesson.id);
            return (
              <article
                key={lesson.id}
                className={`bg-white dark:bg-slate-800 rounded-2xl border p-5 sm:p-6 shadow-sm space-y-4 transition-colors ${
                  isDone
                    ? 'border-emerald-200 dark:border-emerald-800/70'
                    : 'border-slate-200/75 dark:border-slate-700'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#1967E5] dark:text-sky-400">
                      {ui.lessonNum(idx + 1)}
                    </span>
                    <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white mt-0.5">
                      {getLocalizedText(lesson.title, language)}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleLessonDone(lesson.id)}
                    className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
                      isDone
                        ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300'
                        : 'bg-slate-100 hover:bg-[#EEF5FF] text-slate-600 hover:text-[#1967E5] dark:bg-slate-700 dark:text-slate-200'
                    }`}
                  >
                    {isDone ? ui.doneLabel : ui.markDone}
                  </button>
                </div>

                {/* Clear Beginner Explanation */}
                <LessonText text={getLocalizedText(lesson.content, language)} />

                {/* VS Code-style Code Snippet Card */}
                <div className="rounded-xl overflow-hidden bg-[#0F172A] border border-slate-800 shadow-inner">
                  <div className="flex items-center justify-between px-4 py-2 bg-slate-900/90 border-b border-slate-800">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                      <span className="text-[11px] font-mono text-slate-400 ml-1">
                        {lesson.codeTitle}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyCode(lesson.id, lesson.code)}
                      className="text-[11px] font-semibold text-sky-400 hover:text-sky-300 px-2 py-0.5 rounded hover:bg-white/5 transition-colors"
                    >
                      {copiedId === lesson.id ? ui.copied : ui.copyCode}
                    </button>
                  </div>
                  <pre className="p-4 text-xs sm:text-[13px] font-mono text-sky-100 overflow-x-auto leading-relaxed">
                    <code>{lesson.code}</code>
                  </pre>
                </div>

                {/* Key Takeaway Tip Box */}
                <div className="rounded-xl bg-amber-50/75 dark:bg-amber-950/30 border border-amber-200/80 dark:border-amber-800/60 px-4 py-3 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2.5">
                  <span className="text-sm leading-none mt-0.5">💡</span>
                  <p>
                    <strong className="font-extrabold">{ui.tipLabel} </strong>
                    {getLocalizedText(lesson.tip, language)}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

