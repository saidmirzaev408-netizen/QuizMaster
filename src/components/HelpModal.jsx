import { QuizMasterIcon } from './BrandLogo';

/**
 * HelpModal Component
 * Clean rules popup triggered by the '?' icon in the top navigation bar.
 */
export default function HelpModal({ isOpen, onClose, t }) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4 animate-fade-in"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-slate-800 rounded-xl shadow-xl border border-slate-200 dark:border-slate-700 max-w-md w-full p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-700">
          <div className="flex items-center gap-2.5">
            <QuizMasterIcon className="w-8 h-8 shrink-0" />
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
              {t.dashboard.helpModalTitle}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-1 rounded-lg"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
          {t.dashboard.helpRules.map((rule, i) => (
            <li key={i} className="flex items-start gap-2.5">
              <span className="w-5 h-5 rounded-full bg-brand-50 dark:bg-indigo-900/50 text-brand-600 dark:text-indigo-300 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                {i + 1}
              </span>
              <span>{rule}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold transition-colors"
          >
            {t.dashboard.gotIt}
          </button>
        </div>
      </div>
    </div>
  );
}
