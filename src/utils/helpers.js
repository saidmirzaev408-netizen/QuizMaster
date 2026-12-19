import { quizData, CATEGORY_META } from '../data/quizData';
import { translations } from '../data/translations';

// Avatar background palette inspired by the dashboard reference image
const AVATAR_COLORS = [
  'bg-indigo-600',
  'bg-purple-600',
  'bg-amber-500',
  'bg-teal-500',
  'bg-orange-500',
  'bg-rose-500',
  'bg-sky-600'
];

// Safely extract localized string from either { uz, ru, en } object or plain string
export function getLocalizedText(value, lang = 'uz') {
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    return value[lang] || value.en || value.uz || value.ru || '';
  }
  return value ?? '';
}

// Get localized category info (title, subtitle, description + styling colors)
export function getCategoryInfo(categoryKey, lang = 'uz') {
  const baseStyle = CATEGORY_META[categoryKey] || {
    key: categoryKey,
    title: categoryKey?.toUpperCase() || 'Quiz',
    badgeColor: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300',
    barColor: 'bg-brand-600',
    iconBg: 'bg-indigo-50 text-brand-600 dark:bg-indigo-900/30 dark:text-indigo-400'
  };

  const localized =
    translations[lang]?.categoryMeta?.[categoryKey] ||
    translations.en?.categoryMeta?.[categoryKey] || {
      title: baseStyle.title,
      subtitle: '',
      description: ''
    };

  return {
    ...baseStyle,
    ...localized
  };
}

// Safe LocalStorage reader with JSON fallback
export function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (e) {
    return fallback;
  }
}

// Safe LocalStorage writer
export function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    // Ignore quota or privacy mode errors
  }
}

// Fisher-Yates shuffle (returns a new shuffled copy of an array)
export function shuffleArray(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Prepare a quiz attempt by shuffling BOTH the questions and each question's 4 options
// Preserves multilingual { uz, ru, en } option objects so switching language mid-quiz works!
export function prepareShuffledQuiz(categoryKey) {
  const sourceQuestions = quizData[categoryKey] || [];
  const shuffledQuestions = shuffleArray(sourceQuestions);

  return shuffledQuestions.map((item) => {
    let normalizedOptions;

    // Support both { en: [...], uz: [...], ru: [...] } and plain ["A", "B", "C", "D"]
    if (Array.isArray(item.options)) {
      normalizedOptions = item.options;
    } else {
      const len = (item.options.en || item.options.uz || item.options.ru || []).length;
      normalizedOptions = Array.from({ length: len }, (_, idx) => ({
        en: item.options.en?.[idx] ?? '',
        uz: item.options.uz?.[idx] ?? '',
        ru: item.options.ru?.[idx] ?? ''
      }));
    }

    const taggedOptions = normalizedOptions.map((optValue, index) => ({
      value: optValue,
      isCorrect: index === item.answer
    }));

    const shuffledOptions = shuffleArray(taggedOptions);
    const newCorrectIndex = shuffledOptions.findIndex((opt) => opt.isCorrect);

    return {
      question: item.question,
      options: shuffledOptions.map((opt) => opt.value),
      answer: newCorrectIndex
    };
  });
}

// Pick a consistent avatar circle color from a player's name
export function getAvatarColor(name = '') {
  let sum = 0;
  for (let i = 0; i < name.length; i++) {
    sum += name.charCodeAt(i);
  }
  return AVATAR_COLORS[sum % AVATAR_COLORS.length];
}

// Get up to 2 uppercase initials from a player's name
export function getInitials(name = '') {
  const trimmed = name.trim();
  if (!trimmed) return 'QM';
  const parts = trimmed.split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

// Format ISO timestamp into a locale-aware friendly date string
export function formatDate(isoString, lang = 'uz') {
  try {
    const date = new Date(isoString);
    const localeMap = {
      uz: 'uz-Latn-UZ',
      ru: 'ru-RU',
      en: 'en-US'
    };
    return date.toLocaleDateString(localeMap[lang] || 'en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  } catch (e) {
    return isoString;
  }
}
