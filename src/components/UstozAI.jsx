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

  if (language === 'ru') {
    return findByPrefix('ru') || voices[0];
  }
  if (language === 'en') {
    return findByPrefix('en-us') || findByPrefix('en') || voices[0];
  }
  // Uzbek: use native uz-UZ if installed, otherwise smooth Turkish (Latin phonetic match) or Russian/default
  return findByPrefix('uz') || findByPrefix('tr') || findByPrefix('ru') || voices[0];
}

// Format current clock time like "at 10:25 AM" / "soat 10:25"
function getTimeStamp(language = 'uz', prefix = 'at') {
  const now = new Date();
  if (language === 'en') {
    const tStr = now.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
    return `${prefix} ${tStr}`;
  }
  const tStr = now.toLocaleTimeString('ru-RU', {
    hour: '2-digit',
    minute: '2-digit'
  });
  return `${prefix} ${tStr}`;
}

// Pick one random shuffled question across all 6 categories for conversational Mini-Quiz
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
 * Lightweight inline Markdown formatter for Ustoz AI bubbles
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
            className="px-1.5 py-0.5 mx-0.5 rounded bg-indigo-50 dark:bg-slate-900 text-[#2E1490] dark:text-indigo-300 font-mono text-xs font-semibold"
          >
            {part.slice(1, -1)}
          </code>
        );
      }
      if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
        return (
          <strong key={idx} className="font-bold text-slate-900 dark:text-white">
            {part.slice(2, -2)}
          </strong>
        );
      }
      if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
        return (
          <em key={idx} className="italic">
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
 * UstozAI Component — Exact "Ai Teacher" Design from Reference Screenshot:
 * - Deep Royal-Purple Header (#2B128F) with Player Profile + Points on left, "Ustoz AI" centered, Double Gears on right
 * - Right-aligned white pill bubbles for AI Teacher + timestamps
 * - Left-aligned electric-blue (#0B77E3) pill bubbles for Student + timestamps
 * - Inline conversational Mini-Quizzes ("Quiz #1 • 10 points possible") with floating pill chips & glossy green "✓" selection
 * - Bottom Dock with centered 3D Glowing Purple Microphone Orb ("Tap to talk" via Web Speech API) + Keyboard icon toggle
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
  const [bonusPoints, setBonusPoints] = useState(() => {
    try {
      return Number(localStorage.getItem('quizmaster_ustoz_xp') || 0);
    } catch (e) {
      return 0;
    }
  });
  const [quizCounter, setQuizCounter] = useState(1);
  const [showKeyboard, setShowKeyboard] = useState(false);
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

  // Total points displayed under player's name in top-left purple header
  const leaderboardUserPts = leaderboard
    .filter((e) =>
      username.trim()
        ? e.name.trim().toLowerCase() === username.trim().toLowerCase()
        : false
    )
    .reduce((sum, e) => sum + (e.score || 0), 0);
  const displayPoints = (leaderboardUserPts || 260) + bonusPoints;
  const playerLevel = Math.max(1, Math.floor(displayPoints / 100) + 1);

  // Build initial 2 greeting bubbles + first interactive Mini-Quiz so it looks alive like the screenshot!
  function buildInitialConversation(dict, langCode) {
    const stamp = getTimeStamp(langCode, dict.ustozAi.atPrefix);
    const firstQ = pickRandomMiniQuestion();

    return [
      {
        id: 'intro-1',
        type: 'ai',
        textKey: 'intro1',
        time: stamp
      },
      {
        id: 'intro-2',
        type: 'ai',
        textKey: 'intro2',
        time: stamp
      },
      {
        id: 'sample-user-yes',
        type: 'user',
        textKey: 'yesStartReply',
        time: stamp
      },
      {
        id: 'mini-quiz-1',
        type: 'mini_quiz',
        quizNumber: 1,
        questionObj: firstQ,
        selectedIdx: null,
        time: stamp
      }
    ];
  }

  // Initialize conversation once
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 0) {
        setQuizCounter(2);
        return buildInitialConversation(t, language);
      }
      return prev;
    });
  }, []);

  // Auto-scroll to bottom when messages update
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    }
  }, [messages, isTyping, isOpen, showKeyboard]);

  // Focus text input when keyboard bar is opened
  useEffect(() => {
    if (isOpen && showKeyboard) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen, showKeyboard]);

  // Clean up SpeechRecognition & SpeechSynthesis if closed or unmounted
  function stopSpeaking() {
    try {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    } catch (e) {}
    setIsSpeaking(false);
    setSpeakingMsgId(null);
  }

  // Speak any Ustoz AI message out loud with natural voice synthesis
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

  // Preload system voices (Chrome loads voices asynchronously)
  useEffect(() => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.getVoices();
    }
    return () => stopSpeaking();
  }, []);

  // Toggle auto-voice on/off and save preference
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

  // Launch a new inline Mini-Quiz inside the chat feed
  function pushNewMiniQuiz(includeUserBubble = false) {
    const stamp = getTimeStamp(language, t.ustozAi.atPrefix);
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

    // Read the new mini-quiz question out loud!
    speakText(getLocalizedText(nextQ.question, language), newQuizId);
  }

  // Handle clicking one of the floating pill options on an inline Mini-Quiz
  function handleSelectMiniQuizOption(messageId, optionIdx) {
    const stamp = getTimeStamp(language, t.ustozAi.atPrefix);
    let answeredCorrectly = false;
    let correctOptionObj = null;

    setMessages((prev) =>
      prev.map((m) => {
        if (m.id !== messageId || m.selectedIdx !== null) return m;
        answeredCorrectly = optionIdx === m.questionObj.answer;
        correctOptionObj = m.questionObj.options[m.questionObj.answer];
        return {
          ...m,
          selectedIdx: optionIdx
        };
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
    }, 320);
  }

  // Send a student text/voice prompt to Ustoz AI
  async function sendPrompt(displayText, intent = null) {
    const trimmed = (displayText || '').trim();
    if (!trimmed || isTyping) return;

    if (intent === 'start_mini_quiz') {
      pushNewMiniQuiz(true);
      return;
    }

    const stamp = getTimeStamp(language, t.ustozAi.atPrefix);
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
          time: getTimeStamp(language, t.ustozAi.atPrefix)
        }
      ]);

      // Speak Ustoz AI's reply out loud automatically!
      speakText(replyText, aiId);
    } finally {
      setIsTyping(false);
    }
  }

  // Handle external triggers from Quiz ("Ask Hint") or Result ("Analyze Mistakes")
  useEffect(() => {
    if (externalTrigger && isOpen) {
      sendPrompt(externalTrigger.label, externalTrigger.intent);
      onConsumeTrigger?.();
    }
  }, [externalTrigger, isOpen]);

  // Web Speech API Microphone Handler ("Tap to talk")
  function handleMicToggle() {
    setVoiceNotice('');

    // If Ustoz AI is currently speaking, tapping the orb stops speech right away
    if (isSpeaking) {
      stopSpeaking();
      return;
    }

    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setVoiceNotice(t.ustozAi.voiceUnsupported);
      setShowKeyboard(true);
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

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript;
        if (transcript && transcript.trim()) {
          sendPrompt(transcript.trim());
        }
      };

      recognition.onerror = () => {
        setIsListening(false);
        setShowKeyboard(true);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (e) {
      setIsListening(false);
      setShowKeyboard(true);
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
    setMessages(buildInitialConversation(t, language));
    setShowSettings(false);
  }

  // Quick topic & helper pills
  const quickChips = [
    ...(currentPage === 'quiz' && currentQuestion
      ? [{ label: t.ustozAi.chipHint, intent: 'hint' }]
      : []),
    ...(lastResult
      ? [{ label: t.ustozAi.chipAnalyze, intent: 'analyze_result' }]
      : []),
    { label: t.ustozAi.chipMiniQuiz, intent: 'start_mini_quiz' },
    { label: t.ustozAi.chipPlan, intent: 'study_plan' },
    { label: t.ustozAi.chipReact, query: 'React Hook useState useEffect JSX' },
    { label: t.ustozAi.chipCss, query: 'CSS Flexbox Grid Box Model' },
    { label: t.ustozAi.chipCs, query: 'Informatika Binary CPU RAM' }
  ];

  const displayName = username?.trim() || t.edunova?.roleLabel || 'Student';

  return (
    <>
      {/* Floating Glowing Purple Mic/AI Orb Button when Ai Teacher screen is closed */}
      {!isOpen && (
        <button
          type="button"
          onClick={onToggleOpen}
          className="fixed bottom-5 right-5 z-40 group flex items-center gap-2.5 pl-2.5 pr-4 py-2 rounded-full bg-gradient-to-r from-[#2D1294] to-[#6D28D9] text-white shadow-[0_8px_24px_rgba(91,33,182,0.45)] hover:shadow-[0_10px_28px_rgba(91,33,182,0.6)] hover:-translate-y-0.5 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-purple-400"
        >
          <span className="w-9 h-9 rounded-full bg-gradient-to-b from-[#A855F7] via-[#7C3AED] to-[#4C1D95] ring-2 ring-purple-300/60 flex items-center justify-center shadow-inner">
            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 14a3 3 0 003-3V5a3 3 0 00-6 0v6a3 3 0 003 3zm5-3a5 5 0 01-10 0H5a7 7 0 006 6.92V21h2v-3.08A7 7 0 0019 11h-2z" />
            </svg>
          </span>
          <span className="text-xs sm:text-sm font-extrabold tracking-wide">
            {t.ustozAi.fabLabel}
          </span>
        </button>
      )}

      {/* Full-Screen "Ai Teacher" Workspace matching uploaded screenshot */}
      {isOpen && (
        <div
          role="dialog"
          aria-label={t.ustozAi.name}
          className="fixed inset-0 z-50 flex flex-col bg-[#F5F6FA] dark:bg-slate-900 text-slate-800 dark:text-slate-100 animate-fade-in"
        >
          {/* =================================================================
              TOP ROYAL-PURPLE HEADER BAR (Exact Ai Teacher Layout)
             ================================================================= */}
          <header className="bg-gradient-to-r from-[#250D82] via-[#2F1398] to-[#250D82] text-white shadow-md px-4 sm:px-7 py-3 shrink-0">
            <div className="max-w-5xl mx-auto grid grid-cols-12 items-center gap-2">
              {/* Left: Back Button + Player Avatar, Name, Blue Badge & Points */}
              <div className="col-span-5 flex items-center gap-2.5 sm:gap-3.5 min-w-0">
                <button
                  type="button"
                  onClick={onToggleOpen}
                  className="px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] sm:text-xs font-semibold text-white transition-colors shrink-0 focus:outline-none focus:ring-2 focus:ring-white/60"
                >
                  {t.ustozAi.backToApp}
                </button>

                <div className="flex items-center gap-2.5 min-w-0">
                  {/* Profile Avatar with Mini Language Badge */}
                  <div className="relative shrink-0 hidden xs:block sm:block">
                    <div className="w-10 h-10 rounded-full border-2 border-white/90 bg-gradient-to-br from-amber-400 via-orange-500 to-indigo-600 flex items-center justify-center text-xs font-extrabold text-white shadow-sm">
                      {getInitials(displayName)}
                    </div>
                    <span className="absolute -bottom-0.5 -right-1 px-1 py-[1px] rounded-full bg-white text-[#250D82] text-[8px] font-extrabold shadow">
                      {language.toUpperCase()}
                    </span>
                  </div>

                  {/* Player Name + Sky Blue Level Pill + Points Count */}
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs sm:text-sm font-semibold text-white truncate max-w-[110px] sm:max-w-[150px]">
                        {displayName}
                      </span>
                      <span className="px-1.5 py-0.5 rounded bg-[#1890FF] text-white text-[10px] font-bold leading-none shrink-0">
                        Lv.{playerLevel}
                      </span>
                    </div>
                    <p className="text-[11px] text-indigo-200/80 leading-tight mt-0.5">
                      {displayPoints} {t.ustozAi.pointsSuffix}
                    </p>
                  </div>
                </div>
              </div>

              {/* Center: "Ai Teacher / Ustoz AI" Title */}
              <div className="col-span-3 sm:col-span-4 text-center">
                <h1 className="text-sm sm:text-xl font-semibold tracking-wide text-white truncate">
                  {t.ustozAi.name}
                </h1>
              </div>

              {/* Right: Voice Sound Toggle + Language Switcher + Double Gears Icon */}
              <div className="col-span-4 sm:col-span-3 flex items-center justify-end gap-1.5 sm:gap-2.5">
                {/* Speaker Auto-Voice Toggle Button */}
                <button
                  type="button"
                  onClick={handleToggleVoiceEnabled}
                  title={voiceEnabled ? 'Voice ON' : 'Voice OFF'}
                  aria-label="Toggle AI voice"
                  className={`p-1.5 rounded-xl transition-colors focus:outline-none focus:ring-2 focus:ring-white/60 ${
                    voiceEnabled
                      ? 'bg-white/15 text-emerald-300 hover:bg-white/25'
                      : 'bg-white/5 text-white/45 hover:bg-white/15'
                  }`}
                >
                  {voiceEnabled ? (
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
                    </svg>
                  )}
                </button>

                <div>
                  <LanguageSwitcher
                    language={language}
                    onChangeLanguage={onChangeLanguage}
                    ariaLabel={t.nav.languageLabel}
                  />
                </div>

                {/* Double Gears SVG matching top-right of screenshot */}
                <button
                  type="button"
                  onClick={() => setShowSettings((prev) => !prev)}
                  title={t.ustozAi.apiTitle}
                  aria-label={t.ustozAi.apiTitle}
                  className={`p-1.5 rounded-xl transition-colors focus:outline-none focus:ring-2 focus:ring-white/60 ${
                    showSettings ? 'bg-white/25' : 'hover:bg-white/15'
                  }`}
                >
                  <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 28 28" stroke="currentColor" strokeWidth="1.7">
                    {/* Larger bottom-left gear */}
                    <circle cx="11" cy="17" r="3" />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M11 11.2v1.3m0 9v1.3m-5.8-5.8h1.3m9 0h1.3m-9.9-4.1l.9.9m6.4 6.4l.9.9m0-8.2l-.9.9m-6.4 6.4l-.9.9"
                    />
                    {/* Smaller top-right gear */}
                    <circle cx="19.5" cy="8.5" r="2.1" />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M19.5 4.3v1m0 6.4v1m-4.2-4.2h1m6.4 0h1m-7.4-3l.7.7m4.6 4.6l.7.7m0-6l-.7.7m-4.6 4.6l-.7.7"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </header>

          {/* Optional Settings & Reset Bar (when Gears icon is clicked) */}
          {showSettings && (
            <div className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 px-4 py-3 shadow-sm">
              <div className="max-w-xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <form onSubmit={handleSaveApiKey} className="flex-1 space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-800 dark:text-white">
                      {t.ustozAi.apiTitle}
                    </span>
                    {hasSavedKey && (
                      <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300 text-[10px] font-bold">
                        {t.ustozAi.apiSavedBadge}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    {t.ustozAi.apiDesc}
                  </p>
                  <div className="flex items-center gap-2 pt-0.5">
                    <input
                      type="password"
                      value={apiKeyInput}
                      onChange={(e) => setApiKeyInput(e.target.value)}
                      placeholder={t.ustozAi.apiPlaceholder}
                      className="flex-1 px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                    />
                    <button
                      type="submit"
                      className="px-3.5 py-1.5 rounded-lg bg-[#2F1398] hover:bg-[#250D82] text-white font-semibold"
                    >
                      {t.ustozAi.apiSave}
                    </button>
                    <button
                      type="button"
                      onClick={handleResetConversation}
                      className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 dark:bg-slate-700 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200 font-semibold"
                    >
                      {t.ustozAi.clearChat}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* =================================================================
              CENTERED CONVERSATION CANVAS
             ================================================================= */}
          <div className="flex-1 overflow-y-auto px-4 py-7">
            <div className="max-w-[560px] mx-auto space-y-4">
              {messages.map((msg) => {
                /* 1. AI Teacher White Pill Bubble (Right-aligned like reference image) */
                if (msg.type === 'ai') {
                  const contentText = msg.isFeedback
                    ? msg.answeredCorrectly
                      ? t.ustozAi.correctBubble
                      : t.ustozAi.wrongBubble(
                          getLocalizedText(msg.correctOptionObj, language)
                        )
                    : msg.textKey
                    ? t.ustozAi[msg.textKey]
                    : msg.text;

                  return (
                    <div key={msg.id} className="flex flex-col items-end">
                      <div className="max-w-[86%] bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 px-5 py-3 rounded-[22px] rounded-br-md shadow-[0_4px_16px_rgba(15,23,42,0.06)] border border-slate-100 dark:border-slate-700/80 text-xs sm:text-[14px]">
                        <FormattedMessage text={contentText} />
                      </div>
                      <div className="flex items-center gap-2 mt-1 pr-1">
                        <button
                          type="button"
                          onClick={() =>
                            speakingMsgId === msg.id
                              ? stopSpeaking()
                              : speakText(contentText, msg.id, true)
                          }
                          title="Listen"
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold transition-colors ${
                            speakingMsgId === msg.id
                              ? 'bg-purple-100 dark:bg-purple-900/50 text-[#7C3AED] dark:text-purple-300'
                              : 'text-slate-400 hover:text-[#7C3AED] hover:bg-slate-100 dark:hover:bg-slate-800'
                          }`}
                        >
                          <span>{speakingMsgId === msg.id ? '⏹' : '🔊'}</span>
                        </button>
                        <span className="text-[10px] text-slate-400">
                          {msg.time}
                        </span>
                      </div>

                      {msg.showNextQuizBtn && (
                        <button
                          type="button"
                          onClick={() => pushNewMiniQuiz(false)}
                          className="mt-2 px-4 py-1.5 rounded-full bg-white dark:bg-slate-800 hover:border-emerald-400 border border-slate-200 dark:border-slate-600 shadow-sm text-xs font-bold text-[#2F1398] dark:text-indigo-300 transition-all hover:-translate-y-0.5"
                        >
                          {t.ustozAi.nextQuestionChip}
                        </button>
                      )}
                    </div>
                  );
                }

                /* 2. Student Electric-Blue Pill Bubble (Left-aligned like reference image) */
                if (msg.type === 'user') {
                  const contentText = msg.textKey
                    ? t.ustozAi[msg.textKey]
                    : msg.text;

                  return (
                    <div key={msg.id} className="flex flex-col items-start">
                      <div className="max-w-[84%] bg-[#0B77E3] text-white px-5 py-3 rounded-[22px] rounded-bl-md shadow-[0_5px_15px_rgba(11,119,227,0.28)] text-xs sm:text-[14px] font-medium">
                        {contentText}
                      </div>
                      <span className="text-[10px] text-slate-400 mt-1 pl-1">
                        {msg.time}
                      </span>
                    </div>
                  );
                }

                /* 3. Inline Conversational Mini-Quiz Block ("Quiz #1 • 10 points possible" + White Pill Chips) */
                if (msg.type === 'mini_quiz') {
                  const qText = getLocalizedText(
                    msg.questionObj.question,
                    language
                  );
                  const isAnswered = msg.selectedIdx !== null;

                  return (
                    <div key={msg.id} className="pt-2 space-y-3">
                      {/* Quiz #N Header + Divider Line */}
                      <div className="border-b border-slate-200/80 dark:border-slate-700/80 pb-2">
                        <p className="text-xs font-bold text-slate-700 dark:text-slate-200">
                          {t.ustozAi.miniQuizLabel(msg.quizNumber)}
                        </p>
                        <p className="text-[11px] text-slate-400">
                          {t.ustozAi.pointsPossible}
                        </p>
                      </div>

                      {/* AI Question White Bubble (Right-aligned) */}
                      <div className="flex flex-col items-end">
                        <div className="max-w-[90%] bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100 px-5 py-3 rounded-[22px] rounded-br-md shadow-[0_4px_16px_rgba(15,23,42,0.06)] border border-slate-100 dark:border-slate-700/80 text-xs sm:text-[14px] font-medium">
                          {qText}
                        </div>
                        <div className="flex items-center gap-2 mt-1 pr-1">
                          <button
                            type="button"
                            onClick={() =>
                              speakingMsgId === msg.id
                                ? stopSpeaking()
                                : speakText(qText, msg.id, true)
                            }
                            title="Listen"
                            className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold transition-colors ${
                              speakingMsgId === msg.id
                                ? 'bg-purple-100 dark:bg-purple-900/50 text-[#7C3AED] dark:text-purple-300'
                                : 'text-slate-400 hover:text-[#7C3AED] hover:bg-slate-100 dark:hover:bg-slate-800'
                            }`}
                          >
                            <span>{speakingMsgId === msg.id ? '⏹' : '🔊'}</span>
                          </button>
                          <span className="text-[10px] text-slate-400">
                            {msg.time}
                          </span>
                        </div>
                      </div>

                      {/* Floating Pill Option Chips (Turns glossy lime-green with ✓ when correct!) */}
                      <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                        {msg.questionObj.options.map((optVal, idx) => {
                          const optText = getLocalizedText(optVal, language);
                          const isThisSelected = msg.selectedIdx === idx;
                          const isThisCorrect = idx === msg.questionObj.answer;

                          let pillStyle =
                            'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700 shadow-[0_3px_10px_rgba(0,0,0,0.05)] hover:border-[#4CD137] hover:text-slate-900 dark:hover:text-white';

                          if (isAnswered) {
                            if (isThisCorrect) {
                              // Exact glossy lime-green pill with white checkmark from screenshot!
                              pillStyle =
                                'bg-gradient-to-b from-[#6EE748] to-[#37C530] text-white font-semibold border border-transparent shadow-[0_5px_14px_rgba(64,209,52,0.42)] scale-[1.02]';
                            } else if (isThisSelected && !isThisCorrect) {
                              pillStyle =
                                'bg-red-500 text-white font-semibold border border-transparent shadow-sm';
                            } else {
                              pillStyle =
                                'bg-white/70 dark:bg-slate-800/50 text-slate-400 border border-slate-200/50 dark:border-slate-700/50 opacity-75';
                            }
                          }

                          return (
                            <button
                              key={idx}
                              type="button"
                              disabled={isAnswered}
                              onClick={() =>
                                handleSelectMiniQuizOption(msg.id, idx)
                              }
                              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs sm:text-[13px] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-400 ${pillStyle}`}
                            >
                              {isAnswered && isThisCorrect && (
                                <span className="font-extrabold">✓</span>
                              )}
                              <span>{optText}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                }

                return null;
              })}

              {/* AI Typing Indicator (Right-aligned white bubble) */}
              {isTyping && (
                <div className="flex justify-end">
                  <div className="px-5 py-3.5 rounded-[22px] rounded-br-md bg-white dark:bg-slate-800 shadow-[0_4px_16px_rgba(15,23,42,0.06)] border border-slate-100 dark:border-slate-700 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#7C3AED] animate-bounce" />
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#7C3AED] animate-bounce"
                      style={{ animationDelay: '0.15s' }}
                    />
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#7C3AED] animate-bounce"
                      style={{ animationDelay: '0.3s' }}
                    />
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Quick Helper Chips Strip */}
          <div className="bg-[#F5F6FA] dark:bg-slate-900 px-4 pb-2">
            <div className="max-w-[560px] mx-auto flex items-center gap-2 overflow-x-auto py-1">
              {quickChips.map((chip, idx) => (
                <button
                  key={idx}
                  type="button"
                  disabled={isTyping}
                  onClick={() =>
                    chip.intent
                      ? sendPrompt(chip.label, chip.intent)
                      : sendPrompt(chip.query || chip.label)
                  }
                  className="shrink-0 px-3.5 py-1.5 rounded-full text-xs font-medium bg-white dark:bg-slate-800 hover:border-purple-400 text-slate-600 dark:text-slate-200 border border-slate-200/80 dark:border-slate-700 shadow-sm transition-all"
                >
                  {chip.label}
                </button>
              ))}
            </div>
          </div>

          {/* Slide-Up Keyboard Input Bar (toggled by the Keyboard icon next to the Mic Orb) */}
          {showKeyboard && (
            <div className="bg-white dark:bg-slate-800 border-t border-slate-200/80 dark:border-slate-700 px-4 pt-3 pb-1">
              {voiceNotice && (
                <p className="max-w-[560px] mx-auto text-[11px] text-amber-600 dark:text-amber-400 mb-1.5">
                  {voiceNotice}
                </p>
              )}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendPrompt(inputValue);
                }}
                className="max-w-[560px] mx-auto flex items-center gap-2"
              >
                <input
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder={t.ustozAi.placeholder}
                  className="flex-1 px-4 py-2.5 rounded-full bg-slate-100 dark:bg-slate-900 text-xs sm:text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#7C3AED]"
                />
                <button
                  type="submit"
                  disabled={!inputValue.trim() || isTyping}
                  className="px-5 py-2.5 rounded-full bg-[#0B77E3] hover:bg-[#0964C0] disabled:opacity-45 text-white text-xs sm:text-sm font-semibold shadow-sm transition-colors"
                >
                  {t.ustozAi.send}
                </button>
              </form>
            </div>
          )}

          {/* =================================================================
              BOTTOM VOICE & KEYBOARD DOCK (3D Purple Mic Orb + Keyboard Icon)
             ================================================================= */}
          <footer className="bg-white dark:bg-slate-800 border-t border-slate-200/70 dark:border-slate-700/80 py-3.5 px-4 shrink-0">
            <div className="max-w-[560px] mx-auto relative flex flex-col items-center justify-center">
              {/* Centered 3D Purple-Violet Microphone / Live Voice Equalizer Orb */}
              <button
                type="button"
                onClick={handleMicToggle}
                aria-label={t.ustozAi.tapToTalk}
                className={`relative w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-gradient-to-b from-[#A855F7] via-[#7C3AED] to-[#5B21B6] text-white flex items-center justify-center shadow-[0_8px_22px_rgba(124,58,237,0.45)] ring-4 transition-all duration-200 focus:outline-none ${
                  isListening
                    ? 'ring-cyan-400 scale-110 animate-pulse'
                    : isSpeaking
                    ? 'ring-emerald-400 scale-105'
                    : 'ring-purple-200/80 dark:ring-purple-500/30 hover:scale-105'
                }`}
              >
                {/* Inner glossy highlight */}
                <span className="absolute inset-x-2 top-1 h-4 rounded-full bg-white/25 blur-[1px] pointer-events-none" />

                {isSpeaking ? (
                  /* Animated 5-bar Live Speaking Equalizer */
                  <span className="relative z-10 flex items-center justify-center gap-1 h-6">
                    {[0, 0.14, 0.28, 0.12, 0.24].map((delay, i) => (
                      <span
                        key={i}
                        className="w-1 h-full rounded-full bg-white animate-voice-bar"
                        style={{ animationDelay: `${delay}s` }}
                      />
                    ))}
                  </span>
                ) : (
                  <svg className="w-6 h-6 sm:w-7 sm:h-7 relative z-10" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 14a3 3 0 003-3V5a3 3 0 00-6 0v6a3 3 0 003 3zm5-3a5 5 0 01-10 0H5a7 7 0 006 6.92V21h2v-3.08A7 7 0 0019 11h-2z" />
                  </svg>
                )}
              </button>

              <span className="text-[11px] font-medium text-slate-400 mt-1.5 select-none">
                {isListening
                  ? t.ustozAi.listening
                  : isSpeaking
                  ? language === 'ru'
                    ? `${t.ustozAi.name} говорит... (нажмите для стопа)`
                    : language === 'en'
                    ? `${t.ustozAi.name} is speaking... (tap to stop)`
                    : `${t.ustozAi.name} gapirmoqda... (to‘xtatish uchun bosing)`
                  : t.ustozAi.tapToTalk}
              </span>

              {/* Gray Keyboard Icon Button positioned to the right of the Mic Orb (exact screenshot placement) */}
              <button
                type="button"
                onClick={() => setShowKeyboard((prev) => !prev)}
                title={t.ustozAi.keyboardTitle}
                aria-label={t.ustozAi.keyboardTitle}
                className={`absolute right-8 sm:right-20 top-1/2 -translate-y-1/2 p-2 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-purple-400 ${
                  showKeyboard
                    ? 'text-[#7C3AED] bg-purple-50 dark:bg-purple-900/30'
                    : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
                }`}
              >
                <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 5H4a2 2 0 00-2 2v10a2 2 0 002 2h16a2 2 0 002-2V7a2 2 0 00-2-2zm-9 3h2v2h-2V8zm0 3h2v2h-2v-2zM8 8h2v2H8V8zm0 3h2v2H8v-2zm-1 2H5v-2h2v2zm0-3H5V8h2v2zm9 7H8v-2h8v2zm0-4h-2v-2h2v2zm0-3h-2V8h2v2zm3 3h-2v-2h2v2zm0-3h-2V8h2v2z" />
                </svg>
              </button>
            </div>
          </footer>
        </div>
      )}
    </>
  );
}
