import { useState } from 'react';
import CategoryIcon from './CategoryIcon';
import { getCategoryInfo } from '../utils/helpers';

/**
 * UsernameScreen Component
 * Localized username prompt before beginning a quiz.
 */
export default function UsernameScreen({
  categoryKey,
  savedUsername,
  language,
  t,
  onConfirmStart,
  onCancel
}) {
  const [nameInput, setNameInput] = useState(savedUsername || '');
  const [error, setError] = useState('');

  const meta = getCategoryInfo(categoryKey, language);

  function handleSubmit(e) {
    e.preventDefault();
    const cleaned = nameInput.trim();
    if (!cleaned) {
      setError(t.username.errorEmpty);
      return;
    }
    setError('');
    onConfirmStart(cleaned);
  }

  return (
    <section className="animate-fade-in max-w-md mx-auto py-6">
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-200/70 dark:border-slate-700/70 p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${meta.iconBg}`}>
            <CategoryIcon categoryKey={categoryKey} className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-indigo-400">
              {t.username.readyToPlay}
            </span>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white">
              {meta.title} {t.username.quizSuffix}
            </h2>
          </div>
        </div>

        <div className="bg-slate-50 dark:bg-slate-900/60 rounded-lg p-3.5 mb-6 text-xs text-slate-600 dark:text-slate-300 space-y-1.5 border border-slate-200/60 dark:border-slate-700">
          <p>
            • <strong>{t.username.rule1Strong}</strong> {t.username.rule1Rest}
          </p>
          <p>
            • <strong>{t.username.rule2Strong}</strong> {t.username.rule2Rest}
          </p>
          <p>• {t.username.rule3}</p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div>
            <label
              htmlFor="player-name"
              className="block text-sm font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
            >
              {t.username.label} <span className="text-red-500">*</span>
            </label>
            <input
              id="player-name"
              type="text"
              maxLength={32}
              autoFocus
              value={nameInput}
              onChange={(e) => {
                setNameInput(e.target.value);
                if (error) setError('');
              }}
              placeholder={t.username.placeholder}
              className={`w-full px-4 py-3 rounded-xl border bg-white dark:bg-slate-900 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 transition ${
                error
                  ? 'border-red-500 focus:ring-red-400'
                  : 'border-slate-300 dark:border-slate-600 focus:ring-brand-500'
              }`}
            />
            {error && (
              <p role="alert" className="text-xs font-medium text-red-600 dark:text-red-400 mt-1.5">
                {error}
              </p>
            )}
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400"
            >
              {t.username.back}
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 dark:focus:ring-offset-slate-800"
            >
              {t.username.begin}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
