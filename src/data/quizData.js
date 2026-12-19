/* =========================================================================
   QUESTION DATABASE (6 Categories x 10 Questions = 60 Questions)
   Multilingual support: Uzbek ('uz'), Russian ('ru'), and English ('en').
   You can also add simple single-string questions — both formats work!
   ========================================================================= */

export const quizData = {
  html: [
    {
      question: {
        en: "What does HTML stand for?",
        uz: "HTML qisqartmasi nimani anglatadi?",
        ru: "Как расшифровывается HTML?"
      },
      options: {
        en: [
          "Hyper Trainer Marking Language",
          "HyperText Markup Language",
          "HyperText Marketing Language",
          "HighText Machine Language"
        ],
        uz: [
          "Hyper Trainer Marking Language",
          "HyperText Markup Language",
          "HyperText Marketing Language",
          "HighText Machine Language"
        ],
        ru: [
          "Hyper Trainer Marking Language",
          "HyperText Markup Language",
          "HyperText Marketing Language",
          "HighText Machine Language"
        ]
      },
      answer: 1
    },
    {
      question: {
        en: "Which HTML element defines the largest and most important heading?",
        uz: "Qaysi HTML tegi eng katta va eng asosiy sarlavhani yaratadi?",
        ru: "Какой HTML-тег создаёт самый крупный и главный заголовок?"
      },
      options: {
        en: ["<heading>", "<h6>", "<h1>", "<head>"],
        uz: ["<heading>", "<h6>", "<h1>", "<head>"],
        ru: ["<heading>", "<h6>", "<h1>", "<head>"]
      },
      answer: 2
    },
    {
      question: {
        en: "Which attribute specifies the destination URL in an <a> tag?",
        uz: "<a> tegida havola manzilini (URL) ko‘rsatish uchun qaysi atribut ishlatiladi?",
        ru: "Какой атрибут задаёт адрес ссылки (URL) в теге <a>?"
      },
      options: {
        en: ["src", "link", "url", "href"],
        uz: ["src", "link", "url", "href"],
        ru: ["src", "link", "url", "href"]
      },
      answer: 3
    },
    {
      question: {
        en: "Which HTML tag is used to embed an image on a webpage?",
        uz: "Veb-sahifaga rasm joylash uchun qaysi HTML tegi ishlatiladi?",
        ru: "Какой HTML-тег используется для вставки изображения на страницу?"
      },
      options: {
        en: ["<img>", "<picture>", "<image>", "<src>"],
        uz: ["<img>", "<picture>", "<image>", "<src>"],
        ru: ["<img>", "<picture>", "<image>", "<src>"]
      },
      answer: 0
    },
    {
      question: {
        en: "What is the main purpose of the 'alt' attribute on an <img> tag?",
        uz: "<img> tegidagi 'alt' atributining asosiy vazifasi nima?",
        ru: "Какова основная цель атрибута 'alt' в теге <img>?"
      },
      options: {
        en: [
          "To align the image inside a paragraph",
          "To provide alternative text if the image fails to load or for screen readers",
          "To automatically compress the image file size",
          "To link the image to another webpage"
        ],
        uz: [
          "Rasmni matn o‘rtasiga tekislash",
          "Rasm yuklanmasa muqobil matn chiqarish va ekran o‘quvchilariga yordam berish",
          "Rasm hajmini avtomatik kichraytirish",
          "Rasmga boshqa sahifa havolasini ulash"
        ],
        ru: [
          "Выровнять изображение по центру абзаца",
          "Показать альтернативный текст, если картинка не загрузилась, и для скринридеров",
          "Автоматически сжать размер файла изображения",
          "Сделать изображение ссылкой на другую страницу"
        ]
      },
      answer: 1
    },
    {
      question: {
        en: "Which semantic HTML5 element is intended for major navigation blocks?",
        uz: "Asosiy navigatsiya havolalari bloki uchun qaysi semantik HTML5 tegi ishlatiladi?",
        ru: "Какой семантический тег HTML5 предназначен для основного блока навигации?"
      },
      options: {
        en: ["<menu>", "<links>", "<nav>", "<header>"],
        uz: ["<menu>", "<links>", "<nav>", "<header>"],
        ru: ["<menu>", "<links>", "<nav>", "<header>"]
      },
      answer: 2
    },
    {
      question: {
        en: "Which HTML tag creates an unordered (bulleted) list?",
        uz: "Qaysi HTML tegi tartiblanmagan (nuqtali) ro‘yxat yaratadi?",
        ru: "Какой HTML-тег создаёт маркированный (ненумерованный) список?"
      },
      options: {
        en: ["<ol>", "<ul>", "<li>", "<dl>"],
        uz: ["<ol>", "<ul>", "<li>", "<dl>"],
        ru: ["<ol>", "<ul>", "<li>", "<dl>"]
      },
      answer: 1
    },
    {
      question: {
        en: "In an HTML form, which <input> type hides the characters being typed?",
        uz: "HTML formada kiritilayotgan belgilarni yashirib turuvchi <input> turi qaysi?",
        ru: "Какой тип <input> скрывает вводимые символы (для пароля)?"
      },
      options: {
        en: ["secret", "hidden", "text", "password"],
        uz: ["secret", "hidden", "text", "password"],
        ru: ["secret", "hidden", "text", "password"]
      },
      answer: 3
    },
    {
      question: {
        en: "Where should the <title> tag be placed inside an HTML document?",
        uz: "HTML hujjatida <title> tegi qayerda joylashishi kerak?",
        ru: "Где должен располагаться тег <title> в HTML-документе?"
      },
      options: {
        en: [
          "Inside the <head> section",
          "Inside the <body> section",
          "Inside the <footer> section",
          "After the closing </html> tag"
        ],
        uz: [
          "<head> bo‘limi ichida",
          "<body> bo‘limi ichida",
          "<footer> bo‘limi ichida",
          "Yopiluvchi </html> tegidan keyin"
        ],
        ru: [
          "Внутри секции <head>",
          "Внутри секции <body>",
          "Внутри секции <footer>",
          "После закрывающего тега </html>"
        ]
      },
      answer: 0
    },
    {
      question: {
        en: "Which declaration must appear at the very top of a modern HTML5 file?",
        uz: "Zamonaviy HTML5 faylining eng birinchi qatorida qaysi yozuv bo‘lishi shart?",
        ru: "Какое объявление должно стоять в самом начале современного HTML5-документа?"
      },
      options: {
        en: ["<!DOCTYPE html5>", "<html>", "<!DOCTYPE html>", "<meta charset='UTF-8'>"],
        uz: ["<!DOCTYPE html5>", "<html>", "<!DOCTYPE html>", "<meta charset='UTF-8'>"],
        ru: ["<!DOCTYPE html5>", "<html>", "<!DOCTYPE html>", "<meta charset='UTF-8'>"]
      },
      answer: 2
    }
  ],

  css: [
    {
      question: {
        en: "What does CSS stand for?",
        uz: "CSS qisqartmasi nimani anglatadi?",
        ru: "Как расшифровывается CSS?"
      },
      options: {
        en: [
          "Creative Style Sheets",
          "Cascading Style Sheets",
          "Computer Style System",
          "Colorful Style Syntax"
        ],
        uz: [
          "Creative Style Sheets",
          "Cascading Style Sheets",
          "Computer Style System",
          "Colorful Style Syntax"
        ],
        ru: [
          "Creative Style Sheets",
          "Cascading Style Sheets",
          "Computer Style System",
          "Colorful Style Syntax"
        ]
      },
      answer: 1
    },
    {
      question: {
        en: "Which CSS selector targets an element with id=\"navbar\"?",
        uz: "id=\"navbar\" bo‘lgan elementni tanlash uchun qaysi CSS selektor ishlatiladi?",
        ru: "Какой CSS-селектор выбирает элемент с атрибутом id=\"navbar\"?"
      },
      options: {
        en: [".navbar", "*navbar", "#navbar", "navbar"],
        uz: [".navbar", "*navbar", "#navbar", "navbar"],
        ru: [".navbar", "*navbar", "#navbar", "navbar"]
      },
      answer: 2
    },
    {
      question: {
        en: "Which CSS property changes the text color of an element?",
        uz: "Element ichidagi matn rangini o‘zgartiruvchi CSS xossasi qaysi?",
        ru: "Какое CSS-свойство изменяет цвет текста элемента?"
      },
      options: {
        en: ["color", "text-color", "font-color", "foreground-color"],
        uz: ["color", "text-color", "font-color", "foreground-color"],
        ru: ["color", "text-color", "font-color", "foreground-color"]
      },
      answer: 0
    },
    {
      question: {
        en: "In the CSS Box Model, what sits directly between the content and the border?",
        uz: "CSS Box Model’da kontent (content) va chegara (border) orasida nima joylashadi?",
        ru: "Что в блочной модели CSS находится непосредственно между контентом и рамкой (border)?"
      },
      options: {
        en: ["Margin", "Outline", "Padding", "Spacing"],
        uz: ["Margin (tashqi masofa)", "Outline", "Padding (ichki masofa)", "Spacing"],
        ru: ["Margin (внешний отступ)", "Outline", "Padding (внутренний отступ)", "Spacing"]
      },
      answer: 2
    },
    {
      question: {
        en: "Which declaration turns a container element into a Flexbox layout?",
        uz: "Konteyner elementda Flexbox tartibini yoqish uchun qaysi xossa yoziladi?",
        ru: "Какое свойство превращает контейнер во Flexbox-раскладку?"
      },
      options: {
        en: ["position: flex;", "display: flex;", "layout: flexbox;", "float: flex;"],
        uz: ["position: flex;", "display: flex;", "layout: flexbox;", "float: flex;"],
        ru: ["position: flex;", "display: flex;", "layout: flexbox;", "float: flex;"]
      },
      answer: 1
    },
    {
      question: {
        en: "How do you make the first letter of every word uppercase in CSS?",
        uz: "CSS’da har bir so‘zning birinchi harfini bosh (katta) harf qilish qanday yoziladi?",
        ru: "Как с помощью CSS сделать заглавной первую букву каждого слова?"
      },
      options: {
        en: [
          "text-transform: uppercase;",
          "font-style: capitalize;",
          "text-decoration: capitalize;",
          "text-transform: capitalize;"
        ],
        uz: [
          "text-transform: uppercase;",
          "font-style: capitalize;",
          "text-decoration: capitalize;",
          "text-transform: capitalize;"
        ],
        ru: [
          "text-transform: uppercase;",
          "font-style: capitalize;",
          "text-decoration: capitalize;",
          "text-transform: capitalize;"
        ]
      },
      answer: 3
    },
    {
      question: {
        en: "Which CSS unit scales relative to the root (<html>) element's font size?",
        uz: "Qaysi CSS o‘lchov birligi ildiz (<html>) elementining shrift o‘lchamiga nisbatan olinadi?",
        ru: "Какая единица измерения CSS зависит от размера шрифта корневого элемента (<html>)?"
      },
      options: {
        en: ["em", "px", "rem", "vh"],
        uz: ["em", "px", "rem", "vh"],
        ru: ["em", "px", "rem", "vh"]
      },
      answer: 2
    },
    {
      question: {
        en: "Which at-rule is used to apply different styles for different screen widths?",
        uz: "Ekran o‘lchamiga qarab moslashuvchan (responsive) stillar yozish uchun qaysi qoida ishlatiladi?",
        ru: "Какая директива используется для адаптивной вёрстки под разные размеры экрана?"
      },
      options: {
        en: ["@media", "@screen", "@responsive", "@viewport"],
        uz: ["@media", "@screen", "@responsive", "@viewport"],
        ru: ["@media", "@screen", "@responsive", "@viewport"]
      },
      answer: 0
    },
    {
      question: {
        en: "In a row-based Flex container, which property centers items horizontally?",
        uz: "Qator (row) yo‘nalishidagi Flex konteynerda elementlarni gorizontal markazga keltiruvchi xossa qaysi?",
        ru: "Какое свойство выравнивает элементы по центру главной оси во Flex-контейнере (row)?"
      },
      options: {
        en: [
          "align-items: center;",
          "justify-content: center;",
          "vertical-align: middle;",
          "place-items: stretch;"
        ],
        uz: [
          "align-items: center;",
          "justify-content: center;",
          "vertical-align: middle;",
          "place-items: stretch;"
        ],
        ru: [
          "align-items: center;",
          "justify-content: center;",
          "vertical-align: middle;",
          "place-items: stretch;"
        ]
      },
      answer: 1
    },
    {
      question: {
        en: "Which CSS property controls the vertical stacking order of overlapping elements?",
        uz: "Ustma-ust tushgan elementlarning qatlam tartibini (qaysi biri ustida ko‘rinishini) qaysi xossa belgilaydi?",
        ru: "Какое CSS-свойство управляет порядком наложения перекрывающихся элементов по слоям?"
      },
      options: {
        en: ["order", "layer", "depth", "z-index"],
        uz: ["order", "layer", "depth", "z-index"],
        ru: ["order", "layer", "depth", "z-index"]
      },
      answer: 3
    }
  ],

  javascript: [
    {
      question: {
        en: "Which keyword declares a block-scoped variable that cannot be reassigned?",
        uz: "Qiymatini qayta o‘zgartirib bo‘lmaydigan o‘zgaruvchi e’lon qilish kalit so‘zi qaysi?",
        ru: "Какое ключевое слово объявляет переменную, значение которой нельзя переназначить?"
      },
      options: {
        en: ["var", "let", "const", "fixed"],
        uz: ["var", "let", "const", "fixed"],
        ru: ["var", "let", "const", "fixed"]
      },
      answer: 2
    },
    {
      question: {
        en: "What does the strict equality operator (===) check in JavaScript?",
        uz: "JavaScript’da qat’iy tenglik operatori (===) nimani tekshiradi?",
        ru: "Что проверяет оператор строгого равенства (===) в JavaScript?"
      },
      options: {
        en: [
          "Only value equality",
          "Both value and data type equality",
          "Only data type equality",
          "Variable assignment"
        ],
        uz: [
          "Faqat qiymatlar tengligini",
          "Ham qiymat, ham ma’lumot turi tengligini",
          "Faqat ma’lumot turi tengligini",
          "O‘zgaruvchiga qiymat berishni"
        ],
        ru: [
          "Только равенство значений",
          "Равенство как значений, так и типов данных",
          "Только совпадение типов данных",
          "Присваивание значения переменной"
        ]
      },
      answer: 1
    },
    {
      question: {
        en: "Which array method returns a new array by transforming every element?",
        uz: "Massivning har bir elementini o‘zgartirib, yangi massiv qaytaruvchi metod qaysi?",
        ru: "Какой метод массива возвращает новый массив, преобразуя каждый элемент?"
      },
      options: {
        en: ["map()", "forEach()", "push()", "find()"],
        uz: ["map()", "forEach()", "push()", "find()"],
        ru: ["map()", "forEach()", "push()", "find()"]
      },
      answer: 0
    },
    {
      question: {
        en: "Which method converts a JSON string back into a JavaScript object?",
        uz: "JSON matnini (string) JavaScript obyektiga aylantiruvchi metod qaysi?",
        ru: "Какой метод преобразует строку JSON обратно в JavaScript-объект?"
      },
      options: {
        en: ["JSON.stringify()", "JSON.toObject()", "JSON.convert()", "JSON.parse()"],
        uz: ["JSON.stringify()", "JSON.toObject()", "JSON.convert()", "JSON.parse()"],
        ru: ["JSON.stringify()", "JSON.toObject()", "JSON.convert()", "JSON.parse()"]
      },
      answer: 3
    },
    {
      question: {
        en: "Which DOM method returns the first element matching a CSS selector?",
        uz: "CSS selektorga mos keluvchi birinchi DOM elementni qaytaruvchi metod qaysi?",
        ru: "Какой метод DOM возвращает первый элемент, соответствующий CSS-селектору?"
      },
      options: {
        en: [
          "document.getElementByClass()",
          "document.querySelector()",
          "document.querySelectorAll()",
          "document.find()"
        ],
        uz: [
          "document.getElementByClass()",
          "document.querySelector()",
          "document.querySelectorAll()",
          "document.find()"
        ],
        ru: [
          "document.getElementByClass()",
          "document.querySelector()",
          "document.querySelectorAll()",
          "document.find()"
        ]
      },
      answer: 1
    },
    {
      question: {
        en: "What does the expression typeof [] return in JavaScript?",
        uz: "JavaScript’da typeof [] ifodasi qanday natija qaytaradi?",
        ru: "Что вернёт выражение typeof [] в JavaScript?"
      },
      options: {
        en: ["\"array\"", "\"list\"", "\"object\"", "\"undefined\""],
        uz: ["\"array\"", "\"list\"", "\"object\"", "\"undefined\""],
        ru: ["\"array\"", "\"list\"", "\"object\"", "\"undefined\""]
      },
      answer: 2
    },
    {
      question: {
        en: "Which array method adds one or more elements to the end of an array?",
        uz: "Massivning oxiriga yangi element qo‘shuvchi metod qaysi?",
        ru: "Какой метод добавляет один или несколько элементов в конец массива?"
      },
      options: {
        en: ["push()", "pop()", "shift()", "unshift()"],
        uz: ["push()", "pop()", "shift()", "unshift()"],
        ru: ["push()", "pop()", "shift()", "unshift()"]
      },
      answer: 0
    },
    {
      question: {
        en: "What is the result of evaluating \"5\" + 3 in JavaScript?",
        uz: "JavaScript’da \"5\" + 3 amali qanday natija beradi?",
        ru: "Каков результат вычисления \"5\" + 3 в JavaScript?"
      },
      options: {
        en: ["8", "\"53\"", "NaN", "TypeError"],
        uz: ["8", "\"53\"", "NaN", "TypeError"],
        ru: ["8", "\"53\"", "NaN", "TypeError"]
      },
      answer: 1
    },
    {
      question: {
        en: "Which browser API saves key-value data persistently even after closing the browser?",
        uz: "Brauzer yopilgandan keyin ham ma’lumotlarni doimiy saqlab qoluvchi xotira qaysi?",
        ru: "Какое хранилище браузера сохраняет данные даже после закрытия вкладки и браузера?"
      },
      options: {
        en: ["sessionStorage", "tempStorage", "pageMemory", "localStorage"],
        uz: ["sessionStorage", "tempStorage", "pageMemory", "localStorage"],
        ru: ["sessionStorage", "tempStorage", "pageMemory", "localStorage"]
      },
      answer: 3
    },
    {
      question: {
        en: "What does an async function always return in JavaScript?",
        uz: "JavaScript’da async funksiya har doim nima qaytaradi?",
        ru: "Что всегда возвращает async-функция в JavaScript?"
      },
      options: {
        en: ["A callback function", "A Promise", "An Array", "A Boolean"],
        uz: ["Callback funksiya", "Promise", "Massiv (Array)", "Boolean qiymat"],
        ru: ["Callback-функцию", "Promise (промис)", "Массив (Array)", "Булево значение"]
      },
      answer: 1
    }
  ],

  react: [
    {
      question: {
        en: "What is JSX in React?",
        uz: "React’da JSX nima?",
        ru: "Что такое JSX в React?"
      },
      options: {
        en: [
          "A database query language",
          "A syntax extension that lets you write HTML-like markup inside JavaScript",
          "A CSS preprocessor built for React",
          "A browser plugin required to run React"
        ],
        uz: [
          "Ma’lumotlar bazasi so‘rov tili",
          "JavaScript ichida HTML’ga o‘xshash kod yozish imkonini beruvchi sintaksis kengaytmasi",
          "React uchun yaratilgan CSS preprotsessor",
          "React ishlashi uchun majburiy brauzer plagini"
        ],
        ru: [
          "Язык запросов к базам данных",
          "Расширение синтаксиса JS, позволяющее писать HTML-подобную разметку в коде",
          "CSS-препроцессор специально для React",
          "Браузерный плагин, необходимый для запуска React"
        ]
      },
      answer: 1
    },
    {
      question: {
        en: "Which React Hook is used to add local state to a functional component?",
        uz: "Funksional komponentda holatni (state) saqlash uchun qaysi React Hook ishlatiladi?",
        ru: "Какой хук используется для создания локального состояния (state) в компоненте?"
      },
      options: {
        en: ["useEffect", "useContext", "useState", "useRef"],
        uz: ["useEffect", "useContext", "useState", "useRef"],
        ru: ["useEffect", "useContext", "useState", "useRef"]
      },
      answer: 2
    },
    {
      question: {
        en: "How is data passed from a parent component down to a child component in React?",
        uz: "React’da ota komponentdan bola komponentga ma’lumot qanday uzatiladi?",
        ru: "Как данные передаются от родительского компонента к дочернему в React?"
      },
      options: {
        en: [
          "Using props",
          "Using localStorage only",
          "Using child-to-parent state mutation",
          "Using SQL queries"
        ],
        uz: [
          "Props orqali",
          "Faqat localStorage orqali",
          "Bola komponent state’ini bevosita o‘zgartirib",
          "SQL so‘rovlari orqali"
        ],
        ru: [
          "Через пропсы (props)",
          "Только через localStorage",
          "Прямой мутацией дочернего состояния",
          "Через SQL-запросы"
        ]
      },
      answer: 0
    },
    {
      question: {
        en: "Why should each item in a rendered list have a unique 'key' prop in React?",
        uz: "Nima uchun React’da ro‘yxat elementlariga noyob 'key' atributi berilishi kerak?",
        ru: "Зачем каждому элементу списка в React нужен уникальный проп 'key'?"
      },
      options: {
        en: [
          "To style list items automatically",
          "To encrypt the component data",
          "To make the list clickable",
          "To help React identify which items changed, were added, or were removed"
        ],
        uz: [
          "Ro‘yxatga avtomatik chiroyli dizayn berish uchun",
          "Komponent ma’lumotlarini shifrlash uchun",
          "Elementlarni bosiladigan qilish uchun",
          "Qaysi element o‘zgargani, qo‘shilgani yoki o‘chirilganini React tez aniqlashi uchun"
        ],
        ru: [
          "Чтобы автоматически стилизовать элементы списка",
          "Для шифрования данных компонента",
          "Чтобы сделать элементы кликабельными",
          "Чтобы React эффективно определял, какие элементы изменились, добавились или удалились"
        ]
      },
      answer: 3
    },
    {
      question: {
        en: "When does a useEffect hook with an empty dependency array [] run?",
        uz: "Bo‘sh bog‘liqlik massiviga ([]) ega useEffect qachon ishga tushadi?",
        ru: "Когда выполняется хук useEffect с пустым массивом зависимостей []?"
      },
      options: {
        en: [
          "On every state and prop update",
          "Only once after the component mounts",
          "Before the browser loads the HTML file",
          "Only when an error occurs"
        ],
        uz: [
          "Har safar state o‘zgarganda",
          "Komponent ekranga ilk bor joylanganda faqat bir marta",
          "Brauzer HTML faylni yuklashidan oldin",
          "Faqat xatolik yuz berganda"
        ],
        ru: [
          "При каждом обновлении state или props",
          "Только один раз после первого рендера (монтирования) компонента",
          "До загрузки HTML-файла браузером",
          "Только при возникновении ошибки"
        ]
      },
      answer: 1
    },
    {
      question: {
        en: "In JSX, which attribute is used instead of the standard HTML 'class' attribute?",
        uz: "JSX ichida HTML’dagi 'class' atributi o‘rniga nima yoziladi?",
        ru: "Какой атрибут используется в JSX вместо стандартного HTML-атрибута 'class'?"
      },
      options: {
        en: ["classList", "cssClass", "className", "styleName"],
        uz: ["classList", "cssClass", "className", "styleName"],
        ru: ["classList", "cssClass", "className", "styleName"]
      },
      answer: 2
    },
    {
      question: {
        en: "What is the Virtual DOM in React?",
        uz: "React’da Virtual DOM nima?",
        ru: "Что такое Virtual DOM в React?"
      },
      options: {
        en: [
          "A lightweight in-memory representation of the real DOM used to optimize updates",
          "A cloud server where React stores HTML files",
          "A Chrome extension for debugging CSS",
          "A hidden iframe inside index.html"
        ],
        uz: [
          "Haqiqiy DOM’ning xotiradagi yengil nusxasi bo‘lib, yangilanishlarni tezlashtiradi",
          "React fayllarni saqlaydigan bulutli server",
          "CSS xatolarini tekshiruvchi Chrome kengaytmasi",
          "index.html ichidagi yashirin iframe"
        ],
        ru: [
          "Лёгкая копия реального DOM в памяти для быстрой оптимизации обновлений интерфейса",
          "Облачный сервер, где React хранит HTML-файлы",
          "Расширение Chrome для отладки CSS",
          "Скрытый iframe внутри index.html"
        ]
      },
      answer: 0
    },
    {
      question: {
        en: "Which rule must all React Hooks follow?",
        uz: "React Hook’lardan foydalanishda qaysi qoidaga amal qilish shart?",
        ru: "Какому правилу должны следовать все хуки в React?"
      },
      options: {
        en: [
          "They can only be called inside loops",
          "They must only be called at the top level of React functional components or custom hooks",
          "They must always return JSX elements",
          "They can only be used inside class components"
        ],
        uz: [
          "Ularni faqat sikllar (for/while) ichida chaqirish mumkin",
          "Ularni faqat funksional komponent yoki custom hook’ning yuqori darajasida chaqirish kerak",
          "Ular har doim JSX qaytarishi shart",
          "Ular faqat class komponentlarda ishlaydi"
        ],
        ru: [
          "Их можно вызывать только внутри циклов",
          "Их нужно вызывать только на верхнем уровне функциональных компонентов или кастомных хуков",
          "Они обязаны всегда возвращать JSX-разметку",
          "Их можно использовать только в классовых компонентах"
        ]
      },
      answer: 1
    },
    {
      question: {
        en: "How do you properly update a numeric 'count' state based on its previous value?",
        uz: "Raqamli 'count' state qiymatini oldingi qiymatiga asoslanib to‘g‘ri oshirish qanday yoziladi?",
        ru: "Как правильно обновить состояние 'count' на основе его предыдущего значения?"
      },
      options: {
        en: [
          "count = count + 1",
          "useState(count + 1)",
          "this.count++",
          "setCount(prev => prev + 1)"
        ],
        uz: [
          "count = count + 1",
          "useState(count + 1)",
          "this.count++",
          "setCount(prev => prev + 1)"
        ],
        ru: [
          "count = count + 1",
          "useState(count + 1)",
          "this.count++",
          "setCount(prev => prev + 1)"
        ]
      },
      answer: 3
    },
    {
      question: {
        en: "What must every React functional component name start with?",
        uz: "Har bir React komponenti nomi nima bilan boshlanishi shart?",
        ru: "С чего обязательно должно начинаться имя каждого компонента в React?"
      },
      options: {
        en: [
          "An underscore (_)",
          "A lowercase letter",
          "A capital (uppercase) letter",
          "The dollar sign ($)"
        ],
        uz: [
          "Pastki chiziq (_) bilan",
          "Kichik harf bilan",
          "Katta (bosh) harf bilan",
          "Dollar belgisi ($) bilan"
        ],
        ru: [
          "С нижнего подчёркивания (_)",
          "Со строчной (маленькой) буквы",
          "С заглавной (большой) буквы",
          "Со знака доллара ($)"
        ]
      },
      answer: 2
    }
  ],

  tailwind: [
    {
      question: {
        en: "What kind of CSS framework is Tailwind CSS?",
        uz: "Tailwind CSS qanday turdagi CSS freymvork hisoblanadi?",
        ru: "К какому типу CSS-фреймворков относится Tailwind CSS?"
      },
      options: {
        en: [
          "A utility-first CSS framework",
          "A server-side database ORM",
          "A JavaScript state management library",
          "A traditional component-only UI kit with no utility classes"
        ],
        uz: [
          "Utility-first (kichik tayyor klasslarga asoslangan) CSS freymvork",
          "Server ma’lumotlar bazasi ORM tizimi",
          "JavaScript state boshqaruv kutubxonasi",
          "Utility klasslarsiz oddiy tayyor tugmalar to‘plami"
        ],
        ru: [
          "Utility-first CSS-фреймворк (на основе атомарных утилитарных классов)",
          "Серверная ORM для баз данных",
          "JavaScript-библиотека управления состоянием",
          "Классический UI-кит без утилитарных классов"
        ]
      },
      answer: 0
    },
    {
      question: {
        en: "Which Tailwind CSS class turns an element into a Flexbox container?",
        uz: "Tailwind CSS’da elementni Flexbox konteynerga aylantiruvchi klass qaysi?",
        ru: "Какой класс Tailwind CSS превращает элемент во Flexbox-контейнер?"
      },
      options: {
        en: ["d-flex", "flexbox", "flex", "display-flex"],
        uz: ["d-flex", "flexbox", "flex", "display-flex"],
        ru: ["d-flex", "flexbox", "flex", "display-flex"]
      },
      answer: 2
    },
    {
      question: {
        en: "How much padding does the Tailwind class 'p-4' apply by default?",
        uz: "Tailwind CSS’dagi 'p-4' klassi standart holatda qancha ichki masofa (padding) beradi?",
        ru: "Какой внутренний отступ (padding) по умолчанию задаёт класс 'p-4' в Tailwind?"
      },
      options: {
        en: ["4px", "1rem (16px)", "4rem (64px)", "10px"],
        uz: ["4px", "1rem (16px)", "4rem (64px)", "10px"],
        ru: ["4px", "1rem (16px)", "4rem (64px)", "10px"]
      },
      answer: 1
    },
    {
      question: {
        en: "Which Tailwind prefix applies a style only when the user hovers over an element?",
        uz: "Sichqoncha element ustiga olib borilganda ishlaydigan Tailwind prefiksi qaysi?",
        ru: "Какой префикс Tailwind применяет стиль при наведении курсора на элемент?"
      },
      options: {
        en: ["on-hover:", "mouse:", "active:", "hover:"],
        uz: ["on-hover:", "mouse:", "active:", "hover:"],
        ru: ["on-hover:", "mouse:", "active:", "hover:"]
      },
      answer: 3
    },
    {
      question: {
        en: "Which Tailwind utility classes center items both horizontally and vertically inside a flex container?",
        uz: "Flex konteyner ichidagi elementlarni ham gorizontal, ham vertikal markazga tekislovchi klasslar qaysi?",
        ru: "Какие классы Tailwind центрируют элементы по горизонтали и вертикали во flex-контейнере?"
      },
      options: {
        en: [
          "justify-center items-center",
          "text-center align-middle",
          "mx-auto my-auto-flex",
          "center-x center-y"
        ],
        uz: [
          "justify-center items-center",
          "text-center align-middle",
          "mx-auto my-auto-flex",
          "center-x center-y"
        ],
        ru: [
          "justify-center items-center",
          "text-center align-middle",
          "mx-auto my-auto-flex",
          "center-x center-y"
        ]
      },
      answer: 0
    },
    {
      question: {
        en: "In Tailwind CSS, what does the responsive prefix 'md:' mean?",
        uz: "Tailwind CSS’da 'md:' moslashuvchan prefiksi nimani bildiradi?",
        ru: "Что означает адаптивный префикс 'md:' в Tailwind CSS?"
      },
      options: {
        en: [
          "Apply styles only on screens smaller than 768px",
          "Apply styles at the medium breakpoint (768px) and wider",
          "Apply styles only in dark mode",
          "Apply medium font weight"
        ],
        uz: [
          "Faqat 768px dan kichik ekranlarda ishlaydi",
          "768px (o‘rta ekran) va undan kengroq ekranlarda ishlaydi",
          "Faqat tungi rejimda ishlaydi",
          "Shrift qalinligini o‘rtacha qiladi"
        ],
        ru: [
          "Применяет стили только на экранах уже 768px",
          "Применяет стили начиная с ширины экрана 768px и шире",
          "Применяет стили только в тёмной теме",
          "Задаёт среднюю толщину шрифта"
        ]
      },
      answer: 1
    },
    {
      question: {
        en: "Which Tailwind class gives a card large rounded corners (0.75rem)?",
        uz: "Kartochka burchaklarini chiroyli yumaloq (0.75rem) qiluvchi Tailwind klassi qaysi?",
        ru: "Какой класс Tailwind задаёт карточке скруглённые углы радиусом 0.75rem?"
      },
      options: {
        en: ["border-round", "radius-xl", "rounded-xl", "corner-lg"],
        uz: ["border-round", "radius-xl", "rounded-xl", "corner-lg"],
        ru: ["border-round", "radius-xl", "rounded-xl", "corner-lg"]
      },
      answer: 2
    },
    {
      question: {
        en: "How do you style an element specifically for Dark Mode in Tailwind CSS?",
        uz: "Tailwind CSS’da tungi rejim (Dark Mode) uchun maxsus fon rangi qanday beriladi?",
        ru: "Как задать стиль элемента специально для тёмной темы (Dark Mode) в Tailwind?"
      },
      options: {
        en: [
          "night:bg-slate-800",
          "theme-dark:bg-slate-800",
          "black:bg-slate-800",
          "dark:bg-slate-800"
        ],
        uz: [
          "night:bg-slate-800",
          "theme-dark:bg-slate-800",
          "black:bg-slate-800",
          "dark:bg-slate-800"
        ],
        ru: [
          "night:bg-slate-800",
          "theme-dark:bg-slate-800",
          "black:bg-slate-800",
          "dark:bg-slate-800"
        ]
      },
      answer: 3
    },
    {
      question: {
        en: "Which Tailwind classes make text bold and white?",
        uz: "Matnni qalin (bold) va oq rangli qiluvchi Tailwind klasslari qaysi?",
        ru: "Какие классы Tailwind делают текст жирным и белым?"
      },
      options: {
        en: [
          "font-bold text-white",
          "text-bold color-white",
          "fw-bold fg-white",
          "bold white-text"
        ],
        uz: [
          "font-bold text-white",
          "text-bold color-white",
          "fw-bold fg-white",
          "bold white-text"
        ],
        ru: [
          "font-bold text-white",
          "text-bold color-white",
          "fw-bold fg-white",
          "bold white-text"
        ]
      },
      answer: 0
    },
    {
      question: {
        en: "Which Tailwind classes create a 3-column CSS Grid layout?",
        uz: "3 ustunli CSS Grid jadvalini hosil qiluvchi Tailwind klasslari qaysi?",
        ru: "Какие классы Tailwind создают сетку CSS Grid из 3 колонок?"
      },
      options: {
        en: ["cols-3", "grid grid-cols-3", "flex-grid-3", "table-cols-3"],
        uz: ["cols-3", "grid grid-cols-3", "flex-grid-3", "table-cols-3"],
        ru: ["cols-3", "grid grid-cols-3", "flex-grid-3", "table-cols-3"]
      },
      answer: 1
    }
  ],

  informatika: [
    {
      question: {
        en: "What is the binary (base-2) representation of the decimal number 13?",
        uz: "O‘nlik sanoq sistemasidagi 13 sonining ikkilik (binary) ko‘rinishi qaysi?",
        ru: "Как записывается десятичное число 13 в двоичной системе счисления?"
      },
      options: {
        en: ["1011", "1100", "1101", "1110"],
        uz: ["1011", "1100", "1101", "1110"],
        ru: ["1011", "1100", "1101", "1110"]
      },
      answer: 2
    },
    {
      question: {
        en: "How many bits make up 1 standard byte?",
        uz: "1 bayt necha bitdan iborat?",
        ru: "Сколько битов составляет 1 стандартный байт?"
      },
      options: {
        en: ["4 bits", "8 bits", "16 bits", "32 bits"],
        uz: ["4 bit", "8 bit", "16 bit", "32 bit"],
        ru: ["4 бита", "8 бит", "16 бит", "32 бита"]
      },
      answer: 1
    },
    {
      question: {
        en: "Which computer component executes program instructions and performs calculations?",
        uz: "Kompyuterning qaysi qurilmasi dastur buyruqlarini bajaradi va hisob-kitoblarni amalga oshiradi?",
        ru: "Какой компонент компьютера выполняет инструкции программ и вычисления?"
      },
      options: {
        en: [
          "CPU (Central Processing Unit)",
          "SSD (Solid State Drive)",
          "PSU (Power Supply Unit)",
          "HDMI Controller"
        ],
        uz: [
          "CPU (Markaziy protsessor)",
          "SSD (Qattiq holatdagi xotira)",
          "PSU (Quvvat bloki)",
          "HDMI kontroller"
        ],
        ru: [
          "CPU (Центральный процессор)",
          "SSD (Твердотельный накопитель)",
          "PSU (Блок питания)",
          "HDMI-контроллер"
        ]
      },
      answer: 0
    },
    {
      question: {
        en: "Which type of computer memory is volatile and clears when power is turned off?",
        uz: "Kompyuter elektr manbaidan uzilganda ichidagi ma’lumotlar o‘chib ketadigan tezkor xotira qaysi?",
        ru: "Какой тип памяти является энергозависимым и очищается при выключении питания?"
      },
      options: {
        en: ["ROM", "SSD", "Hard Disk Drive", "RAM"],
        uz: ["ROM (Doimiy xotira)", "SSD", "Qattiq disk (HDD)", "RAM (Tezkor xotira)"],
        ru: ["ROM (ПЗУ)", "SSD", "Жёсткий диск (HDD)", "RAM (Оперативная память)"]
      },
      answer: 3
    },
    {
      question: {
        en: "Which data structure works on the Last-In, First-Out (LIFO) principle?",
        uz: "Qaysi ma’lumotlar tuzilmasi «Oxirgi kirgan — birinchi chiqadi» (LIFO) tamoyili asosida ishlaydi?",
        ru: "Какая структура данных работает по принципу «Последним пришёл — первым ушёл» (LIFO)?"
      },
      options: {
        en: ["Queue", "Stack", "Graph", "Hash Table"],
        uz: ["Queue (Navbat)", "Stack (Stek)", "Graph (Graf)", "Hash Table"],
        ru: ["Очередь (Queue)", "Стек (Stack)", "Граф (Graph)", "Хеш-таблица"]
      },
      answer: 1
    },
    {
      question: {
        en: "What is the worst-case time complexity of Binary Search on a sorted array of n items?",
        uz: "Saralangan n ta elementli massivda Ikkilik qidiruv (Binary Search) algoritmining vaqt murakkabligi qanday?",
        ru: "Какова временная сложность бинарного поиска в отсортированном массиве из n элементов?"
      },
      options: {
        en: ["O(n)", "O(n²)", "O(log n)", "O(1)"],
        uz: ["O(n)", "O(n²)", "O(log n)", "O(1)"],
        ru: ["O(n)", "O(n²)", "O(log n)", "O(1)"]
      },
      answer: 2
    },
    {
      question: {
        en: "Which protocol encrypts web traffic between a browser and a server?",
        uz: "Brauzer va veb-server o‘rtasidagi aloqani shifrlab xavfsiz uzatuvchi protokol qaysi?",
        ru: "Какой протокол шифрует передачу данных между браузером и веб-сервером?"
      },
      options: {
        en: ["FTP", "HTTP", "SMTP", "HTTPS"],
        uz: ["FTP", "HTTP", "SMTP", "HTTPS"],
        ru: ["FTP", "HTTP", "SMTP", "HTTPS"]
      },
      answer: 3
    },
    {
      question: {
        en: "What is the main function of DNS (Domain Name System)?",
        uz: "DNS (Domain Name System) xizmatining asosiy vazifasi nima?",
        ru: "Какова основная функция DNS (системы доменных имён)?"
      },
      options: {
        en: [
          "Translating domain names like example.com into IP addresses",
          "Removing malware from downloaded files",
          "Rendering 3D graphics in the browser",
          "Increasing Wi-Fi router signal range"
        ],
        uz: [
          "example.com kabi domen nomlarini IP-manzillarga o‘girish",
          "Yuklab olingan fayllarni viruslardan tozalash",
          "Brauzerda 3D grafikalarni chizish",
          "Wi-Fi router signalini kuchaytirish"
        ],
        ru: [
          "Преобразование доменных имён (например, example.com) в IP-адреса",
          "Удаление вирусов из скачанных файлов",
          "Отрисовка 3D-графики в браузере",
          "Увеличение радиуса сигнала Wi-Fi роутера"
        ]
      },
      answer: 0
    },
    {
      question: {
        en: "In Boolean algebra, what does the expression (TRUE AND FALSE) evaluate to?",
        uz: "Mantiqiy algebrada (ROST VA YOLG‘ON) ya’ni (TRUE AND FALSE) ifodasi nimaga teng?",
        ru: "Чему равно логическое выражение (ИСТИНА И ЛОЖЬ / TRUE AND FALSE) в булевой алгебре?"
      },
      options: {
        en: ["TRUE", "FALSE", "NULL", "UNDEFINED"],
        uz: ["TRUE (Rost)", "FALSE (Yolg‘on)", "NULL", "UNDEFINED"],
        ru: ["TRUE (Истина)", "FALSE (Ложь)", "NULL", "UNDEFINED"]
      },
      answer: 1
    },
    {
      question: {
        en: "Which of the following is an Operating System?",
        uz: "Quyidagilardan qaysi biri Operatsion Tizim (OS) hisoblanadi?",
        ru: "Что из перечисленного является операционной системой?"
      },
      options: {
        en: ["PostgreSQL", "Mozilla Firefox", "Linux", "HTML5"],
        uz: ["PostgreSQL", "Mozilla Firefox", "Linux", "HTML5"],
        ru: ["PostgreSQL", "Mozilla Firefox", "Linux", "HTML5"]
      },
      answer: 2
    }
  ]
};

/* =========================================================================
   CATEGORY STYLING METADATA & APP CONSTANTS
   ========================================================================= */

export const CATEGORY_META = {
  html: {
    key: 'html',
    title: 'HTML',
    badgeColor: 'bg-orange-100 text-orange-700 dark:bg-orange-900/40 dark:text-orange-300',
    barColor: 'bg-orange-500',
    iconBg: 'bg-orange-50 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400',
  },
  css: {
    key: 'css',
    title: 'CSS',
    badgeColor: 'bg-sky-100 text-sky-700 dark:bg-sky-900/40 dark:text-sky-300',
    barColor: 'bg-sky-500',
    iconBg: 'bg-sky-50 text-sky-600 dark:bg-sky-900/30 dark:text-sky-400',
  },
  javascript: {
    key: 'javascript',
    title: 'JavaScript',
    badgeColor: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
    barColor: 'bg-amber-500',
    iconBg: 'bg-amber-50 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400',
  },
  react: {
    key: 'react',
    title: 'React JS',
    badgeColor: 'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/40 dark:text-cyan-300',
    barColor: 'bg-cyan-500',
    iconBg: 'bg-cyan-50 text-cyan-600 dark:bg-cyan-900/30 dark:text-cyan-400',
  },
  tailwind: {
    key: 'tailwind',
    title: 'Tailwind CSS',
    badgeColor: 'bg-teal-100 text-teal-700 dark:bg-teal-900/40 dark:text-teal-300',
    barColor: 'bg-teal-500',
    iconBg: 'bg-teal-50 text-teal-600 dark:bg-teal-900/30 dark:text-teal-400',
  },
  informatika: {
    key: 'informatika',
    title: 'Informatika',
    badgeColor: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300',
    barColor: 'bg-brand-600',
    iconBg: 'bg-indigo-50 text-brand-600 dark:bg-indigo-900/30 dark:text-indigo-400',
  }
};

export const SECONDS_PER_QUESTION = 30;
export const POINTS_PER_CORRECT = 10;

export const STORAGE_KEYS = {
  THEME: 'quizmaster_theme',
  LANGUAGE: 'quizmaster_language',
  USERNAME: 'quizmaster_username',
  USERS: 'quizmaster_users',
  AUTH_USER: 'quizmaster_auth_user',
  LEADERBOARD: 'quizmaster_leaderboard',
  LAST_RESULT: 'quizmaster_last_result',
  ACTIVE_PAGE: 'quizmaster_active_page'
};

// Initial sample scores loaded only on first visit (so the dashboard charts look vibrant right away)
export const INITIAL_SAMPLE_RESULTS = [
  {
    id: 'sample-1',
    name: 'Sardorbek@school.uz',
    category: 'react',
    categoryTitle: 'React JS',
    score: 90,
    timeTaken: 48,
    date: '2026-12-15T10:20:00.000Z'
  },
  {
    id: 'sample-2',
    name: 'Madina@school.uz',
    category: 'html',
    categoryTitle: 'HTML',
    score: 80,
    timeTaken: 52,
    date: '2026-12-16T11:15:00.000Z'
  },
  {
    id: 'sample-3',
    name: 'Jasur@school.uz',
    category: 'tailwind',
    categoryTitle: 'Tailwind CSS',
    score: 80,
    timeTaken: 57,
    date: '2026-12-16T14:40:00.000Z'
  },
  {
    id: 'sample-4',
    name: 'Dilnoza@school.uz',
    category: 'javascript',
    categoryTitle: 'JavaScript',
    score: 70,
    timeTaken: 61,
    date: '2026-12-17T09:30:00.000Z'
  },
  {
    id: 'sample-5',
    name: 'Azizbek@school.uz',
    category: 'css',
    categoryTitle: 'CSS',
    score: 60,
    timeTaken: 64,
    date: '2026-12-17T16:10:00.000Z'
  },
  {
    id: 'sample-6',
    name: 'Kamola@school.uz',
    category: 'informatika',
    categoryTitle: 'Informatika',
    score: 60,
    timeTaken: 70,
    date: '2026-12-18T08:45:00.000Z'
  }
];
