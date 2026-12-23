import { useState, useEffect, useRef } from 'react';
import {
  generateUstozReply,
  USTOZ_API_KEY_STORAGE
} from '../utils/ustozAiEngine';
import { quizData } from '../data/quizData';
import {
  getInitials,
  getLocalizedText,
  prepareShuffledQuiz
} from '../utils/helpers';
import LanguageSwitcher from './LanguageSwitcher';

const VOICE_ENABLED_KEY = 'quizmaster_ustoz_voice_enabled';

// Clean Markdown & emojis so browser speech synthesis reads natural sentences
function cleanForSpeech(rawText = '') {
  return String(rawText)
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/[•►▶✅❌🏆💡📊🎯🎓👋😊🌟📘🎨⚛️🌊⚡💻🎮🎙🔊]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

// Pick the most natural available browser voice for UZ, RU, or EN
function selectBestVoice(voices = [], language = 'uz') {
  if (!voices.length) return null;

  const findByPrefix = (prefix) =>
    voices.find(
      (v) =>
        v.lang.toLowerCase().startsWith(prefix) &&
        (v.name.includes('Natural') || v.name.includes('Google'))
    ) || voices.find((v) => v.lang.toLowerCase().startsWith(prefix));

  if (language === 'ru') return findByPrefix('ru') || voices[0];
  if (language === 'en') return findByPrefix('en-us') || findByPrefix('en') || voices[0];
  return findByPrefix('uz') || findByPrefix('tr') || findByPrefix('ru') || voices[0];
}

// Format current clock time like "7:27 PM" / "19:27"
function getTimeStamp(language = 'uz') {
  const now = new Date();
  if (language === 'en') {
    return now.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  }
  return now.toLocaleTimeString('ru-RU', {
    hour: '2-digit',
    minute: '2-digit'
  });
}

// Pick one random shuffled question across all 6 categories for inline Mini-Quiz
function pickRandomMiniQuestion() {
  const catKeys = Object.keys(quizData);
  const randomCat = catKeys[Math.floor(Math.random() * catKeys.length)];
  const shuffledList = prepareShuffledQuiz(randomCat);
  return {
    category: randomCat,
    ...shuffledList[0]
  };
}

/**
 * Glowing Neon-Purple Brain Icon matching the AI Teacher reference screenshot
 */
function NeonBrainIcon({ className = 'w-8 h-8' }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="neonBrainGrad" x1="8" y1="6" x2="40" y2="42" gradientUnits="userSpaceOnUse">
          <stop stopColor="#C084FC" />
          <stop offset="0.5" stopColor="#9333EA" />
          <stop offset="1" stopColor="#6366F1" />
        </linearGradient>
      </defs>
      <path
        d="M23 11C18.5 11 15 14 14.2 18C11.2 18.8 9 21.6 9 25C9 28.1 10.9 30.8 13.7 31.8C14.3 35.3 17.4 38 21.2 38H23V11Z"
        stroke="url(#neonBrainGrad)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M25 11C29.5 11 33 14 33.8 18C36.8 18.8 39 21.6 39 25C39 28.1 37.1 30.8 34.3 31.8C33.7 35.3 30.6 38 26.8 38H25V11Z"
        stroke="url(#neonBrainGrad)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M17 19C19 19 20 20.5 20 22.5M15 26C17.5 26 19 27.5 19 30M31 19C29 19 28 20.5 28 22.5M33 26C30.5 26 29 27.5 29 30"
        stroke="#E9D5FF"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Lightweight inline Markdown formatter for AI Teacher bubbles
 */
function FormattedMessage({ text }) {
  const lines = String(text || '').split('\n');

  function parseInline(line) {
    const tokens = line.split(/(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g);
    return tokens.map((part, idx) => {
      if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
        return (
          <code
            key={idx}
            className="px-1.5 py-0.5 mx-0.5 rounded bg-purple-500/20 text-purple-200 border border-purple-400/30 font-mono text-xs font-semibold"
          >
            {part.slice(1, -1)}
          </code>
        );
      }
      if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
        return (
          <strong key={idx} className="font-bold text-white">
            {part.slice(2, -2)}
          </strong>
        );
      }
      if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
        return (
          <em key={idx} className="italic text-purple-200">
            {part.slice(1, -1)}
          </em>
        );
      }
      return <span key={idx}>{part}</span>;
    });
  }

  return (
    <div className="space-y-1.5 leading-relaxed">
      {lines.map((line, idx) =>
        line.trim() === '' ? (
          <div key={idx} className="h-1" />
        ) : (
          <p key={idx}>{parseInline(line)}</p>
        )
      )}
    </div>
  );
}

/**
 * UstozAI Component — Obsidian Dark & Glowing Neon-Purple AI Teacher Workspace
 * Features:
 * - Left Neon-Purple AI Teacher sidebar (Chat, Quizzes, Study Plan, Progress, Settings, Pro/Voice card, Profile)
 * - Top Quick Actions bar (New Quiz, Study Plan, My Progress, Voice toggle, Language switcher, Close)
 * - Flowing neon-purple wave ambient background
 * - Left AI glass bubbles with glowing brain avatar + Right purple gradient student bubbles
 * - Interactive 2x2 radio-card inline Mini-Quizzes ("Quiz #1 • 10 points • Multiple Choice")
 * - Voice SpeechSynthesis (AI talks aloud) + Web Speech API Microphone + Always-ready Chat Input Bar
 */
export default function UstozAI({
  isOpen,
  onToggleOpen,
  language,
  onChangeLanguage,
  t,
  currentPage,
  currentQuestion,
  lastResult,
  leaderboard,
  username,
  externalTrigger,
  onConsumeTrigger
}) {
  const [messages, setMessages] = useState([]);
  const [activeNav, setActiveNav] = useState('chat');
  const [bonusPoints, setBonusPoints] = useState(() => {
    try {
      return Number(localStorage.getItem('quizmaster_ustoz_xp') || 0);
    } catch (e) {
      return 0;
    }
  });
  const [quizCounter, setQuizCounter] = useState(1);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speakingMsgId, setSpeakingMsgId] = useState(null);
  const [voiceEnabled, setVoiceEnabled] = useState(() => {
    try {
      const saved = localStorage.getItem(VOICE_ENABLED_KEY);
      return saved === null ? true : saved === '1';
    } catch (e) {
      return true;
    }
  });
  const [voiceNotice, setVoiceNotice] = useState('');
  const [showSettings, setShowSettings] = useState(false);

  const [apiKeyInput, setApiKeyInput] = useState(() => {
    try {
      return localStorage.getItem(USTOZ_API_KEY_STORAGE) || '';
    } catch (e) {
      return '';
    }
  });
  const [hasSavedKey, setHasSavedKey] = useState(() => {
    try {
      return Boolean(localStorage.getItem(USTOZ_API_KEY_STORAGE)?.trim());
    } catch (e) {
      return false;
    }
  });

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);
  const recognitionRef = useRef(null);

  const leaderboardUserPts = leaderboard
    .filter((e) =>
      username.trim()
        ? e.name.trim().toLowerCase() === username.trim().toLowerCase()
        : false
    )
    .reduce((sum, e) => sum + (e.score || 0), 0);
  const displayPoints = (leaderboardUserPts || 260) + bonusPoints;
  const displayName = username?.trim() || t.edunova?.roleLabel || 'Student';

  const ui = {
    uz: {
      subtitle: 'Shaxsiy IT ustozingiz',
      navChat: 'Suhbat',
      navLessons: 'Darslar',
      navPlan: 'O‘quv rejasi',
      navProgress: 'Natijalarim',
      navSettings: 'Sozlamalar',
      quickActions: 'Tezkor darslar:',
      teachLesson: 'Dars o‘rganish',
      studyPlan: 'O‘quv rejasi',
      myProgress: 'Natijalarim',
      optionalQuiz: '1 ta mashq',
      multipleChoice: '10 ball • 4 ta variant',
      nextQuizBtn: 'Yana 1 ta mashq',
      startQuizBtn: 'Yangi mashq',
      proTitle: 'Ovozli Ustoz AI',
      proDesc: 'Har bir mavzuni ustozdek ovozda tushuntirib beradi!',
      proBtnOn: 'Ovoz: YOQILGAN',
      proBtnOff: 'Ovoz: O‘CHIQ',
      role: 'O‘quvchi',
      backLabel: 'QuizMasterga qaytish',
      typePlaceholder: 'Ustozdan istalgan mavzuni so‘rang (masalan: HTML nima?)...',
      welcomeTeacher:
        'Assalomu alaykum! 👋 Men sizning shaxsiy **IT ustozingizman**.\nSizni testlar bilan qiynamayman — avval har bir mavzuni oddiy tilda, hayotiy misollar va kodlar bilan **noldan tushuntirib beraman**. Qaysi mavzudan darsni boshlaymiz?',
      pickTopicTitle: 'Qaysi mavzuni o‘rgatib beray?',
      pickTopicSub: 'Mavzuni tanlang — men sizga oddiy va tushunarli dars o‘tib beraman',
      teachAnother: '📚 Boshqa mavzuni o‘rganish',
      practiceOne: '⚡ Shu mavzudan 1 ta mashq'
    },
    ru: {
      subtitle: 'Ваш личный IT-учитель',
      navChat: 'Чат',
      navLessons: 'Уроки',
      navPlan: 'План учёбы',
      navProgress: 'Прогресс',
      navSettings: 'Настройки',
      quickActions: 'Быстрые уроки:',
      teachLesson: 'Начать урок',
      studyPlan: 'План учёбы',
      myProgress: 'Мой прогресс',
      optionalQuiz: '1 задание',
      multipleChoice: '10 баллов • Выбор ответа',
      nextQuizBtn: 'Ещё 1 задание',
      startQuizBtn: 'Новое задание',
      proTitle: 'Голосовой ИИ Учитель',
      proDesc: 'Объясняет каждую тему голосом как настоящий учитель!',
      proBtnOn: 'Голос: ВКЛ',
      proBtnOff: 'Голос: ВЫКЛ',
      role: 'Ученик',
      backLabel: 'Назад в QuizMaster',
      typePlaceholder: 'Спросите учителя любую тему (например: Что такое HTML?)...',
      welcomeTeacher:
        'Здравствуйте! 👋 Я ваш личный **IT-учитель**.\nЯ не буду заваливать вас тестами — сначала спокойно объясню любую тему простыми словами с примерами кода. С какой темы начнём урок?',
      pickTopicTitle: 'Какую тему объяснить сегодня?',
      pickTopicSub: 'Выберите тему — я проведу понятный пошаговый урок',
      teachAnother: '📚 Изучить другую тему',
      practiceOne: '⚡ 1 проверочный вопрос'
    },
    en: {
      subtitle: 'Your Personal IT Teacher',
      navChat: 'Chat',
      navLessons: 'Lessons',
      navPlan: 'Study Plan',
      navProgress: 'Progress',
      navSettings: 'Settings',
      quickActions: 'Quick Lessons:',
      teachLesson: 'Start Lesson',
      studyPlan: 'Study Plan',
      myProgress: 'My Progress',
      optionalQuiz: '1 Practice',
      multipleChoice: '10 points • Multiple Choice',
      nextQuizBtn: 'Another Practice',
      startQuizBtn: 'Practice Question',
      proTitle: 'Voice AI Teacher',
      proDesc: 'Explains every IT topic out loud like a real mentor!',
      proBtnOn: 'Voice: ON',
      proBtnOff: 'Voice: OFF',
      role: 'Student',
      backLabel: 'Back to QuizMaster',
      typePlaceholder: 'Ask your teacher any topic (e.g. Explain React useState)...',
      welcomeTeacher:
        'Hello! 👋 I am your personal **IT Teacher**.\nInstead of throwing endless tests at you, I will teach you step by step with clear explanations and real code examples. Which topic would you like to learn first?',
      pickTopicTitle: 'Which topic should I teach you?',
      pickTopicSub: 'Pick any topic below and I will walk you through it like a real mentor',
      teachAnother: '📚 Learn another topic',
      practiceOne: '⚡ Try 1 practice question'
    }
  }[language] || {
    subtitle: 'Your Personal IT Teacher',
    navChat: 'Chat',
    navLessons: 'Lessons',
    navPlan: 'Study Plan',
    navProgress: 'Progress',
    navSettings: 'Settings',
    quickActions: 'Quick Lessons:',
    teachLesson: 'Start Lesson',
    studyPlan: 'Study Plan',
    myProgress: 'My Progress',
    optionalQuiz: '1 Practice',
    multipleChoice: '10 points • Multiple Choice',
    nextQuizBtn: 'Another Practice',
    startQuizBtn: 'Practice Question',
    proTitle: 'Voice AI Teacher',
    proDesc: 'Explains every IT topic out loud like a real mentor!',
    proBtnOn: 'Voice: ON',
    proBtnOff: 'Voice: OFF',
    role: 'Student',
    backLabel: 'Back to QuizMaster',
    typePlaceholder: 'Ask your teacher any topic (e.g. Explain React useState)...',
    welcomeTeacher:
      'Hello! 👋 I am your personal **IT Teacher**.\nInstead of throwing endless tests at you, I will teach you step by step with clear explanations and real code examples. Which topic would you like to learn first?',
    pickTopicTitle: 'Which topic should I teach you?',
    pickTopicSub: 'Pick any topic below and I will walk you through it like a real mentor',
    teachAnother: '📚 Learn another topic',
    practiceOne: '⚡ Try 1 practice question'
  };

  function buildInitialConversation(langCode) {
    const stamp = getTimeStamp(langCode);
    return [
      {
        id: 'intro-teacher',
        type: 'ai',
        isWelcomeTeacher: true,
        time: stamp
      },
      {
        id: 'topic-picker-1',
        type: 'lesson_picker',
        time: stamp
      }
    ];
  }

  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 0) {
        setQuizCounter(2);
        return buildInitialConversation(language);
      }
      return prev;
    });
  }, []);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    }
  }, [messages, isTyping, isOpen]);

  function stopSpeaking() {
    try {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    } catch (e) {}
    setIsSpeaking(false);
    setSpeakingMsgId(null);
  }

  function speakText(text, msgId = null, force = false) {
    if (!force && !voiceEnabled) return;
    if (typeof window === 'undefined' || !window.speechSynthesis) return;

    const cleaned = cleanForSpeech(text);
    if (!cleaned) return;

    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(cleaned);
      const voices = window.speechSynthesis.getVoices();
      const chosenVoice = selectBestVoice(voices, language);
      if (chosenVoice) {
        utterance.voice = chosenVoice;
        utterance.lang = chosenVoice.lang;
      } else {
        utterance.lang =
          language === 'ru' ? 'ru-RU' : language === 'en' ? 'en-US' : 'uz-UZ';
      }
      utterance.rate = 0.98;
      utterance.pitch = 1.03;

      utterance.onstart = () => {
        setIsSpeaking(true);
        setSpeakingMsgId(msgId);
      };
      utterance.onend = () => {
        setIsSpeaking(false);
        setSpeakingMsgId(null);
      };
      utterance.onerror = () => {
        setIsSpeaking(false);
        setSpeakingMsgId(null);
      };

      window.speechSynthesis.speak(utterance);
    } catch (e) {
      setIsSpeaking(false);
      setSpeakingMsgId(null);
    }
  }

  useEffect(() => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.getVoices();
    }
    return () => stopSpeaking();
  }, []);

  function handleToggleVoiceEnabled() {
    setVoiceEnabled((prev) => {
      const next = !prev;
      if (!next) stopSpeaking();
      try {
        localStorage.setItem(VOICE_ENABLED_KEY, next ? '1' : '0');
      } catch (e) {}
      return next;
    });
  }

  useEffect(() => {
    if (!isOpen) {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch (e) {}
        setIsListening(false);
      }
      stopSpeaking();
    }
  }, [isOpen]);

  function pushNewMiniQuiz(includeUserBubble = false) {
    setActiveNav('quizzes');
    const stamp = getTimeStamp(language);
    const nextQ = pickRandomMiniQuestion();
    const nextNum = quizCounter;
    setQuizCounter((n) => n + 1);

    const newQuizId = `mq-${Date.now()}`;
    setMessages((prev) => [
      ...prev,
      ...(includeUserBubble
        ? [
            {
              id: `u-quiz-${Date.now()}`,
              type: 'user',
              textKey: 'yesStartReply',
              time: stamp
            }
          ]
        : []),
      {
        id: newQuizId,
        type: 'mini_quiz',
        quizNumber: nextNum,
        questionObj: nextQ,
        selectedIdx: null,
        time: stamp
      }
    ]);

    speakText(getLocalizedText(nextQ.question, language), newQuizId);
  }

  function handleSelectMiniQuizOption(messageId, optionIdx) {
    const stamp = getTimeStamp(language);
    let answeredCorrectly = false;
    let correctOptionObj = null;

    setMessages((prev) =>
      prev.map((m) => {
        if (m.id !== messageId || m.selectedIdx !== null) return m;
        answeredCorrectly = optionIdx === m.questionObj.answer;
        correctOptionObj = m.questionObj.options[m.questionObj.answer];
        return { ...m, selectedIdx: optionIdx };
      })
    );

    if (correctOptionObj === null) return;

    if (answeredCorrectly) {
      const updatedXp = bonusPoints + 10;
      setBonusPoints(updatedXp);
      try {
        localStorage.setItem('quizmaster_ustoz_xp', String(updatedXp));
      } catch (e) {}
    }

    setTimeout(() => {
      const fbId = `fb-${Date.now()}`;
      setMessages((prev) => [
        ...prev,
        {
          id: fbId,
          type: 'ai',
          isFeedback: true,
          answeredCorrectly,
          correctOptionObj,
          showNextQuizBtn: true,
          time: stamp
        }
      ]);

      const spokenFeedback = answeredCorrectly
        ? t.ustozAi.correctBubble
        : t.ustozAi.wrongBubble(getLocalizedText(correctOptionObj, language));
      speakText(spokenFeedback, fbId);
    }, 300);
  }

  async function sendPrompt(displayText, intent = null) {
    const trimmed = (displayText || '').trim();
    if (!trimmed || isTyping) return;

    if (intent === 'start_mini_quiz') {
      pushNewMiniQuiz(true);
      return;
    }

    const stamp = getTimeStamp(language);
    const userMsg = {
      id: `u-${Date.now()}`,
      type: 'user',
      text: trimmed,
      time: stamp
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    const minDelay = new Promise((res) => setTimeout(res, 420));

    try {
      const [replyText] = await Promise.all([
        generateUstozReply({
          userMessage: trimmed,
          intent,
          language,
          currentQuestion: currentPage === 'quiz' ? currentQuestion : null,
          lastResult,
          leaderboard,
          username
        }),
        minDelay
      ]);

      const aiId = `ai-${Date.now()}`;
      setMessages((prev) => [
        ...prev,
        {
          id: aiId,
          type: 'ai',
          text: replyText,
          time: getTimeStamp(language)
        }
      ]);

      speakText(replyText, aiId);
    } finally {
      setIsTyping(false);
    }
  }

  useEffect(() => {
    if (externalTrigger && isOpen) {
      sendPrompt(externalTrigger.label, externalTrigger.intent);
      onConsumeTrigger?.();
    }
  }, [externalTrigger, isOpen]);

  function handleMicToggle() {
    setVoiceNotice('');

    if (isSpeaking) {
      stopSpeaking();
      return;
    }

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setVoiceNotice(t.ustozAi.voiceUnsupported);
      inputRef.current?.focus();
      return;
    }

    if (isListening && recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {}
      setIsListening(false);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang =
        language === 'ru' ? 'ru-RU' : language === 'en' ? 'en-US' : 'uz-UZ';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => setIsListening(true);
      recognition.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript;
        if (transcript && transcript.trim()) {
          sendPrompt(transcript.trim());
        }
      };
      recognition.onerror = () => setIsListening(false);
      recognition.onend = () => setIsListening(false);

      recognitionRef.current = recognition;
      recognition.start();
    } catch (e) {
      setIsListening(false);
    }
  }

  function handleSaveApiKey(e) {
    e.preventDefault();
    const cleaned = apiKeyInput.trim();
    try {
      if (cleaned) {
        localStorage.setItem(USTOZ_API_KEY_STORAGE, cleaned);
        setHasSavedKey(true);
      } else {
        localStorage.removeItem(USTOZ_API_KEY_STORAGE);
        setHasSavedKey(false);
      }
    } catch (err) {}
    setShowSettings(false);
  }

  function handleResetConversation() {
    setQuizCounter(2);
    setMessages(buildInitialConversation(language));
    setShowSettings(false);
  }

  function pushLessonPicker() {
    setActiveNav('lessons');
    const stamp = getTimeStamp(language);
    setMessages((prev) => [
      ...prev,
      {
        id: `picker-${Date.now()}`,
        type: 'lesson_picker',
        time: stamp
      }
    ]);
  }

  function handleQuickAction(actionId) {
    setActiveNav(actionId);
    if (actionId === 'lessons') {
      pushLessonPicker();
    } else if (actionId === 'quizzes') {
      pushNewMiniQuiz(true);
    } else if (actionId === 'plan') {
      sendPrompt(ui.studyPlan, 'study_plan');
    } else if (actionId === 'progress') {
      sendPrompt(
        ui.myProgress,
        lastResult ? 'analyze_result' : 'study_plan'
      );
    } else if (actionId === 'settings') {
      setShowSettings((prev) => !prev);
    } else {
      setShowSettings(false);
    }
  }

  const sidebarItems = [
    {
      id: 'chat',
      label: ui.navChat,
      icon: (
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
        </svg>
      )
    },
    {
      id: 'lessons',
      label: ui.navLessons,
      icon: (
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
        </svg>
      )
    },
    {
      id: 'plan',
      label: ui.navPlan,
      icon: (
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      id: 'progress',
      label: ui.navProgress,
      icon: (
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      )
    },
    {
      id: 'settings',
      label: ui.navSettings,
      icon: (
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      )
    }
  ];

  return (
    <>
      {/* Floating Glowing Neon-Purple AI Teacher Orb when closed */}
      {!isOpen && (
        <button
          type="button"
          onClick={onToggleOpen}
          className="fixed bottom-5 right-5 z-40 group flex items-center gap-2.5 pl-2.5 pr-4 py-2 rounded-full bg-gradient-to-r from-[#1A103D] via-[#4C1D95] to-[#7C3AED] text-white border border-purple-400/40 shadow-[0_8px_28px_rgba(124,58,237,0.5)] hover:shadow-[0_10px_34px_rgba(147,51,234,0.65)] hover:-translate-y-0.5 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-purple-400"
        >
          <span className="w-9 h-9 rounded-full bg-purple-500/20 border border-purple-300/40 flex items-center justify-center shadow-[0_0_14px_rgba(168,85,247,0.55)]">
            <NeonBrainIcon className="w-6 h-6" />
          </span>
          <span className="text-xs sm:text-sm font-extrabold tracking-wide">
            {t.ustozAi.fabLabel}
          </span>
        </button>
      )}

      {/* Full-Screen Obsidian & Neon-Purple AI Teacher Workspace */}
      {isOpen && (
        <div
          role="dialog"
          aria-label={t.ustozAi.name}
          className="fixed inset-0 z-50 flex bg-[#060611] text-slate-100 animate-fade-in overflow-hidden"
        >
          {/* Ambient Flowing Neon-Purple Light Waves Background */}
          <svg
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 w-full h-full opacity-55"
            viewBox="0 0 1440 900"
            preserveAspectRatio="none"
            fill="none"
          >
            <defs>
              <linearGradient id="purpleWave1" x1="0" y1="0" x2="1440" y2="900" gradientUnits="userSpaceOnUse">
                <stop stopColor="#9333EA" stopOpacity="0.05" />
                <stop offset="0.5" stopColor="#7C3AED" stopOpacity="0.38" />
                <stop offset="1" stopColor="#A855F7" stopOpacity="0.08" />
              </linearGradient>
              <linearGradient id="purpleWave2" x1="1440" y1="200" x2="200" y2="900" gradientUnits="userSpaceOnUse">
                <stop stopColor="#C084FC" stopOpacity="0.45" />
                <stop offset="0.6" stopColor="#6D28D9" stopOpacity="0.22" />
                <stop offset="1" stopColor="#3B0764" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M-60 440 C220 620, 420 820, 740 780 C1040 740, 1210 380, 1520 280 L1520 920 L-60 920 Z"
              fill="url(#purpleWave1)"
            />
            <path
              d="M900 900 C1080 650, 1240 500, 1500 420"
              stroke="url(#purpleWave2)"
              strokeWidth="44"
              strokeLinecap="round"
            />
            <path
              d="M-40 540 C160 660, 260 800, 460 880"
              stroke="url(#purpleWave2)"
              strokeWidth="26"
              strokeLinecap="round"
            />
          </svg>

          {/* =================================================================
              LEFT OBSIDIAN-PURPLE SIDEBAR (Desktop)
             ================================================================= */}
          <aside className="hidden md:flex w-64 shrink-0 flex-col justify-between bg-[#0B0B18]/95 backdrop-blur-xl border-r border-purple-500/25 relative z-10">
            <div>
              {/* Brand Header with Glowing Neon Brain */}
              <div className="px-5 pt-5 pb-4 flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-purple-500/15 border border-purple-400/35 shadow-[0_0_22px_rgba(168,85,247,0.45)] flex items-center justify-center shrink-0">
                  <NeonBrainIcon className="w-8 h-8" />
                </div>
                <div className="min-w-0">
                  <h1 className="text-base font-extrabold text-white tracking-tight truncate">
                    {t.ustozAi.name}
                  </h1>
                  <p className="text-[11px] text-slate-400 leading-tight truncate">
                    {ui.subtitle}
                  </p>
                </div>
              </div>

              {/* Sidebar Nav Links */}
              <nav className="px-3.5 mt-2 space-y-1.5">
                {sidebarItems.map((item) => {
                  const isActive = activeNav === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleQuickAction(item.id)}
                      className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13px] font-semibold transition-all ${
                        isActive
                          ? 'bg-gradient-to-r from-[#7C3AED] via-[#6D28D9] to-[#4C1D95]/60 text-white shadow-[0_0_20px_rgba(124,58,237,0.45)] border border-purple-400/35'
                          : 'text-slate-300 hover:bg-white/[0.05] hover:text-white'
                      }`}
                    >
                      <span className={isActive ? 'text-white' : 'text-slate-400'}>
                        {item.icon}
                      </span>
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}
              </nav>

              {/* Back to QuizMaster Link */}
              <div className="px-3.5 mt-4 pt-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={onToggleOpen}
                  className="w-full flex items-center gap-2.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-amber-300 hover:bg-amber-500/10 transition-colors"
                >
                  <span>←</span>
                  <span className="truncate">{ui.backLabel}</span>
                </button>
              </div>
            </div>

            {/* Bottom Gold-Crown Voice Mode Card + Profile */}
            <div className="p-3.5 space-y-3">
              <div className="rounded-2xl bg-gradient-to-b from-[#17122B] to-[#0E0C1D] border border-purple-500/35 p-3.5 shadow-[0_0_20px_rgba(124,58,237,0.16)]">
                <div className="flex items-start gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-amber-400/15 border border-amber-400/30 flex items-center justify-center text-amber-400 shrink-0 shadow-[0_0_12px_rgba(245,158,11,0.35)]">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M5 16L3 5l5.5 5L12 4l3.5 6L21 5l-2 11H5zm14 3c0 .6-.4 1-1 1H6c-.6 0-1-.4-1-1v-1h14v1z" />
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-white truncate">
                      {ui.proTitle}
                    </p>
                    <p className="text-[10.5px] text-slate-400 leading-snug mt-0.5">
                      {ui.proDesc}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleToggleVoiceEnabled}
                  className={`mt-3 w-full py-1.5 rounded-full text-xs font-extrabold transition-all ${
                    voiceEnabled
                      ? 'bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 text-slate-950 shadow-[0_0_14px_rgba(245,158,11,0.45)]'
                      : 'bg-white/10 text-slate-300 hover:bg-white/15'
                  }`}
                >
                  {voiceEnabled ? `🔊 ${ui.proBtnOn}` : `🔇 ${ui.proBtnOff}`}
                </button>
              </div>

              {/* Student Profile Footer */}
              <div className="flex items-center justify-between px-1.5 pt-1">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 text-white text-xs font-extrabold flex items-center justify-center shrink-0 ring-2 ring-purple-400/30">
                    {getInitials(displayName)}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-white truncate">
                      {displayName}
                    </p>
                    <p className="text-[10.5px] text-slate-400 truncate">
                      {ui.role} • {displayPoints} pts
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* =================================================================
              MAIN RIGHT CHAT WORKSPACE
             ================================================================= */}
          <div className="flex-1 flex flex-col min-w-0 relative z-10">
            {/* TOP QUICK-ACTIONS BAR */}
            <header className="px-4 sm:px-6 pt-4 pb-2 shrink-0">
              <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-2.5">
                {/* Left: Mobile Back + Quick Actions Pill Container */}
                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    type="button"
                    onClick={onToggleOpen}
                    className="md:hidden px-3 py-2 rounded-xl bg-white/[0.06] hover:bg-white/10 border border-purple-500/30 text-xs font-bold text-white"
                  >
                    ←
                  </button>

                  <div className="flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 rounded-2xl bg-[#0E0F1F]/90 border border-purple-500/25 shadow-[0_0_20px_rgba(124,58,237,0.12)] overflow-x-auto">
                    <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 pr-1">
                      <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                      {ui.quickActions}
                    </span>

                    <button
                      type="button"
                      onClick={() => pushLessonPicker()}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-500/20 hover:bg-purple-500/30 border border-purple-400/40 text-xs font-bold text-purple-100 transition-all whitespace-nowrap"
                    >
                      <span>🎓</span>
                      <span>{ui.teachLesson}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleQuickAction('plan')}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.05] hover:bg-purple-500/20 border border-white/10 hover:border-purple-400/40 text-xs font-semibold text-slate-100 transition-all whitespace-nowrap"
                    >
                      <span className="text-purple-400">📖</span>
                      <span>{ui.studyPlan}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleQuickAction('progress')}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.05] hover:bg-purple-500/20 border border-white/10 hover:border-purple-400/40 text-xs font-semibold text-slate-100 transition-all whitespace-nowrap"
                    >
                      <span className="text-indigo-400">📊</span>
                      <span>{ui.myProgress}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => pushNewMiniQuiz(true)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.04] hover:bg-amber-500/15 border border-white/10 hover:border-amber-400/35 text-xs font-medium text-slate-300 hover:text-amber-200 transition-all whitespace-nowrap"
                    >
                      <span className="text-amber-400">⚡</span>
                      <span>{ui.optionalQuiz}</span>
                    </button>

                    {currentPage === 'quiz' && currentQuestion && (
                      <button
                        type="button"
                        onClick={() => sendPrompt(t.ustozAi.chipHint, 'hint')}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-400/35 text-xs font-bold text-amber-200 transition-all whitespace-nowrap"
                      >
                        <span>💡</span>
                        <span>{t.ustozAi.chipHint}</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Right: Voice Toggle + Language Switcher + Close Button */}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleToggleVoiceEnabled}
                    title={voiceEnabled ? 'Voice ON' : 'Voice OFF'}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-bold transition-all ${
                      voiceEnabled
                        ? 'bg-purple-500/20 border-purple-400/40 text-purple-200 shadow-[0_0_12px_rgba(168,85,247,0.3)]'
                        : 'bg-white/[0.04] border-white/10 text-slate-400 hover:text-white'
                    }`}
                  >
                    <span>{voiceEnabled ? '🔊' : '🔇'}</span>
                    {isSpeaking && (
                      <span className="flex items-center gap-0.5 h-3">
                        {[0, 0.14, 0.28].map((d, i) => (
                          <span
                            key={i}
                            className="w-0.5 h-full bg-amber-300 rounded-full animate-voice-bar"
                            style={{ animationDelay: `${d}s` }}
                          />
                        ))}
                      </span>
                    )}
                  </button>

                  <LanguageSwitcher
                    language={language}
                    onChangeLanguage={onChangeLanguage}
                    ariaLabel={t.nav.languageLabel}
                  />

                  <button
                    type="button"
                    onClick={onToggleOpen}
                    aria-label="Close AI Teacher"
                    className="w-9 h-9 rounded-xl bg-white/[0.05] hover:bg-rose-500/20 border border-white/10 hover:border-rose-400/40 text-slate-300 hover:text-rose-200 flex items-center justify-center transition-colors"
                  >
                    ✕
                  </button>
                </div>
              </div>
            </header>

            {/* Optional Settings Drawer (API Key + Reset Chat) */}
            {showSettings && (
              <div className="px-4 sm:px-6 pb-2 shrink-0">
                <div className="max-w-3xl mx-auto rounded-2xl bg-[#121326] border border-purple-500/35 p-4 shadow-xl text-xs">
                  <form onSubmit={handleSaveApiKey} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-white">{t.ustozAi.apiTitle}</span>
                        {hasSavedKey && (
                          <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">
                            {t.ustozAi.apiSavedBadge}
                          </span>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowSettings(false)}
                        className="text-slate-400 hover:text-white"
                      >
                        ✕
                      </button>
                    </div>
                    <p className="text-[11px] text-slate-400">{t.ustozAi.apiDesc}</p>
                    <div className="flex flex-wrap items-center gap-2">
                      <input
                        type="password"
                        value={apiKeyInput}
                        onChange={(e) => setApiKeyInput(e.target.value)}
                        placeholder={t.ustozAi.apiPlaceholder}
                        className="flex-1 min-w-[200px] px-3 py-2 rounded-xl border border-purple-500/30 bg-[#0A0A17] text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] text-white font-bold"
                      >
                        {t.ustozAi.apiSave}
                      </button>
                      <button
                        type="button"
                        onClick={handleResetConversation}
                        className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-slate-200 font-semibold"
                      >
                        {t.ustozAi.clearChat}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            )}

            {/* =================================================================
                CHAT CONVERSATION FEED
               ================================================================= */}
            <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-4">
              <div className="max-w-4xl mx-auto space-y-5">
                {messages.map((msg) => {
                  /* 1. Student Purple Gradient Bubble (Right-aligned like reference) */
                  if (msg.type === 'user') {
                    const contentText = msg.textKey
                      ? t.ustozAi[msg.textKey]
                      : msg.text;
                    return (
                      <div key={msg.id} className="flex justify-end items-start gap-3">
                        <div className="flex flex-col items-end max-w-[80%]">
                          <div className="px-5 py-3 rounded-2xl rounded-tr-sm bg-gradient-to-r from-[#7C3AED] to-[#6366F1] text-white text-xs sm:text-sm font-medium shadow-[0_6px_24px_rgba(124,58,237,0.42)]">
                            {contentText}
                          </div>
                          <span className="text-[10.5px] text-slate-400 mt-1.5 pr-1 flex items-center gap-1">
                            <span>{msg.time}</span>
                            <span className="text-sky-400">✓✓</span>
                          </span>
                        </div>
                        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 text-white text-xs font-extrabold flex items-center justify-center shrink-0 ring-2 ring-purple-400/40 shadow-[0_0_14px_rgba(124,58,237,0.45)]">
                          {getInitials(displayName)}
                        </div>
                      </div>
                    );
                  }

                  /* 2. AI Teacher Dark Glass Bubble (Left-aligned with Glowing Brain Avatar) */
                  if (msg.type === 'ai') {
                    const contentText = msg.isWelcomeTeacher
                      ? ui.welcomeTeacher
                      : msg.isFeedback
                      ? msg.answeredCorrectly
                        ? t.ustozAi.correctBubble
                        : t.ustozAi.wrongBubble(
                            getLocalizedText(msg.correctOptionObj, language)
                          )
                      : msg.textKey
                      ? t.ustozAi[msg.textKey]
                      : msg.text;

                    return (
                      <div key={msg.id} className="flex justify-start items-start gap-3">
                        <div className="w-10 h-10 rounded-full bg-[#15122B] border border-purple-400/40 shadow-[0_0_18px_rgba(168,85,247,0.45)] flex items-center justify-center shrink-0">
                          <NeonBrainIcon className="w-7 h-7" />
                        </div>

                        <div className="flex flex-col items-start max-w-[82%]">
                          <div className="px-5 py-3.5 rounded-2xl rounded-tl-sm bg-[#131426]/95 border border-purple-500/25 text-slate-100 text-xs sm:text-sm shadow-[0_6px_24px_rgba(0,0,0,0.35)]">
                            <FormattedMessage text={contentText} />
                          </div>

                          <div className="flex items-center gap-2.5 mt-1.5 pl-1">
                            <span className="text-[10.5px] text-slate-400 flex items-center gap-1">
                              <span className="text-purple-400">✓✓</span>
                              <span>{msg.time}</span>
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                speakingMsgId === msg.id
                                  ? stopSpeaking()
                                  : speakText(contentText, msg.id, true)
                              }
                              title="Listen"
                              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10.5px] font-bold transition-colors ${
                                speakingMsgId === msg.id
                                  ? 'bg-purple-500/30 text-purple-200'
                                  : 'text-slate-400 hover:text-purple-300 hover:bg-white/5'
                              }`}
                            >
                              <span>{speakingMsgId === msg.id ? '⏹' : '🔊'}</span>
                            </button>
                          </div>

                          {/* Gentle Teacher Follow-Up Buttons (Teach Another Topic + Optional 1-Question Practice) */}
                          {!msg.isWelcomeTeacher && !msg.isFeedback && (
                            <div className="mt-2.5 flex flex-wrap items-center gap-2">
                              <button
                                type="button"
                                onClick={() => pushLessonPicker()}
                                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-purple-500/20 hover:bg-purple-500/30 border border-purple-400/35 text-purple-200 text-xs font-bold transition-all"
                              >
                                {ui.teachAnother}
                              </button>
                              <button
                                type="button"
                                onClick={() => pushNewMiniQuiz(false)}
                                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white/[0.05] hover:bg-amber-500/15 border border-white/10 hover:border-amber-400/35 text-slate-300 hover:text-amber-200 text-xs font-semibold transition-all"
                              >
                                {ui.practiceOne}
                              </button>
                            </div>
                          )}

                          {msg.showNextQuizBtn && (
                            <div className="mt-2.5 flex flex-wrap items-center gap-2">
                              <button
                                type="button"
                                onClick={() => pushLessonPicker()}
                                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#6D28D9] text-white text-xs font-bold shadow-[0_0_16px_rgba(124,58,237,0.4)] transition-all"
                              >
                                {ui.teachAnother}
                              </button>
                              <button
                                type="button"
                                onClick={() => pushNewMiniQuiz(false)}
                                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/[0.05] hover:bg-white/10 border border-white/10 text-slate-200 text-xs font-semibold transition-all"
                              >
                                <span>▷</span>
                                <span>{ui.nextQuizBtn}</span>
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  }

                  /* 2b. Interactive Teacher Lesson Topic Picker Card (Teach First, No Forced Quiz!) */
                  if (msg.type === 'lesson_picker') {
                    const topicButtons = [
                      {
                        key: 'html',
                        icon: '📘',
                        label: 'HTML',
                        sub: language === 'ru' ? 'Теги и структура' : language === 'en' ? 'Tags & structure' : 'Teglar va tuzilma',
                        prompt: language === 'ru' ? 'Объясни мне HTML с нуля как учитель' : language === 'en' ? 'Teach me HTML from scratch' : 'HTML nima? Menga noldan tushuntirib ber'
                      },
                      {
                        key: 'css',
                        icon: '🎨',
                        label: 'CSS',
                        sub: language === 'ru' ? 'Box Model, Flexbox' : language === 'en' ? 'Box Model & Flexbox' : 'Dizayn va Flexbox',
                        prompt: language === 'ru' ? 'Объясни CSS Flexbox и Box Model' : language === 'en' ? 'Teach me CSS Box Model and Flexbox' : 'CSS Flexbox va Box Modelni tushuntirib ber'
                      },
                      {
                        key: 'javascript',
                        icon: '⚡',
                        label: 'JavaScript',
                        sub: language === 'ru' ? 'Логика и переменные' : language === 'en' ? 'Logic & variables' : 'Mantiq va o‘zgaruvchilar',
                        prompt: language === 'ru' ? 'Объясни основы JavaScript простыми словами' : language === 'en' ? 'Teach me JavaScript fundamentals' : 'JavaScript asoslarini oddiy tilda o‘rgat'
                      },
                      {
                        key: 'react',
                        icon: '⚛️',
                        label: 'React JS',
                        sub: language === 'ru' ? 'Компоненты и Hooks' : language === 'en' ? 'Components & Hooks' : 'Komponentlar va Hooklar',
                        prompt: language === 'ru' ? 'Объясни React useState, useEffect и JSX' : language === 'en' ? 'Teach me React JSX, props and useState' : 'React JS, JSX va useState ni o‘rgat'
                      },
                      {
                        key: 'tailwind',
                        icon: '🌊',
                        label: 'Tailwind CSS',
                        sub: language === 'ru' ? 'Утилитарные классы' : language === 'en' ? 'Utility classes' : 'Tezkor klasslar',
                        prompt: language === 'ru' ? 'Объясни как работает Tailwind CSS' : language === 'en' ? 'Teach me how Tailwind CSS works' : 'Tailwind CSS qanday ishlashini o‘rgat'
                      },
                      {
                        key: 'informatika',
                        icon: '💻',
                        label: 'Informatika',
                        sub: language === 'ru' ? 'Двоичный код, CPU' : language === 'en' ? 'Binary, CPU & RAM' : 'Ikkilik sanoq, CPU',
                        prompt: language === 'ru' ? 'Объясни основы Информатики (биты, CPU, RAM)' : language === 'en' ? 'Teach me Computer Science basics (binary, CPU, RAM)' : 'Informatika asoslarini (bit, bayt, CPU, RAM) o‘rgat'
                      }
                    ];

                    return (
                      <div key={msg.id} className="flex justify-start items-start gap-3">
                        <div className="w-10 h-10 rounded-full bg-purple-600/25 border border-purple-400/45 shadow-[0_0_20px_rgba(147,51,234,0.5)] flex items-center justify-center text-lg shrink-0 mt-1">
                          🎓
                        </div>

                        <div className="flex-1 max-w-2xl rounded-2xl bg-[#101122]/95 border border-purple-500/30 p-4 sm:p-5 shadow-[0_12px_40px_rgba(0,0,0,0.5)]">
                          <h3 className="text-sm font-extrabold text-white">
                            {ui.pickTopicTitle}
                          </h3>
                          <p className="text-[11.5px] text-slate-400 mt-0.5 mb-3.5">
                            {ui.pickTopicSub}
                          </p>

                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                            {topicButtons.map((tb) => (
                              <button
                                key={tb.key}
                                type="button"
                                disabled={isTyping}
                                onClick={() => sendPrompt(tb.prompt)}
                                className="text-left p-3 rounded-xl bg-[#16182D] hover:bg-purple-500/20 border border-purple-500/20 hover:border-purple-400/60 transition-all group"
                              >
                                <div className="flex items-center gap-2">
                                  <span className="text-base">{tb.icon}</span>
                                  <span className="text-xs sm:text-[13px] font-extrabold text-white group-hover:text-purple-200">
                                    {tb.label}
                                  </span>
                                </div>
                                <p className="text-[10.5px] text-slate-400 mt-1 truncate">
                                  {tb.sub}
                                </p>
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  }

                  /* 3. Interactive Inline Quiz Card (2x2 Radio Grid matching reference screenshot) */
                  if (msg.type === 'mini_quiz') {
                    const qText = getLocalizedText(msg.questionObj.question, language);
                    const isAnswered = msg.selectedIdx !== null;

                    return (
                      <div key={msg.id} className="flex justify-start items-start gap-3">
                        <div className="w-10 h-10 rounded-full bg-purple-600/25 border border-purple-400/45 shadow-[0_0_20px_rgba(147,51,234,0.5)] flex items-center justify-center text-purple-300 shrink-0 mt-1">
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M4 6h2v2H4V6zm4 0h12v2H8V6zm-4 5h2v2H4v-2zm4 0h12v2H8v-2zm-4 5h2v2H4v-2zm4 0h12v2H8v-2z" />
                          </svg>
                        </div>

                        <div className="flex-1 max-w-2xl rounded-2xl bg-[#101122]/95 border border-purple-500/30 p-4 sm:p-5 shadow-[0_12px_40px_rgba(0,0,0,0.5)]">
                          {/* Quiz Header */}
                          <div className="flex items-center justify-between gap-2 mb-3">
                            <div>
                              <h3 className="text-sm font-extrabold text-white">
                                {t.ustozAi.miniQuizLabel(msg.quizNumber)}
                              </h3>
                              <p className="text-[11px] text-slate-400 mt-0.5">
                                {ui.multipleChoice}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                speakingMsgId === msg.id
                                  ? stopSpeaking()
                                  : speakText(qText, msg.id, true)
                              }
                              className="px-2.5 py-1 rounded-lg bg-white/[0.05] hover:bg-purple-500/20 text-xs text-purple-200 border border-white/10"
                              title="Listen"
                            >
                              {speakingMsgId === msg.id ? '⏹' : '🔊'}
                            </button>
                          </div>

                          {/* Question Prompt Box */}
                          <div className="rounded-xl bg-[#181A30] border border-purple-400/20 px-4 py-3.5 text-xs sm:text-[14px] font-semibold text-white leading-relaxed mb-3.5">
                            {qText}
                          </div>

                          {/* 2x2 Radio Option Grid */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {msg.questionObj.options.map((optVal, idx) => {
                              const optText = getLocalizedText(optVal, language);
                              const isThisSelected = msg.selectedIdx === idx;
                              const isThisCorrect = idx === msg.questionObj.answer;

                              let cardStyle =
                                'bg-[#15172B] hover:bg-[#1D1F3A] border-purple-500/20 hover:border-purple-400/55 text-slate-200';
                              let radioStyle = 'border-slate-500 text-transparent';

                              if (isAnswered) {
                                if (isThisCorrect) {
                                  cardStyle =
                                    'bg-emerald-500/15 border-emerald-400/70 text-emerald-100 shadow-[0_0_16px_rgba(16,185,129,0.25)]';
                                  radioStyle = 'border-emerald-400 bg-emerald-400 text-slate-950';
                                } else if (isThisSelected && !isThisCorrect) {
                                  cardStyle =
                                    'bg-rose-500/15 border-rose-500/70 text-rose-100';
                                  radioStyle = 'border-rose-400 bg-rose-500 text-white';
                                } else {
                                  cardStyle =
                                    'bg-[#121324]/70 border-white/5 text-slate-500 opacity-70';
                                }
                              }

                              return (
                                <button
                                  key={idx}
                                  type="button"
                                  disabled={isAnswered}
                                  onClick={() => handleSelectMiniQuizOption(msg.id, idx)}
                                  className={`text-left flex items-center gap-3 px-3.5 py-3 rounded-xl border text-xs sm:text-[13px] font-medium transition-all ${cardStyle}`}
                                >
                                  <span
                                    className={`w-4 h-4 rounded-full border-2 flex items-center justify-center text-[10px] font-extrabold shrink-0 ${radioStyle}`}
                                  >
                                    {isAnswered && isThisCorrect
                                      ? '✓'
                                      : isAnswered && isThisSelected
                                      ? '✕'
                                      : ''}
                                  </span>
                                  <span className="leading-snug">{optText}</span>
                                </button>
                              );
                            })}
                          </div>

                          {/* Bottom Purple Action Button matching "▷ Start Quiz" */}
                          <div className="mt-4 flex items-center justify-between gap-2">
                            <button
                              type="button"
                              onClick={() => pushNewMiniQuiz(false)}
                              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#6366F1] hover:from-[#8B5CF6] hover:to-[#7C3AED] text-white text-xs sm:text-sm font-bold shadow-[0_0_22px_rgba(124,58,237,0.5)] transition-all hover:scale-[1.02]"
                            >
                              <span>▷</span>
                              <span>{isAnswered ? ui.nextQuizBtn : ui.startQuizBtn}</span>
                            </button>
                            <span className="text-[11px] text-slate-500">{msg.time}</span>
                          </div>
                        </div>
                      </div>
                    );
                  }

                  return null;
                })}

                {/* AI Typing Dots */}
                {isTyping && (
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#15122B] border border-purple-400/40 flex items-center justify-center shrink-0">
                      <NeonBrainIcon className="w-7 h-7" />
                    </div>
                    <div className="px-5 py-3.5 rounded-2xl rounded-tl-sm bg-[#131426] border border-purple-500/25 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-bounce" />
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-bounce"
                        style={{ animationDelay: '0.15s' }}
                      />
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-bounce"
                        style={{ animationDelay: '0.3s' }}
                      />
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>
            </div>

            {/* =================================================================
                BOTTOM GLOWING MESSAGE INPUT & VOICE MIC BAR
               ================================================================= */}
            <footer className="px-4 sm:px-6 pb-4 pt-2 shrink-0">
              <div className="max-w-4xl mx-auto">
                {voiceNotice && (
                  <p className="text-[11px] text-amber-300 mb-1.5 pl-2">
                    {voiceNotice}
                  </p>
                )}

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    sendPrompt(inputValue);
                  }}
                  className="flex items-center gap-2 px-3 py-2 rounded-2xl bg-[#101122]/95 border border-purple-500/35 shadow-[0_0_26px_rgba(124,58,237,0.2)] focus-within:border-purple-400/75 transition-all"
                >
                  {/* Voice Microphone Button */}
                  <button
                    type="button"
                    onClick={handleMicToggle}
                    title={isListening ? t.ustozAi.listening : t.ustozAi.tapToTalk}
                    aria-label={t.ustozAi.tapToTalk}
                    className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all ${
                      isListening
                        ? 'bg-cyan-500 text-slate-950 shadow-[0_0_16px_rgba(34,211,238,0.65)] animate-pulse'
                        : isSpeaking
                        ? 'bg-emerald-500/25 text-emerald-300 border border-emerald-400/40'
                        : 'bg-white/[0.05] hover:bg-purple-500/20 text-purple-300 border border-white/10'
                    }`}
                  >
                    {isSpeaking ? (
                      <span className="flex items-center gap-0.5 h-4">
                        {[0, 0.14, 0.28, 0.12].map((d, i) => (
                          <span
                            key={i}
                            className="w-0.5 h-full rounded-full bg-emerald-300 animate-voice-bar"
                            style={{ animationDelay: `${d}s` }}
                          />
                        ))}
                      </span>
                    ) : (
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 14a3 3 0 003-3V5a3 3 0 00-6 0v6a3 3 0 003 3zm5-3a5 5 0 01-10 0H5a7 7 0 006 6.92V21h2v-3.08A7 7 0 0019 11h-2z" />
                      </svg>
                    )}
                  </button>

                  {/* Text Input */}
                  <input
                    ref={inputRef}
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder={
                      isListening ? t.ustozAi.listening : ui.typePlaceholder
                    }
                    className="flex-1 bg-transparent px-2 py-2 text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none"
                  />

                  {/* Send Button (Glowing Purple Up-Arrow matching reference) */}
                  <button
                    type="submit"
                    disabled={!inputValue.trim() || isTyping}
                    aria-label={t.ustozAi.send}
                    className="w-10 h-10 rounded-xl bg-gradient-to-r from-[#7C3AED] to-[#6366F1] hover:from-[#8B5CF6] hover:to-[#7C3AED] disabled:opacity-40 text-white flex items-center justify-center shadow-[0_0_18px_rgba(124,58,237,0.5)] transition-all shrink-0"
                  >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.3">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M12 4v11m0-11l-4 4m4-4l4 4" />
                    </svg>
                  </button>
                </form>
              </div>
            </footer>
          </div>
        </div>
      )}
    </>
  );
}
