import { LANGUAGES } from '../data/translations';

// Subtle accent dots per language (crisp across Windows, macOS, and mobile)
const LANG_DOT_COLOR = {
  uz: 'bg-emerald-500',
  ru: 'bg-sky-500',
  en: 'bg-indigo-500'
};

/**
 * LanguageSwitcher Component
 * Sleek glassmorphic segmented pill switcher for O‘zbekcha (UZ), Русский (RU), and English (EN).
 */
export default function LanguageSwitcher({ language, onChangeLanguage, ariaLabel }) {
  return (
    <div
      role="group"
      aria-label={ariaLabel || 'Select language'}
      className="inline-flex items-center gap-0.5 p-1 rounded-full bg-slate-900/25 dark:bg-slate-900/60 border border-white/20 backdrop-blur-sm shadow-inner"
    >
      {/* Subtle Globe Icon on tablet/desktop */}
      <span className="hidden sm:inline-flex items-center pl-1.5 pr-1 text-white/75" aria-hidden="true">
        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
          />
        </svg>
      </span>

      {LANGUAGES.map((item) => {
        const isActive = language === item.code;
        return (
          <button
            key={item.code}
            type="button"
            onClick={() => onChangeLanguage(item.code)}
            title={item.name}
            aria-pressed={isActive}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs tracking-wide transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-white/60 ${
              isActive
                ? 'bg-white text-brand-700 dark:text-slate-900 font-extrabold shadow-sm'
                : 'text-white/80 hover:text-white hover:bg-white/10 font-semibold'
            }`}
          >
            {isActive && (
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  LANG_DOT_COLOR[item.code] || 'bg-brand-600'
                }`}
              />
            )}
            <span>{item.short}</span>
          </button>
        );
      })}
    </div>
  );
}

