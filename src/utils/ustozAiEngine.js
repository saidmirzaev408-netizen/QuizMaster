import { getLocalizedText, getCategoryInfo } from './helpers';
import { quizData } from '../data/quizData';

/* =========================================================================
   USTOZ AI — BUILT-IN MULTILINGUAL TUTOR ENGINE + OPTIONAL GEMINI API
   Works 100% offline out of the box (no API key required) in UZ, RU, and EN,
   and optionally upgrades to live Google Gemini API if a key is provided.
   ========================================================================= */

export const USTOZ_API_KEY_STORAGE = 'quizmaster_ustoz_gemini_key';

// Rich built-in mini-lessons for common student questions in UZ, RU, and EN
const TOPIC_LESSONS = [
  {
    keywords: ['html', 'semantic', 'semantik', 'семантик', 'teg', 'tag', 'тег', 'doctype', 'href', 'alt'],
    reply: {
      uz: `📘 **HTML bo‘yicha Ustoz eslatmasi:**\n• \`<!DOCTYPE html>\` — hujjat HTML5 standartida ekanini bildiradi.\n• **Semantik teglar** (\`<header>\`, \`<nav>\`, \`<main>\`, \`<footer>\`) sahifa tuzilmasini brauzer va qidiruv tizimlariga tushunarli qiladi.\n• \`<a href="...">\` havola yaratadi, \`<img src="..." alt="...">\` esa rasm joylaydi (\`alt\` rasm yuklanmaganda matn chiqaradi).`,
      ru: `📘 **Шпаргалка ИИ Учителя по HTML:**\n• \`<!DOCTYPE html>\` указывает браузеру стандарт HTML5.\n• **Семантические теги** (\`<header>\`, \`<nav>\`, \`<main>\`, \`<footer>\`) делают структуру понятной для поисковиков и скринридеров.\n• \`<a href="...">\` создаёт ссылку, а \`<img src="..." alt="...">\` вставляет картинку (\`alt\` нужен для альтернативного текста).`,
      en: `📘 **AI Teacher Note on HTML:**\n• \`<!DOCTYPE html>\` declares a modern HTML5 document.\n• **Semantic elements** (\`<header>\`, \`<nav>\`, \`<main>\`, \`<footer>\`) describe meaning clearly to browsers and screen readers.\n• \`<a href="...">\` links to a URL, while \`<img src="..." alt="...">\` embeds images accessibly.`
    }
  },
  {
    keywords: ['flex', 'flexbox', 'grid', 'css', 'box model', 'padding', 'margin', 'rem', 'media', 'z-index'],
    reply: {
      uz: `🎨 **CSS & Joylashuv (Flexbox / Grid) siri:**\n• **Box Model**: Ichkaridan tashqariga -> \`Content\` → \`Padding\` (ichki masofa) → \`Border\` (chegara) → \`Margin\` (tashqi masofa).\n• **Flexbox** (\`display: flex\`): 1 o‘lchamli (qator yoki ustun) tekislash uchun ajoyib. \`justify-content\` asosiy o‘q bo‘yicha, \`align-items\` esa kesishuvchi o‘q bo‘yicha tekislaydi.\n• **CSS Grid** (\`display: grid\`): 2 o‘lchamli jadval va kartochkalar setkasi uchun ishlatiladi.`,
      ru: `🎨 **Секреты CSS (Box Model, Flexbox и Grid):**\n• **Блочная модель**: Изнутри наружу -> \`Content\` → \`Padding\` (внутренний отступ) → \`Border\` (рамка) → \`Margin\` (внешний отступ).\n• **Flexbox** (\`display: flex\`): Идеален для одномерного выравнивания. \`justify-content\` выравнивает по главной оси, \`align-items\` — по поперечной.\n• **Grid** (\`display: grid\`): Лучший выбор для двумерных сеток из строк и колонок.`,
      en: `🎨 **AI Teacher Guide to CSS & Layouts:**\n• **Box Model** (inside out): \`Content\` → \`Padding\` → \`Border\` → \`Margin\`.\n• **Flexbox** (\`display: flex\`): Best for 1D row/column alignment (\`justify-content\` = main axis, \`align-items\` = cross axis).\n• **CSS Grid** (\`display: grid\`): Best for 2D rows + columns card layouts.`
    }
  },
  {
    keywords: ['react', 'hook', 'usestate', 'useeffect', 'jsx', 'props', 'virtual dom', 'key', 'classname'],
    reply: {
      uz: `⚛️ **React JS asoslari:**\n• **JSX**: JavaScript ichida HTML’ga o‘xshash kod yozish usuli (\`class\` o‘rniga \`className\` yoziladi).\n• **\`useState\`**: Komponentning ichki holatini saqlaydi, masalan: \`const [count, setCount] = useState(0)\`.\n• **\`useEffect(..., [])\`**: Bo‘sh massiv berilsa, komponent ekranga ilk chiqqanda **1 marta** ishlaydi.\n• **\`props\`**: Ota komponentdan bola komponentga ma’lumot uzatish yo‘li.`,
      ru: `⚛️ **Основы React JS от ИИ Учителя:**\n• **JSX**: Позволяет писать HTML-подобную разметку прямо в JS (вместо \`class\` пишем \`className\`).\n• **\`useState\`**: Хранит локальное состояние компонента: \`const [count, setCount] = useState(0)\`.\n• **\`useEffect(..., [])\`**: С пустым массивом зависимостей запускается **1 раз** при монтировании.\n• **\`props\`**: Передают данные сверху вниз от родителя к дочернему компоненту.`,
      en: `⚛️ **React JS Essentials:**\n• **JSX**: Lets you write HTML-like syntax inside JS (use \`className\` instead of \`class\`).\n• **\`useState\`**: Adds reactive local state: \`const [count, setCount] = useState(0)\`.\n• **\`useEffect(..., [])\`**: With an empty dependency array \`[]\`, runs **once** on mount.\n• **\`props\`**: Pass data cleanly from parent components down to children.`
    }
  },
  {
    keywords: ['tailwind', 'utility', 'dark:', 'md:', 'rounded', 'hover:'],
    reply: {
      uz: `🌊 **Tailwind CSS bo‘yicha maslahat:**\n• Tailwind — **utility-first** freymvork: alohida CSS yozmasdan tayyor kichik klasslardan foydalanasiz.\n• \`flex justify-center items-center\` — elementni markazga keltiradi.\n• \`p-4\` = \`1rem (16px)\` padding; \`rounded-xl\` = yumaloq burchaklar.\n• \`md:grid-cols-3\` — 768px va undan katta ekranlarda 3 ustun qiladi; \`dark:bg-slate-800\` — tungi rejim foni.`,
      ru: `🌊 **Советы по Tailwind CSS:**\n• Tailwind — это **utility-first** фреймворк с готовыми атомарными классами.\n• \`flex justify-center items-center\` — центрирует контент по обеим осям.\n• \`p-4\` = \`1rem (16px)\`; \`rounded-xl\` = скругление \`0.75rem\`.\n• \`md:\` срабатывает от \`768px\` и шире, а \`dark:\` стилизует тёмную тему.`,
      en: `🌊 **Tailwind CSS Quick Tips:**\n• Tailwind is a **utility-first** CSS framework.\n• \`flex justify-center items-center\` centers items both horizontally and vertically.\n• \`p-4\` = \`1rem (16px)\` padding; \`rounded-xl\` = \`0.75rem\` border radius.\n• \`md:\` applies at \`768px+\`, and \`dark:\` targets Dark Mode.`
    }
  },
  {
    keywords: ['javascript', 'js', 'const', 'let', '===', 'json', 'async', 'promise', 'map', 'localstorage', 'typeof'],
    reply: {
      uz: `⚡ **JavaScript muhim qoidalari:**\n• \`const\` — qayta qiymat berib bo‘lmaydigan o‘zgaruvchi; \`let\` — o‘zgaruvchan blok o‘zgaruvchisi.\n• \`===\` — ham **qiymatni**, ham **ma’lumot turini** tekshiradi (\`"5" === 5\` -> \`false\`).\n• \`array.map()\` — har bir elementni o‘zgartirib **yangi massiv** qaytaradi.\n• \`JSON.parse()\` — matnni obyektga o‘giradi; \`async\` funksiya doim \`Promise\` qaytaradi.`,
      ru: `⚡ **Главные правила JavaScript:**\n• \`const\` — переменная без переназначения; \`let\` — изменяемая блочная переменная.\n• \`===\` проверяет и **значение**, и **тип данных** (\`"5" === 5\` -> \`false\`).\n• \`array.map()\` преобразует элементы и возвращает **новый массив**.\n• \`JSON.parse()\` превращает JSON-строку в объект, а \`async\` всегда возвращает \`Promise\`.`,
      en: `⚡ **JavaScript Key Rules:**\n• \`const\` cannot be reassigned; \`let\` is block-scoped and mutable.\n• \`===\` checks both **value and type** (\`"5" === 5\` is \`false\`).\n• \`array.map()\` transforms every item and returns a **new array**.\n• \`JSON.parse()\` parses JSON strings into objects, and \`async\` functions always return a \`Promise\`.`
    }
  },
  {
    keywords: ['informatika', 'binary', 'ikkilik', 'двоич', 'cpu', 'ram', 'stack', 'lifo', 'dns', 'https', 'bit', 'byte', 'bayt'],
    reply: {
      uz: `💻 **Informatika asoslari:**\n• **1 bayt = 8 bit**. O‘nlik \`13\` soni ikkilikda: \`8 + 4 + 0 + 1\` = **\`1101\`**.\n• **CPU** — hisob-kitob va buyruqlarni bajaruvchi markaziy protsessor; **RAM** — elektr o‘chganda tozalanadigan tezkor xotira.\n• **Stack (Stek)** — \`LIFO\` (oxirgi kirgan birinchi chiqadi); **Binary Search** tezligi — \`O(log n)\`.\n• **HTTPS** trafikni shifrlaydi, **DNS** esa domen nomini IP-manzilga o‘giradi.`,
      ru: `💻 **Основы Информатики:**\n• **1 байт = 8 бит**. Число \`13\` в двоичной системе: \`8 + 4 + 0 + 1\` = **\`1101\`**.\n• **CPU** выполняет инструкции и вычисления; **RAM** — энергозависимая оперативная память.\n• **Стек (Stack)** работает по принципу \`LIFO\`; сложность бинарного поиска — \`O(log n)\`.\n• **HTTPS** шифрует трафик, а **DNS** переводит доменные имена в IP-адреса.`,
      en: `💻 **Computer Science Essentials:**\n• **1 byte = 8 bits**. Decimal \`13\` in binary is \`8 + 4 + 0 + 1\` = **\`1101\`**.\n• **CPU** executes instructions; **RAM** is volatile working memory.\n• **Stack** uses \`LIFO\` (Last-In, First-Out); **Binary Search** runs in \`O(log n)\`.\n• **HTTPS** encrypts web traffic, while **DNS** resolves domain names to IP addresses.`
    }
  }
];

/**
 * Generate a non-spoiler educational hint for an active quiz question!
 */
export function buildQuestionHint(currentQuestion, language = 'uz') {
  if (!currentQuestion) {
    return {
      uz: "Hozir aktiv test savoli ochilmagan. Birorta bo‘limdan testni boshlasangiz, har bir savol bo‘yicha sizga yo‘nalish beraman!",
      ru: "Сейчас нет активного вопроса теста. Начните любой тест, и я смогу давать подсказки по каждому вопросу!",
      en: "There is no active quiz question right now. Start any quiz and click Hint whenever you need a clue!"
    }[language];
  }

  const qText = getLocalizedText(currentQuestion.question, language);
  const correctText = getLocalizedText(
    currentQuestion.options[currentQuestion.answer],
    language
  );
  const wrongIndices = [0, 1, 2, 3].filter((i) => i !== currentQuestion.answer);
  const eliminatedIdx = wrongIndices[0];
  const letters = ['A', 'B', 'C', 'D'];

  // Give a thoughtful teacher hint: eliminate 1 wrong option + give a conceptual clue based on the answer length/type without naming the letter!
  const cleanConcept =
    correctText.length > 26
      ? correctText.split(' ').slice(0, 3).join(' ') + '...'
      : correctText[0] + '•'.repeat(Math.max(2, Math.min(6, correctText.length - 1)));

  if (language === 'ru') {
    return `💡 **Подсказка ИИ Учителя по текущему вопросу:**\n«*${qText}*»\n\n1. Вариант **${letters[eliminatedIdx]}** точно **не подходит** — можете смело его исключить.\n2. Обратите внимание на ключевой смысл правильного ответа (начинается с намёка: \`${cleanConcept}\`). Подумайте, какой вариант точнее всего описывает стандартное правило!`;
  }

  if (language === 'en') {
    return `💡 **AI Teacher Hint for this question:**\n"*${qText}*"\n\n1. You can safely eliminate option **${letters[eliminatedIdx]}** — that one is incorrect.\n2. Look closely for the core concept matching \`${cleanConcept}\`. Think about the standard definition before clicking!`;
  }

  return `💡 **Joriy savol bo‘yicha Ustoz AI maslahati:**\n«*${qText}*»\n\n1. **${letters[eliminatedIdx]}** varianti aniq xato — uni chiqarib tashlashingiz mumkin.\n2. To‘g‘ri javob kaliti \`${cleanConcept}\` tushunchasi bilan bog‘liq. Shoshilmasdan eng to‘g‘ri ta’rifni belgilang!`;
}

/**
 * Analyze the student's latest completed quiz result and explain mistakes like a real teacher.
 */
export function buildResultAnalysis(lastResult, language = 'uz') {
  if (!lastResult || !Array.isArray(lastResult.answers)) {
    return {
      uz: "📊 Hozircha tahlil qilish uchun yakunlangan test natijasi yo‘q. Birorta testni oxirigacha ishlang, keyin barcha xatolaringizni birma-bir tushuntirib beraman!",
      ru: "📊 Пока нет завершённого теста для разбора. Пройдите любой тест до конца, и я подробно объясню каждую ошибку!",
      en: "📊 You haven't completed a quiz yet in this session. Finish any quiz first and I'll walk through every mistake with you!"
    }[language];
  }

  const mistakes = lastResult.answers.filter((a) => !a.isCorrect);
  const catInfo = getCategoryInfo(lastResult.category, language);

  if (mistakes.length === 0) {
    if (language === 'ru') {
      return `🏆 **Браво, ${lastResult.name}!**\nВ тесте **${catInfo.title}** вы набрали **100 из 100 (100%)** без единой ошибки за ${lastResult.timeTaken}с! Попробуйте теперь более сложную категорию или побейте свой рекорд скорости.`;
    }
    if (language === 'en') {
      return `🏆 **Flawless victory, ${lastResult.name}!**\nYou scored **100/100 (100%)** in **${catInfo.title}** in just ${lastResult.timeTaken}s with zero mistakes! Try another category to master all 6 topics.`;
    }
    return `🏆 **Barakalla, ${lastResult.name}!**\nSiz **${catInfo.title}** testida umuman xato qilmasdan **100 ball (100%)** to‘pladingiz (${lastResult.timeTaken} soniyada)! Endi boshqa bo‘limlarda ham o‘zingizni sinab ko‘ring.`;
  }

  const topMistakes = mistakes.slice(0, 4).map((m, idx) => {
    const q = getLocalizedText(m.question, language);
    const right = getLocalizedText(m.options[m.correctIndex], language);
    return `${idx + 1}. **${q}**\n   ✅ ${
      language === 'ru' ? 'Верно' : language === 'en' ? 'Correct' : 'To‘g‘ri javob'
    }: \`${right}\``;
  });

  const moreNote =
    mistakes.length > 4
      ? language === 'ru'
        ? `\n*(и ещё ${mistakes.length - 4} вопр. в разделе Отчёты)*`
        : language === 'en'
        ? `\n*(plus ${mistakes.length - 4} more in the Reports list)*`
        : `\n*(va yana ${mistakes.length - 4} ta savol Hisobotlar ro‘yxatida)*`
      : '';

  if (language === 'ru') {
    return `📊 **Разбор от ИИ Учителя (${catInfo.title} — ${lastResult.score}/100):**\nХорошая работа, **${lastResult.name}**! Вы ответили верно на **${lastResult.correctCount}** из **${lastResult.totalQuestions}**. Давайте запомним правильные ответы по ошибкам:\n\n${topMistakes.join('\n\n')}${moreNote}`;
  }
  if (language === 'en') {
    return `📊 **AI Teacher Review (${catInfo.title} — ${lastResult.score}/100):**\nNice effort, **${lastResult.name}**! You got **${lastResult.correctCount}/${lastResult.totalQuestions}** right. Focus on these key corrections:\n\n${topMistakes.join('\n\n')}${moreNote}`;
  }
  return `📊 **Ustoz AI tahlili (${catInfo.title} — ${lastResult.score}/100 ball):**\nYaxshi harakat, **${lastResult.name}**! Siz **${lastResult.totalQuestions}** tadan **${lastResult.correctCount}** tasini topdingiz. Quyidagi muhim javoblarni eslab qoling:\n\n${topMistakes.join('\n\n')}${moreNote}`;
}

/**
 * Recommend what topic the student should practice next based on leaderboard stats.
 */
export function buildStudyRecommendation(leaderboard = [], language = 'uz') {
  const keys = Object.keys(quizData);
  const scoresByCat = keys.map((key) => {
    const matches = leaderboard.filter((e) => e.category === key);
    const best = matches.length > 0 ? Math.max(...matches.map((m) => m.score)) : 0;
    return { key, best, title: getCategoryInfo(key, language).title };
  });

  scoresByCat.sort((a, b) => a.best - b.best);
  const weakest = scoresByCat[0];
  const strongest = scoresByCat[scoresByCat.length - 1];

  if (language === 'ru') {
    return `🎯 **Персональный план от ИИ Учителя:**\n• Ваш самый сильный раздел сейчас: **${strongest.title}** (${strongest.best}%).\n• Рекомендую подтянуть раздел **${weakest.title}** (лучший результат: ${weakest.best}%).\nНажмите на **${weakest.title}** на панели тестов — 10 быстрых вопросов помогут закрепить тему!`;
  }
  if (language === 'en') {
    return `🎯 **AI Teacher Personal Study Plan:**\n• Strongest topic right now: **${strongest.title}** (${strongest.best}%).\n• Best next topic to practice: **${weakest.title}** (current best: ${weakest.best}%).\nJump into the **${weakest.title}** quiz next to boost your overall mastery!`;
  }
  return `🎯 **Ustoz AI shaxsiy o‘quv tavsiyasi:**\n• Hozircha eng yuqori ko‘rsatkich: **${strongest.title}** (${strongest.best}%).\n• Keyingi mashq uchun eng foydali bo‘lim: **${weakest.title}** (hozirgi natija: ${weakest.best}%).\nDashboarddan **${weakest.title}** testini boshlab, umumiy o‘zlashtirish foizingizni ko‘taring!`;
}

/**
 * Optional live Google Gemini call if user entered their own API key in Ustoz AI settings.
 */
async function askGeminiIfConfigured(apiKey, promptText, contextSummary, language) {
  const langName =
    language === 'ru' ? 'Russian' : language === 'en' ? 'English' : 'Uzbek (Latin script)';

  const systemInstruction = `You are "Ustoz AI", a kind, encouraging, concise Computer Science & Web Development school teacher inside the QuizMaster platform (topics: HTML, CSS, JavaScript, React JS, Tailwind CSS, Informatika). Reply in ${langName}. Keep answers clear, structured with short bullet points, under 140 words. If the student asks for a hint on an active quiz question, NEVER reveal the exact option letter directly—give an educational clue instead. Context: ${contextSummary}`;

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(
      apiKey.trim()
    )}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [
          {
            role: 'user',
            parts: [{ text: `${systemInstruction}\n\nStudent message: ${promptText}` }]
          }
        ]
      })
    }
  );

  if (!response.ok) {
    throw new Error('Gemini API request failed');
  }

  const data = await response.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error('Empty response');
  return text.trim();
}

/**
 * Main Ustoz AI responder:
 * 1. If an API key is configured, tries Gemini first (with seamless local fallback).
 * 2. Otherwise uses the rich built-in contextual tutor engine.
 */
export async function generateUstozReply({
  userMessage,
  intent,
  language = 'uz',
  currentQuestion = null,
  lastResult = null,
  leaderboard = [],
  username = ''
}) {
  // Handle explicit quick-action intents deterministically and instantaneously
  if (intent === 'hint') {
    return buildQuestionHint(currentQuestion, language);
  }
  if (intent === 'analyze_result') {
    return buildResultAnalysis(lastResult, language);
  }
  if (intent === 'study_plan') {
    return buildStudyRecommendation(leaderboard, language);
  }

  // Check if user configured an optional Gemini API key
  let savedKey = '';
  try {
    savedKey = localStorage.getItem(USTOZ_API_KEY_STORAGE) || '';
  } catch (e) {}

  if (savedKey.trim()) {
    try {
      const contextSummary = currentQuestion
        ? `Active quiz question: "${getLocalizedText(currentQuestion.question, language)}"`
        : lastResult
        ? `Last quiz: ${lastResult.categoryTitle} score ${lastResult.score}/100`
        : `Student name: ${username || 'Student'}`;
      return await askGeminiIfConfigured(savedKey, userMessage, contextSummary, language);
    } catch (e) {
      // Fall back gracefully to built-in local Ustoz AI engine
    }
  }

  const lower = (userMessage || '').toLowerCase();

  // Check hint keywords typed manually
  if (
    lower.includes('maslahat') ||
    lower.includes('yordam') ||
    lower.includes('hint') ||
    lower.includes('подсказ') ||
    lower.includes('помог')
  ) {
    if (currentQuestion) {
      return buildQuestionHint(currentQuestion, language);
    }
  }

  // Check result analysis keywords typed manually
  if (
    lower.includes('xato') ||
    lower.includes('natija') ||
    lower.includes('tahlil') ||
    lower.includes('ошибк') ||
    lower.includes('разбор') ||
    lower.includes('mistake') ||
    lower.includes('result')
  ) {
    if (lastResult) {
      return buildResultAnalysis(lastResult, language);
    }
  }

  // Search quizData for any matching question the student asked about!
  for (const catKey of Object.keys(quizData)) {
    for (const qItem of quizData[catKey]) {
      const qUz = getLocalizedText(qItem.question, 'uz').toLowerCase();
      const qRu = getLocalizedText(qItem.question, 'ru').toLowerCase();
      const qEn = getLocalizedText(qItem.question, 'en').toLowerCase();

      // Match if user typed a meaningful phrase from one of the 60 questions
      if (
        lower.length >= 6 &&
        (qUz.includes(lower) || qRu.includes(lower) || qEn.includes(lower))
      ) {
        const localizedQ = getLocalizedText(qItem.question, language);
        const localizedAns = getLocalizedText(
          Array.isArray(qItem.options)
            ? qItem.options[qItem.answer]
            : {
                en: qItem.options.en?.[qItem.answer],
                uz: qItem.options.uz?.[qItem.answer],
                ru: qItem.options.ru?.[qItem.answer]
              },
          language
        );

        if (language === 'ru') {
          return `🎓 **Объяснение ИИ Учителя:**\nПо вопросу: *«${localizedQ}»*\n✅ Ключевой ответ: **${localizedAns}**.\nЗапомните это правило — оно часто встречается в веб-разработке и на экзаменах!`;
        }
        if (language === 'en') {
          return `🎓 **AI Teacher Explanation:**\nRegarding: *"${localizedQ}"*\n✅ Key concept: **${localizedAns}**.\nKeep this principle in mind — it comes up frequently in real projects!`;
        }
        return `🎓 **Ustoz AI tushuntirishi:**\nSavol: *«${localizedQ}»*\n✅ Asosiy javob va qoida: **${localizedAns}**.\nBu tushunchani eslab qoling — amaliy dasturlashda juda ko‘p ishlatiladi!`;
      }
    }
  }

  // Match natural student small-talk & conversational questions
  const greetName = username ? `, ${username}` : '';

  if (
    /\b(salom|assalom|hello|hi|hey|привет|здравствуй|добрый)\b/i.test(lower) &&
    lower.length < 40
  ) {
    if (language === 'ru') {
      return `👋 Привет${greetName}! Рад слышать тебя! Готов помочь с любым вопросом по программированию или провести голосовой мини-тест. С чего начнём?`;
    }
    if (language === 'en') {
      return `👋 Hello${greetName}! Great to talk with you! I can explain any coding topic or run a quick voice quiz with you. What would you like to learn today?`;
    }
    return `👋 Assalomu alaykum${greetName}! Siz bilan gaplashganimdan xursandman! Dasturlash bo‘yicha istalgan savolingizni bering yoki birga mini-test ishlaymiz. Nimadan boshlaymiz?`;
  }

  if (
    lower.includes('qandaysiz') ||
    lower.includes('qalesiz') ||
    lower.includes('yaxshimisiz') ||
    lower.includes('как дела') ||
    lower.includes('how are you')
  ) {
    if (language === 'ru') {
      return `😊 Спасибо, у меня всё отлично! Всегда рад помочь своим ученикам. А как твоя подготовка к тестам?`;
    }
    if (language === 'en') {
      return `😊 I am doing great, thank you for asking! Always excited to help students learn faster. Ready for a quick coding question?`;
    }
    return `😊 Rahmat, men a’loman! O‘quvchilarimga yordam berishga doim tayyorman. O‘zingizning testlarga tayyorgarligingiz qalay?`;
  }

  if (
    lower.includes('rahmat') ||
    lower.includes('raxmat') ||
    lower.includes('спасибо') ||
    lower.includes('thank')
  ) {
    if (language === 'ru') {
      return `🌟 Пожалуйста${greetName}! Продолжай в том же духе — у тебя отлично получается! Если появятся ещё вопросы, просто нажми на микрофон.`;
    }
    if (language === 'en') {
      return `🌟 You are very welcome${greetName}! Keep up the awesome work — tap the microphone anytime you want to practice more!`;
    }
    return `🌟 Arzimaydi${greetName}! Shunday davom eting — sizda juda yaxshi chiqyapti! Yana savolingiz bo‘lsa, mikrofonga bosib bemalol so‘rang.`;
  }

  // Match topic lessons (HTML, CSS, JS, React, Tailwind, Informatika)
  for (const topic of TOPIC_LESSONS) {
    if (topic.keywords.some((kw) => lower.includes(kw))) {
      return topic.reply[language] || topic.reply.uz;
    }
  }

  // Friendly greeting / default helpful response
  const greetNameBold = username ? `, **${username}**` : '';
  if (language === 'ru') {
    return `👋 Привет${greetNameBold}! Я **ИИ Учитель** — ваш умный преподаватель.\n\nВы можете спросить меня о:\n• **HTML, CSS, Flexbox, Grid**\n• **JavaScript, React JS (Hooks, JSX), Tailwind CSS**\n• **Информатике (двоичный код, CPU/RAM, алгоритмы)**\n• Или нажмите кнопки ниже для **подсказки по вопросу** и **разбора ошибок**!`;
  }
  if (language === 'en') {
    return `👋 Hello${greetNameBold}! I'm **AI Teacher**, your coding & CS mentor.\n\nAsk me anything about:\n• **HTML, CSS, Flexbox & Grid**\n• **JavaScript, React JS (Hooks, JSX) & Tailwind CSS**\n• **Computer Science (Binary, CPU/RAM, Algorithms, HTTPS)**\n• Or tap the quick chips below for a **live question hint** or **mistake review**!`;
  }
  return `👋 Assalomu alaykum${greetNameBold}! Men **Ustoz AI** — sizning virtual ustozingizman.\n\nMendan quyidagilarni so‘rashingiz mumkin:\n• **HTML, CSS, Flexbox va Grid** qoidalari\n• **JavaScript, React JS (useState, JSX) va Tailwind CSS**\n• **Informatika (ikkilik sanoq, CPU/RAM, algoritmlar)**\n• Yoki pastdagi tezkor tugmalar orqali **savolga maslahat** va **xatolar tahlilini** oling!`;
}

