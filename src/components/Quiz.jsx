import { useState, useEffect, useRef } from 'react';
import { SECONDS_PER_QUESTION } from '../data/quizData';
import { getCategoryInfo, getLocalizedText } from '../utils/helpers';

/**
 * Quiz Component
 * Active quiz gameplay with live language switching support (UZ / RU / EN) mid-attempt.
 */
export default function Quiz({
  categoryKey,
  questions,
  username,
  language,
  t,
  isPaused = false,
  onQuestionChange,
  onAskUstozHint,
  onComplete,
  onQuit
}) {
  const totalQuestions = questions.length;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isLocked, setIsLocked] = useState(false);
  const [timeLeft, setTimeLeft] = useState(SECONDS_PER_QUESTION);
  const [recordedAnswers, setRecordedAnswers] = useState([]);

  const quizStartTimeRef = useRef(Date.now());
  const advanceTimeoutRef = useRef(null);

  const currentQuestion = questions[currentIndex];
  const meta = getCategoryInfo(categoryKey, language);

  // Notify parent App whenever active question changes (so Ustoz AI always knows context)
  useEffect(() => {
    onQuestionChange?.(currentQuestion);
  }, [currentIndex, currentQuestion]);

  function recordAndAdvance(chosenIndex) {
    if (isLocked) return;
    setIsLocked(true);
    setSelectedOption(chosenIndex);

    const isCorrect = chosenIndex !== null && chosenIndex === currentQuestion.answer;

    const answerRecord = {
      question: currentQuestion.question,
      options: currentQuestion.options,
      correctIndex: currentQuestion.answer,
      userIndex: chosenIndex,
      isCorrect
    };

    const updatedAnswers = [...recordedAnswers, answerRecord];
    setRecordedAnswers(updatedAnswers);

    const delayMs = chosenIndex === null ? 250 : 450;
    advanceTimeoutRef.current = setTimeout(() => {
      if (currentIndex + 1 < totalQuestions) {
        setCurrentIndex((prev) => prev + 1);
        setSelectedOption(null);
        setTimeLeft(SECONDS_PER_QUESTION);
        setIsLocked(false);
      } else {
        const elapsedSeconds = Math.max(
          1,
          Math.round((Date.now() - quizStartTimeRef.current) / 1000)
        );
        onComplete(updatedAnswers, elapsedSeconds);
      }
    }, delayMs);
  }

  // Per-question 1-second countdown timer (pauses automatically while Ustoz AI is open)
  useEffect(() => {
    if (isLocked || isPaused) return;

    const timerId = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerId);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerId);
  }, [currentIndex, isLocked, isPaused]);

  // Auto-advance when countdown reaches 0
  useEffect(() => {
    if (timeLeft === 0 && !isLocked && !isPaused) {
      recordAndAdvance(null);
    }
  }, [timeLeft, isLocked, isPaused]);

  // Clean up pending timeout on unmount
  useEffect(() => {
    return () => {
      if (advanceTimeoutRef.current) {
        clearTimeout(advanceTimeoutRef.current);
      }
    };
  }, []);

  const progressPercent = Math.round(((currentIndex + 1) / totalQuestions) * 100);
  const optionLetters = ['A', 'B', 'C', 'D'];
  const isUrgent = timeLeft <= 5;

  return (
    <section className="animate-fade-in max-w-2xl mx-auto">
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200/70 dark:border-slate-700/70 p-6 sm:p-8">
        {/* Top quiz header */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-700">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-indigo-400">
              {meta.title} {t.quiz.quizSuffix} • {username}
            </span>
            <p className="text-sm font-bold text-slate-700 dark:text-slate-200 mt-0.5">
              {t.quiz.questionProgress(currentIndex + 1, totalQuestions)}
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            {/* Ask Ustoz AI Hint Button */}
            <button
              type="button"
              onClick={() => onAskUstozHint?.(currentQuestion)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-50 hover:bg-amber-100 dark:bg-amber-900/30 dark:hover:bg-amber-900/50 border border-amber-200 dark:border-amber-700/60 text-amber-800 dark:text-amber-200 text-xs font-bold transition-colors focus:outline-none focus:ring-2 focus:ring-amber-400"
            >
              <span>✨</span>
              <span>{t.ustozAi.quizHintBtn}</span>
            </button>

            <div
              aria-live="polite"
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-bold transition-colors ${isUrgent
                  ? 'bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-300 animate-pulse'
                  : 'bg-indigo-50 text-brand-600 dark:bg-indigo-900/40 dark:text-indigo-300'
                }`}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{timeLeft}s</span>
            </div>

            <button
              type="button"
              onClick={onQuit}
              className="text-xs font-semibold text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 px-2 py-1 rounded focus:outline-none focus:ring-2 focus:ring-slate-400"
            >
              {t.quiz.exit}
            </button>
          </div>
        </div>

        {/* Smooth Progress Bar */}
        <div className="mt-4 mb-7">
          <div className="w-full h-2.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-brand-600 dark:bg-indigo-400 rounded-full transition-all duration-300 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Question Text (dynamically localized) */}
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white leading-snug mb-6">
          {getLocalizedText(currentQuestion.question, language)}
        </h2>

        {/* 4 Shuffled Answer Options (dynamically localized) */}
        <div className="space-y-3">
          {currentQuestion.options.map((optionValue, idx) => {
            const isSelected = selectedOption === idx;
            return (
              <button
                key={idx}
                type="button"
                disabled={isLocked}
                onClick={() => recordAndAdvance(idx)}
                className={`w-full text-left p-4 rounded-xl border-2 flex items-center gap-3.5 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-brand-500 ${isSelected
                    ? 'border-brand-600 bg-brand-50 dark:bg-indigo-900/50 dark:border-indigo-400 text-brand-700 dark:text-white shadow-sm scale-[1.01]'
                    : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800/80 hover:border-brand-500/60 hover:bg-slate-50 dark:hover:bg-slate-700/60 text-slate-800 dark:text-slate-100'
                  }`}
              >
                <span
                  className={`w-8 h-8 rounded-lg text-xs font-extrabold flex items-center justify-center shrink-0 transition-colors ${isSelected
                      ? 'bg-brand-600 text-white'
                      : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                >
                  {optionLetters[idx]}
                </span>
                <span className="text-sm sm:text-base font-medium leading-snug">
                  {getLocalizedText(optionValue, language)}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
