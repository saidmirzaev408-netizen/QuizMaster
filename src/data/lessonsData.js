/* =========================================================================
   IT NOLDAN (LEARN IT FROM ZERO) — 6 MODULES x 3 LESSONS = 18 LESSONS
   Structured 0 -> Pro Roadmap in Uzbek ('uz'), Russian ('ru'), English ('en').
   Each module links directly to its matching QuizMaster quiz category & Ustoz AI!
   ========================================================================= */

export const LESSONS_STORAGE_KEY = 'quizmaster_completed_lessons';

export const itCourses = [
  {
    id: 'informatika',
    step: 1,
    level: { uz: '0-daraja • Boshlang‘ich', ru: 'Уровень 0 • База', en: 'Level 0 • Basics' },
    duration: { uz: '15 daqiqa', ru: '15 минут', en: '15 min' },
    color: 'from-indigo-600 to-blue-500',
    badge: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300',
    title: {
      uz: '1-qadam: IT va Kompyuter asoslari',
      ru: 'Шаг 1: Основы IT и Компьютера',
      en: 'Step 1: IT & Computer Fundamentals'
    },
    summary: {
      uz: 'Kompyuter ichida nimalar bor, 0 va 1 (ikkilik kod) qanday ishlaydi, Internet va algoritmlar nima?',
      ru: 'Как устроен компьютер, двоичный код (0 и 1), работа Интернета и базовые алгоритмы.',
      en: 'How computers work inside, binary (0s & 1s), how the Internet works, and core algorithms.'
    },
    lessons: [
      {
        id: 'cs-1',
        title: {
          uz: 'Kompyuter qanday ishlaydi? (CPU, RAM, SSD)',
          ru: 'Как работает компьютер? (CPU, RAM, SSD)',
          en: 'How a Computer Works (CPU, RAM, SSD)'
        },
        content: {
          uz: 'Har bir kompyuter 3 ta asosiy qism yordamida ishlaydi: **CPU (Protsessor)** — kompyuterning miyasi, barcha hisob-kitob va buyruqlarni bajaradi. **RAM (Tezkor xotira)** — hozir ochiq turgan dasturlarni vaqtincha saqlaydi (elektr o‘chsa tozalanadi). **SSD/HDD** — rasm, video va dasturlarni doimiy saqlaydigan xotira.',
          ru: 'Любой компьютер опирается на 3 главных компонента: **CPU (Процессор)** — мозг, выполняющий вычисления. **RAM (Оперативная память)** — временная память для открытых программ (очищается при выключении). **SSD/HDD** — постоянное хранилище файлов и программ.',
          en: 'Every computer relies on 3 core parts: **CPU** is the brain that executes instructions. **RAM** is fast temporary memory for running apps (clears when power turns off). **SSD/HDD** stores your files and programs permanently.'
        },
        codeTitle: 'Computer Memory Units',
        code: `1 Bit   = 0 or 1
1 Byte  = 8 Bits
1 KB    = 1,024 Bytes
1 MB    = 1,024 KB
1 GB    = 1,024 MB`,
        tip: {
          uz: 'Eslab qoling: 1 bayt har doim 8 bitga teng!',
          ru: 'Запомните: 1 байт всегда равен 8 битам!',
          en: 'Remember: 1 byte is always equal to 8 bits!'
        }
      },
      {
        id: 'cs-2',
        title: {
          uz: 'Ikkilik sanoq sistemasi (0 va 1)',
          ru: 'Двоичная система счисления (0 и 1)',
          en: 'Binary Numbers (0s and 1s)'
        },
        content: {
          uz: 'Kompyuterlar faqat ikki holatni tushunadi: tok bor (**1**) va tok yo‘q (**0**). Oddiy sonlarni ikkilikka o‘girish uchun 2 ning darajalari (`8, 4, 2, 1`) yig‘indisidan foydalanamiz. Masalan, `13 = 8 + 4 + 0 + 1`, demak ikkilikda **`1101`**!',
          ru: 'Компьютеры понимают только два сигнала: есть ток (**1**) и нет тока (**0**). Чтобы перевести число в двоичную систему, используем степени двойки (`8, 4, 2, 1`). Например: `13 = 8 + 4 + 0 + 1` → **`1101`**.',
          en: 'Computers only understand two states: ON (**1**) and OFF (**0**). We convert numbers using powers of two (`8, 4, 2, 1`). For example: `13 = 8 + 4 + 0 + 1` = **`1101`** in binary!'
        },
        codeTitle: 'Decimal → Binary Table',
        code: `Decimal  |  8  4  2  1  | Binary
   5     |  0  1  0  1  |  0101
  10     |  1  0  1  0  |  1010
  13     |  1  1  0  1  |  1101`,
        tip: {
          uz: 'Mashq: 15 soni ikkilikda 8+4+2+1 = 1111 bo‘ladi.',
          ru: 'Практика: число 15 в двоичной системе равно 8+4+2+1 = 1111.',
          en: 'Practice: decimal 15 in binary is 8+4+2+1 = 1111.'
        }
      },
      {
        id: 'cs-3',
        title: {
          uz: 'Internet, DNS, HTTPS va Algoritmlar',
          ru: 'Интернет, DNS, HTTPS и Алгоритмы',
          en: 'Internet, DNS, HTTPS & Algorithms'
        },
        content: {
          uz: 'Sayt nomini (masalan, `google.com`) yozganingizda **DNS** uni IP-manzilga o‘giradi. **HTTPS** esa brauzer va server orasidagi ma’lumotlarni shifrlab xavfsiz uzatadi. **Algoritm** — muammoni hal qilish qadamlari (masalan, saralangan ro‘yxatda Binary Search `O(log n)` tezlikda qidiradi).',
          ru: 'Когда вы вводите имя сайта (`google.com`), **DNS** переводит его в IP-адрес. **HTTPS** шифрует трафик между браузером и сервером. **Алгоритм** — пошаговое решение задачи (бинарный поиск работает за `O(log n)`).',
          en: 'When you type a domain (`google.com`), **DNS** translates it into an IP address. **HTTPS** encrypts data between browser and server. An **Algorithm** is a step-by-step recipe (Binary Search finds items in `O(log n)` time).'
        },
        codeTitle: 'How a Web Request Works',
        code: `Browser ("quizmaster.uz")
   └──► DNS Server ──► IP (76.76.21.21)
   └──► HTTPS (Encrypted Request) ──► Server
   └──► HTML + CSS + JS ──► Rendered Page!`,
        tip: {
          uz: 'Stack (Stek) — LIFO (oxirgi kirgan birinchi chiqadi) qoidasida ishlaydi.',
          ru: 'Стек (Stack) работает по принципу LIFO (последним пришёл — первым ушёл).',
          en: 'A Stack follows LIFO (Last-In, First-Out) order.'
        }
      }
    ]
  },

  {
    id: 'html',
    step: 2,
    level: { uz: '1-daraja • Frontend', ru: 'Уровень 1 • Frontend', en: 'Level 1 • Frontend' },
    duration: { uz: '20 daqiqa', ru: '20 минут', en: '20 min' },
    color: 'from-orange-500 to-amber-500',
    badge: 'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300',
    title: {
      uz: '2-qadam: HTML5 — Sayt skeletini qurish',
      ru: 'Шаг 2: HTML5 — Скелет веб-сайта',
      en: 'Step 2: HTML5 — Building Web Structure'
    },
    summary: {
      uz: 'HTML hujjat tuzilmasi, asosiy teglar, rasmlar, havolalar, ro‘yxatlar va zamonaviy semantik HTML5.',
      ru: 'Структура HTML-документа, основные теги, изображения, ссылки, списки и семантика HTML5.',
      en: 'HTML document skeleton, essential tags, images, links, lists, forms, and semantic HTML5.'
    },
    lessons: [
      {
        id: 'html-1',
        title: {
          uz: 'Birinchi HTML5 sahifangiz',
          ru: 'Ваша первая страница на HTML5',
          en: 'Your First HTML5 Page'
        },
        content: {
          uz: '**HTML** (*HyperText Markup Language*) — veb-sahifaning skeleti. Har bir zamonaviy HTML fayl `<!DOCTYPE html>` bilan boshlanadi. `<head>` qismida sahifa nomi (`<title>`) va sozlamalar, `<body>` ichida esa foydalanuvchi ko‘radigan matn va tugmalar yoziladi.',
          ru: '**HTML** (*HyperText Markup Language*) — это скелет сайта. Каждый файл начинается с `<!DOCTYPE html>`. В `<head>` находятся `<title>` и метаданные, а в `<body>` — всё, что видит пользователь.',
          en: '**HTML** (*HyperText Markup Language*) is the skeleton of every webpage. Always start with `<!DOCTYPE html>`. Put metadata and `<title>` inside `<head>`, and visible content inside `<body>`.'
        },
        codeTitle: 'index.html',
        code: `<!DOCTYPE html>
<html lang="uz">
  <head>
    <title>Mening Birinchi Saytim</title>
  </head>
  <body>
    <h1>Salom, IT olami!</h1>
    <p>Men veb-dasturlashni noldan o'rganyapman.</p>
  </body>
</html>`,
        tip: {
          uz: '<h1> — eng katta sarlavha, <h6> — eng kichik sarlavha.',
          ru: '<h1> — самый крупный заголовок, <h6> — самый маленький.',
          en: '<h1> is the largest heading, while <h6> is the smallest.'
        }
      },
      {
        id: 'html-2',
        title: {
          uz: 'Havolalar, Rasmlar va Ro‘yxatlar',
          ru: 'Ссылки, Изображения и Списки',
          en: 'Links, Images & Lists'
        },
        content: {
          uz: 'Boshqa sahifaga o‘tish uchun `<a href="...">` tegi ishlatiladi. Rasm joylash uchun `<img src="..." alt="...">` yoziladi (`alt` atributi rasm ochilmasa matn ko‘rsatadi). Nuqtali ro‘yxat uchun `<ul>` va `<li>` teglari ishlatiladi.',
          ru: 'Для ссылок используется `<a href="...">`. Для картинок — `<img src="..." alt="...">` (атрибут `alt` важен для доступности). Маркированный список создаётся с помощью `<ul>` и `<li>`.',
          en: 'Use `<a href="...">` for hyperlinks and `<img src="..." alt="...">` for images (`alt` describes the image for screen readers). Use `<ul>` with `<li>` for bulleted lists.'
        },
        codeTitle: 'Links & Images',
        code: `<a href="https://google.com">Google ga o'tish</a>

<img src="logo.png" alt="QuizMaster logotipi" />

<ul>
  <li>HTML o'rganish</li>
  <li>CSS bilan bezash</li>
</ul>`,
        tip: {
          uz: '<img> tegi yopiluvchi tegga ega emas (self-closing).',
          ru: 'Тег <img> — одиночный, ему не нужен закрывающий тег.',
          en: '<img> is a void element and needs no closing tag.'
        }
      },
      {
        id: 'html-3',
        title: {
          uz: 'Formalar va Semantik HTML5',
          ru: 'Формы и Семантика HTML5',
          en: 'Forms & Semantic HTML5'
        },
        content: {
          uz: 'Foydalanuvchidan ma’lumot olish uchun `<form>` va `<input>` ishlatiladi (`type="password"` parolni yashiradi). Semantik teglar (`<header>`, `<nav>`, `<main>`, `<footer>`) saytingizni Google qidiruvida yuqoriga chiqarishga yordam beradi.',
          ru: 'Для ввода данных используют `<form>` и `<input>` (`type="password"` скрывает символы). Семантические теги (`<header>`, `<nav>`, `<main>`, `<footer>`) делают код чистым и понятным.',
          en: 'Collect input with `<form>` and `<input>` (`type="password"` masks characters). Semantic landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`) improve SEO and accessibility.'
        },
        codeTitle: 'Semantic Layout + Form',
        code: `<nav>
  <a href="#home">Bosh sahifa</a>
</nav>
<main>
  <form>
    <input type="email" placeholder="Email" />
    <input type="password" placeholder="Parol" />
    <button type="submit">Kirish</button>
  </form>
</main>`,
        tip: {
          uz: 'Menyu havolalarini har doim <nav> tegi ichiga joylang.',
          ru: 'Основную навигацию всегда оборачивайте в тег <nav>.',
          en: 'Always wrap primary navigation links inside a <nav> element.'
        }
      }
    ]
  },

  {
    id: 'css',
    step: 3,
    level: { uz: '2-daraja • Dizayn', ru: 'Уровень 2 • Дизайн', en: 'Level 2 • Styling' },
    duration: { uz: '20 daqiqa', ru: '20 минут', en: '20 min' },
    color: 'from-sky-500 to-blue-600',
    badge: 'bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300',
    title: {
      uz: '3-qadam: CSS3 — Chiroyli Dizayn va Joylashuv',
      ru: 'Шаг 3: CSS3 — Стили и Раскладка',
      en: 'Step 3: CSS3 — Styling & Layouts'
    },
    summary: {
      uz: 'Ranglar, selektorlar, Box Model (padding/margin), Flexbox va telefonlarga mos responsive dizayn.',
      ru: 'Цвета, селекторы, блочная модель (Box Model), Flexbox и адаптивная вёрстка (@media).',
      en: 'Colors, selectors, the Box Model (padding/margin), Flexbox, and responsive @media design.'
    },
    lessons: [
      {
        id: 'css-1',
        title: {
          uz: 'Selektorlar va Ranglar (.class, #id)',
          ru: 'Селекторы и Цвета (.class, #id)',
          en: 'Selectors & Colors (.class, #id)'
        },
        content: {
          uz: '**CSS** (*Cascading Style Sheets*) saytga chiroy beradi. Klassni tanlash uchun nuqta (`.card`), `id` ni tanlash uchun panjara (`#navbar`) ishlatiladi. Matn rangini `color`, orqa fonni esa `background-color` o‘zgartiradi.',
          ru: '**CSS** (*Cascading Style Sheets*) отвечает за внешний вид. Классы выбираются через точку (`.card`), а `id` — через решётку (`#navbar`). Цвет текста задаёт `color`.',
          en: '**CSS** (*Cascading Style Sheets*) styles your HTML. Target classes with a dot (`.card`) and IDs with a hash (`#navbar`). Use `color` for text color and `background-color` for backgrounds.'
        },
        codeTitle: 'style.css',
        code: `#navbar {
  background-color: #3f51b5;
  color: white;
}

.card {
  border-radius: 12px;
  font-size: 1rem;
}`,
        tip: {
          uz: 'rem birligi ildiz <html> elementining shriftiga nisbatan hisoblanadi.',
          ru: 'Единица rem зависит от размера шрифта корневого элемента <html>.',
          en: 'The rem unit scales relative to the root <html> font size.'
        }
      },
      {
        id: 'css-2',
        title: {
          uz: 'CSS Box Model (Content, Padding, Border, Margin)',
          ru: 'Блочная модель CSS (Box Model)',
          en: 'The CSS Box Model'
        },
        content: {
          uz: 'Har bir HTML element to‘rtburchak qutidir. Ichidan tashqariga: **Content** (matn/rasm) → **Padding** (ichki bo‘sh joy) → **Border** (ramka) → **Margin** (boshqa elementlardan tashqi masofa).',
          ru: 'Каждый элемент в CSS — это прямоугольный блок. Изнутри наружу: **Content** → **Padding** (внутренний отступ) → **Border** (рамка) → **Margin** (внешний отступ).',
          en: 'Every HTML element is a box. From inside out: **Content** → **Padding** (inner space) → **Border** (outline) → **Margin** (outer spacing between elements).'
        },
        codeTitle: 'Box Model Example',
        code: `.button {
  padding: 12px 24px;    /* Ichki masofa */
  border: 2px solid blue; /* Chegara */
  margin-top: 16px;       /* Tashqi masofa */
}`,
        tip: {
          uz: 'Padding har doim kontent va chegara (border) orasida turadi!',
          ru: 'Padding всегда находится между контентом и рамкой (border)!',
          en: 'Padding always sits directly between content and border!'
        }
      },
      {
        id: 'css-3',
        title: {
          uz: 'Flexbox va Responsive (@media)',
          ru: 'Flexbox и Адаптивность (@media)',
          en: 'Flexbox & Responsive (@media)'
        },
        content: {
          uz: '`display: flex` yordamida elementlarni bir qatorga chiroyli joylash mumkin. `justify-content: center` gorizontal, `align-items: center` vertikal markazlashtiradi. Telefon ekranlari uchun `@media` so‘rovlari yoziladi.',
          ru: '`display: flex` легко выстраивает элементы в ряд. `justify-content: center` центрирует по горизонтали, а `align-items: center` — по вертикали. Для телефонов используют `@media`.',
          en: '`display: flex` aligns items cleanly in rows or columns. `justify-content: center` centers horizontally; `align-items: center` centers vertically. Use `@media` rules for mobile responsiveness.'
        },
        codeTitle: 'Flexbox & Media Query',
        code: `.center-box {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 16px;
}

@media (max-width: 768px) {
  .center-box { flex-direction: column; }
}`,
        tip: {
          uz: 'Ustma-ust elementlar tartibini z-index xossasi boshqaradi.',
          ru: 'Порядок наложения элементов управляется свойством z-index.',
          en: 'Use z-index to control stacking order of overlapping elements.'
        }
      }
    ]
  },

  {
    id: 'javascript',
    step: 4,
    level: { uz: '3-daraja • Dasturlash', ru: 'Уровень 3 • Логика', en: 'Level 3 • Logic' },
    duration: { uz: '25 daqiqa', ru: '25 минут', en: '25 min' },
    color: 'from-amber-500 to-yellow-500',
    badge: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
    title: {
      uz: '4-qadam: JavaScript — Saytga jon kiritish',
      ru: 'Шаг 4: JavaScript — Оживляем сайт',
      en: 'Step 4: JavaScript — Programming Logic'
    },
    summary: {
      uz: 'O‘zgaruvchilar (const/let), massiv metodlari (map/push), DOM boshqaruvi, JSON va async funksiyalar.',
      ru: 'Переменные (const/let), массивы (map/push), управление DOM, JSON и асинхронный JS.',
      en: 'Variables (const/let), array methods (map/push), DOM manipulation, JSON, and async/await.'
    },
    lessons: [
      {
        id: 'js-1',
        title: {
          uz: 'O‘zgaruvchilar va Qat’iy Tenglik (===)',
          ru: 'Переменные и Строгое равенство (===)',
          en: 'Variables & Strict Equality (===)'
        },
        content: {
          uz: 'Qiymati o‘zgarmaydigan o‘zgaruvchi uchun **`const`**, o‘zgaradigan qiymat uchun **`let`** ishlatiladi. Taqqoslashda har doim **`===`** ishlating — u ham qiymatni, ham turini tekshiradi (`"5" === 5` → `false`).',
          ru: 'Используйте **`const`** для неизменяемых переменных и **`let`** для изменяемых. Всегда сравнивайте через **`===`** — он проверяет и значение, и тип данных.',
          en: 'Use **`const`** when a variable will not be reassigned, and **`let`** when it will. Always prefer **`===`** to check both value and data type.'
        },
        codeTitle: 'variables.js',
        code: `const appName = "QuizMaster";
let score = 0;
score = score + 10;

console.log(5 === 5);     // true
console.log("5" === 5);   // false
console.log("5" + 3);     // "53"`,
        tip: {
          uz: 'JavaScript’da typeof [] natijasi "object" chiqadi.',
          ru: 'В JavaScript выражение typeof [] возвращает "object".',
          en: 'In JavaScript, typeof [] evaluates to "object".'
        }
      },
      {
        id: 'js-2',
        title: {
          uz: 'Massivlar (map, push) va JSON',
          ru: 'Массивы (map, push) и JSON',
          en: 'Arrays (map, push) & JSON'
        },
        content: {
          uz: '`push()` massiv oxiriga yangi element qo‘shadi. `map()` esa har bir elementni o‘zgartirib **yangi massiv** qaytaradi. Ma’lumotlarni saqlashda `JSON.stringify()` matnga aylantiradi, `JSON.parse()` esa obyektga qaytaradi.',
          ru: '`push()` добавляет элемент в конец массива. `map()` преобразует каждый элемент и возвращает **новый массив**. `JSON.parse()` превращает строку JSON обратно в объект.',
          en: '`push()` appends to the end of an array. `map()` transforms every item into a **new array**. Use `JSON.stringify()` to serialize and `JSON.parse()` to parse JSON strings.'
        },
        codeTitle: 'arrays.js',
        code: `const scores = [70, 80, 90];
scores.push(100);

const doubled = scores.map(s => s * 2);

const saved = JSON.stringify({ name: "Sardor", score: 90 });
const user = JSON.parse(saved);`,
        tip: {
          uz: 'localStorage brauzer yopilganda ham ma’lumotni saqlab qoladi.',
          ru: 'localStorage сохраняет данные даже после закрытия браузера.',
          en: 'localStorage persists key-value data across browser sessions.'
        }
      },
      {
        id: 'js-3',
        title: {
          uz: 'DOM va Async/Await funksiyalar',
          ru: 'DOM и Асинхронные функции (async/await)',
          en: 'DOM & Async/Await Functions'
        },
        content: {
          uz: '`document.querySelector()` HTML sahifadagi birinchi mos elementni topadi. Serverdan ma’lumot olishda `async` funksiyalar ishlatiladi — har bir `async` funksiya doim **Promise** qaytaradi.',
          ru: '`document.querySelector()` находит первый элемент по CSS-селектору. Для запросов к серверу используют `async`-функции — они всегда возвращают **Promise**.',
          en: '`document.querySelector()` selects the first matching DOM element. For API calls, use `async` functions — every `async` function always returns a **Promise**.'
        },
        codeTitle: 'dom-async.js',
        code: `const title = document.querySelector("h1");
title.textContent = "Salom, QuizMaster!";

async function loadScores() {
  const res = await fetch("/api/scores");
  return await res.json();
}`,
        tip: {
          uz: 'await kalit so‘zi faqat async funksiya ichida ishlatiladi.',
          ru: 'Ключевое слово await работает только внутри async-функции.',
          en: 'The await keyword can only be used inside an async function.'
        }
      }
    ]
  },

  {
    id: 'tailwind',
    step: 5,
    level: { uz: '4-daraja • Zamonaviy UI', ru: 'Уровень 4 • UI-дизайн', en: 'Level 4 • Modern UI' },
    duration: { uz: '15 daqiqa', ru: '15 минут', en: '15 min' },
    color: 'from-teal-500 to-cyan-500',
    badge: 'bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-300',
    title: {
      uz: '5-qadam: Tailwind CSS — Tezkor Dizayn',
      ru: 'Шаг 5: Tailwind CSS — Быстрая вёрстка',
      en: 'Step 5: Tailwind CSS — Utility-First UI'
    },
    summary: {
      uz: 'Utility klasslar yordamida daqiqalar ichida chiroyli kartochkalar, Grid va Dark Mode yaratish.',
      ru: 'Создание красивых карточек, сеток Grid и тёмной темы за минуты с утилитарными классами.',
      en: 'Build sleek cards, grids, responsive layouts, and Dark Mode in minutes using utility classes.'
    },
    lessons: [
      {
        id: 'tw-1',
        title: {
          uz: 'Utility-First yondashuvi va Masofalar',
          ru: 'Подход Utility-First и Отступы',
          en: 'Utility-First & Spacing Scale'
        },
        content: {
          uz: '**Tailwind CSS** — alohida CSS fayl yozmasdan to‘g‘ridan-to‘g‘ri HTML/JSX ichida klass berish imkonini beradi. Masalan: `p-4` = `16px (1rem)` ichki masofa, `rounded-xl` = chiroyli yumaloq burchak, `font-bold text-white` = qalin oq matn.',
          ru: '**Tailwind CSS** позволяет стилизовать элементы прямо в разметке. Например: `p-4` = `1rem (16px)` отступ, `rounded-xl` = скругление углов, `font-bold text-white` = жирный белый текст.',
          en: '**Tailwind CSS** lets you style directly in markup with composable utilities: `p-4` = `1rem (16px)` padding, `rounded-xl` = large rounded corners, `font-bold text-white` = bold white text.'
        },
        codeTitle: 'Tailwind Card',
        code: `<div class="p-4 rounded-xl bg-blue-600 text-white font-bold shadow-lg">
  Salom, Tailwind CSS!
</div>`,
        tip: {
          uz: 'Tailwind’da har 1 birlik = 4px (p-1 = 4px, p-4 = 16px).',
          ru: 'В Tailwind 1 шаг равен 4px (p-1 = 4px, p-4 = 16px).',
          en: 'In Tailwind spacing, 1 unit = 0.25rem (4px), so p-4 = 16px.'
        }
      },
      {
        id: 'tw-2',
        title: {
          uz: 'Flexbox va Grid klasslari',
          ru: 'Классы Flexbox и Grid',
          en: 'Flexbox & Grid Utilities'
        },
        content: {
          uz: '`flex justify-center items-center` elementni bir zumda markazga olib keladi. Kartochkalar jadvali uchun `grid grid-cols-3 gap-4` yozish kifoya!',
          ru: '`flex justify-center items-center` мгновенно центрирует содержимое. Для сетки из 3 колонок достаточно написать `grid grid-cols-3 gap-4`.',
          en: '`flex justify-center items-center` centers content effortlessly. For a 3-column card layout, simply write `grid grid-cols-3 gap-4`.'
        },
        codeTitle: 'Grid & Flex in Tailwind',
        code: `<div class="grid grid-cols-1 md:grid-cols-3 gap-4">
  <div class="flex justify-center items-center p-6 bg-white rounded-xl">1</div>
  <div class="flex justify-center items-center p-6 bg-white rounded-xl">2</div>
  <div class="flex justify-center items-center p-6 bg-white rounded-xl">3</div>
</div>`,
        tip: {
          uz: 'md: prefiksi 768px va undan keng ekranlarda ishga tushadi.',
          ru: 'Префикс md: срабатывает на экранах от 768px и шире.',
          en: 'The md: prefix applies styles at 768px width and above.'
        }
      },
      {
        id: 'tw-3',
        title: {
          uz: 'Hover effektlar va Tungi rejim (dark:)',
          ru: 'Эффекты hover: и Тёмная тема (dark:)',
          en: 'Hover States & Dark Mode (dark:)'
        },
        content: {
          uz: 'Sichqoncha olib borilganda rang o‘zgarishi uchun `hover:bg-blue-700`, tungi rejimda esa boshqa fon chiqishi uchun `dark:bg-slate-800` prefikslaridan foydalaniladi.',
          ru: 'Для эффекта при наведении используйте `hover:bg-blue-700`, а для тёмной темы — префикс `dark:bg-slate-800`.',
          en: 'Add interactive states with `hover:bg-blue-700` and effortless Dark Mode styling using `dark:bg-slate-800`.'
        },
        codeTitle: 'Interactive Dark Button',
        code: `<button class="bg-blue-600 hover:bg-blue-700 dark:bg-slate-800 text-white px-5 py-2.5 rounded-xl transition">
  Boshlash
</button>`,
        tip: {
          uz: 'QuizMaster sayti ham aynan Tailwind CSS yordamida yaratilgan!',
          ru: 'Сам сайт QuizMaster также полностью создан на Tailwind CSS!',
          en: 'QuizMaster itself is styled completely with Tailwind CSS!'
        }
      }
    ]
  },

  {
    id: 'react',
    step: 6,
    level: { uz: '5-daraja • Pro Frontend', ru: 'Уровень 5 • Pro Frontend', en: 'Level 5 • Pro Frontend' },
    duration: { uz: '25 daqiqa', ru: '25 минут', en: '25 min' },
    color: 'from-cyan-500 to-indigo-600',
    badge: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/40 dark:text-cyan-300',
    title: {
      uz: '6-qadam: React JS — Zamonaviy Ilovalar',
      ru: 'Шаг 6: React JS — Современные приложения',
      en: 'Step 6: React JS — Modern Web Apps'
    },
    summary: {
      uz: 'Komponentlar, JSX, Props, useState, useEffect, ro‘yxatlar uchun key va Virtual DOM.',
      ru: 'Компоненты, JSX, пропсы (props), хуки useState и useEffect, key и Virtual DOM.',
      en: 'Components, JSX, props, useState, useEffect, list keys, and the Virtual DOM.'
    },
    lessons: [
      {
        id: 'react-1',
        title: {
          uz: 'Komponentlar, JSX va Props',
          ru: 'Компоненты, JSX и Props',
          en: 'Components, JSX & Props'
        },
        content: {
          uz: '**React** sahifani kichik bo‘laklarga — **komponentlarga** ajratadi. Komponent nomi har doim **katta harf** bilan boshlanadi (`Welcome`). JSX ichida `class` o‘rniga `className` yoziladi. Ota komponentdan bolaga ma’lumot **`props`** orqali uzatiladi.',
          ru: '**React** делит интерфейс на переиспользуемые **компоненты** (их имена всегда с заглавной буквы). В JSX вместо `class` пишут `className`. Данные передаются вниз через **`props`**.',
          en: '**React** splits UI into reusable **components** (always capitalized). Inside JSX, use `className` instead of `class`, and pass data down from parent to child via **`props`**.'
        },
        codeTitle: 'Welcome.jsx',
        code: `function Welcome({ name }) {
  return (
    <div className="p-4 rounded-xl bg-white">
      <h2>Salom, {name}!</h2>
    </div>
  );
}`,
        tip: {
          uz: 'Virtual DOM faqat o‘zgargan qismlarni yangilab, saytni juda tezkor qiladi.',
          ru: 'Virtual DOM обновляет только изменённые узлы, делая сайт быстрым.',
          en: 'The Virtual DOM updates only changed elements for fast UI performance.'
        }
      },
      {
        id: 'react-2',
        title: {
          uz: 'useState Hook — Jonli Holat Boshqaruvi',
          ru: 'Хук useState — Управление состоянием',
          en: 'useState Hook — Reactive State'
        },
        content: {
          uz: '`useState` komponent ichida o‘zgaruvchi holat (masalan, ball yoki taymer) saqlaydi. Oldingi qiymatga qarab yangilashda `setCount(prev => prev + 1)` usuli eng to‘g‘ri hisoblanadi.',
          ru: '`useState` хранит локальное состояние (например, счётчик или таймер). Для обновления на основе прошлого значения используйте `setCount(prev => prev + 1)`.',
          en: '`useState` stores reactive state inside a component (like score or timer). Update based on previous state safely with `setCount(prev => prev + 1)`.'
        },
        codeTitle: 'Counter.jsx',
        code: `import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount(prev => prev + 1)}>
      Ball: {count}
    </button>
  );
}`,
        tip: {
          uz: 'Hooklarni har doim komponentning eng yuqori darajasida chaqiring (if/for ichida emas!).',
          ru: 'Вызывайте хуки только на верхнем уровне компонента (не внутри if/for!).',
          en: 'Always call Hooks at the top level of your component — never inside loops or conditions.'
        }
      },
      {
        id: 'react-3',
        title: {
          uz: 'useEffect va Ro‘yxatlarda key atributi',
          ru: 'useEffect и Атрибут key в списках',
          en: 'useEffect & Unique List Keys'
        },
        content: {
          uz: '`useEffect(..., [])` bo‘sh massiv bilan yozilsa, komponent ekranga chiqqanda **faqat 1 marta** ishlaydi (masalan, API dan ma’lumot yuklash uchun). `map()` bilan ro‘yxat chiqarganda har bir elementga noyob `key` berish shart.',
          ru: '`useEffect(..., [])` с пустым массивом выполняется **один раз** при загрузке компонента. При рендере списков через `map()` каждому элементу нужен уникальный `key`.',
          en: '`useEffect(..., [])` with an empty dependency array runs **once** after mount (great for fetching data). When rendering lists with `map()`, always give each item a unique `key` prop.'
        },
        codeTitle: 'CoursesList.jsx',
        code: `import { useEffect } from 'react';

function CoursesList({ items }) {
  useEffect(() => {
    console.log("Sahifa yuklandi!");
  }, []);

  return items.map(item => (
    <li key={item.id}>{item.title}</li>
  ));
}`,
        tip: {
          uz: 'Tabriklaymiz! Endi sizda 0 dan zamonaviy React dasturchigacha to‘liq poydevor bor!',
          ru: 'Поздравляем! Теперь у вас есть полная база от нуля до современного React!',
          en: 'Congrats! You now have the complete foundation from IT Zero to React!'
        }
      }
    ]
  }
];

