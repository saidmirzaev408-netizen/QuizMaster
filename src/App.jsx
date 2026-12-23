import { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import Home from './components/Home';
import Categories from './components/Categories';
import UsernameScreen from './components/UsernameScreen';
import Quiz from './components/Quiz';
import Result from './components/Result';
import Leaderboard from './components/Leaderboard';
import HelpModal from './components/HelpModal';
import UstozAI from './components/UstozAI';
import AuthPage from './components/AuthPage';
import LearnIT from './components/LearnIT';
import {
  quizData,
  POINTS_PER_CORRECT,
  STORAGE_KEYS,
  INITIAL_SAMPLE_RESULTS
} from './data/quizData';
import { translations } from './data/translations';
import { readStorage, writeStorage, prepareShuffledQuiz, getCategoryInfo } from './utils/helpers';
import { supabase } from './lib/supabaseClient';

/**
 * Main App Component
 * Connects the EduNova AI-inspired Left Sidebar + TopBar SaaS Layout,
 * Bento Dashboard, 6 Quiz Categories, Voice & Mini-Quiz Ustoz AI, and UZ/RU/EN localization.
 */
export default function App() {
  // Active UI language ('uz' | 'ru' | 'en') saved in LocalStorage
  const [language, setLanguage] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.LANGUAGE);
      return ['uz', 'ru', 'en'].includes(saved) ? saved : 'uz';
    } catch (e) {
      return 'uz';
    }
  });

  // Theme state ('dark' Obsidian-Gold by default unless user chose 'light')
  const [darkMode, setDarkMode] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.THEME);
      return saved ? saved === 'dark' : true;
    } catch (e) {
      return true;
    }
  });

  // Authenticated user session ({ id, fullName, email } or null)
  const [authUser, setAuthUser] = useState(() =>
    readStorage(STORAGE_KEYS.AUTH_USER, null)
  );

  // Saved player username
  const [username, setUsername] = useState(() => {
    try {
      const savedAuth = readStorage(STORAGE_KEYS.AUTH_USER, null);
      if (savedAuth?.fullName) return savedAuth.fullName;
      return localStorage.getItem(STORAGE_KEYS.USERNAME) || '';
    } catch (e) {
      return '';
    }
  });

  // Leaderboard history array (seeds vibrant sample data unless explicitly cleared by user)
  const [leaderboard, setLeaderboard] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.LEADERBOARD);
      const wasCleared = localStorage.getItem('quizmaster_cleared') === '1';
      if (raw === null) {
        writeStorage(STORAGE_KEYS.LEADERBOARD, INITIAL_SAMPLE_RESULTS);
        return INITIAL_SAMPLE_RESULTS;
      }
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length === 0 && !wasCleared) {
        writeStorage(STORAGE_KEYS.LEADERBOARD, INITIAL_SAMPLE_RESULTS);
        return INITIAL_SAMPLE_RESULTS;
      }
      return Array.isArray(parsed) ? parsed : INITIAL_SAMPLE_RESULTS;
    } catch (e) {
      return INITIAL_SAMPLE_RESULTS;
    }
  });

  // Last completed quiz result
  const [lastResult, setLastResult] = useState(() =>
    readStorage(STORAGE_KEYS.LAST_RESULT, null)
  );

  // State-based router ('home' | 'categories' | 'username' | 'quiz' | 'result' | 'leaderboard')
  const [currentPage, setCurrentPage] = useState(() => {
    try {
      const savedPage = localStorage.getItem(STORAGE_KEYS.ACTIVE_PAGE);
      if (['home', 'learn', 'categories', 'leaderboard', 'result'].includes(savedPage)) {
        return savedPage;
      }
      return 'home';
    } catch (e) {
      return 'home';
    }
  });

  // Mobile sidebar drawer state
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Help rules modal state
  const [helpOpen, setHelpOpen] = useState(false);

  // Ustoz AI ("Ai Teacher") state & context triggers
  const [ustozOpen, setUstozOpen] = useState(false);
  const [currentActiveQuestion, setCurrentActiveQuestion] = useState(null);
  const [ustozTrigger, setUstozTrigger] = useState(null);

  // Active quiz session state
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedLearnCourse, setSelectedLearnCourse] = useState(null);
  const [activeQuestions, setActiveQuestions] = useState([]);

  // Current translation dictionary
  const t = translations[language] || translations.uz;

  // Sync <html lang="..."> and persist language choice
  useEffect(() => {
    document.documentElement.lang = language;
    try {
      localStorage.setItem(STORAGE_KEYS.LANGUAGE, language);
    } catch (e) {}
  }, [language]);

  // Sync dark mode class on <html> and save to LocalStorage
  useEffect(() => {
    const rootEl = document.documentElement;
    if (darkMode) {
      rootEl.classList.add('dark');
    } else {
      rootEl.classList.remove('dark');
    }
    try {
      localStorage.setItem(STORAGE_KEYS.THEME, darkMode ? 'dark' : 'light');
    } catch (e) {}
  }, [darkMode]);

  // Persist current top-level page
  useEffect(() => {
    try {
      if (['home', 'learn', 'categories', 'result', 'leaderboard'].includes(currentPage)) {
        localStorage.setItem(STORAGE_KEYS.ACTIVE_PAGE, currentPage);
      }
    } catch (e) {}
  }, [currentPage]);

  // Sync Supabase Auth session & load live leaderboard from Supabase 'quiz_results' table
  useEffect(() => {
    let isMounted = true;

    async function syncFromSupabase() {
      try {
        // 1. Restore active Supabase Auth session if present
        const { data: sessionData } = await supabase.auth.getSession();
        const sbUser = sessionData?.session?.user;
        if (isMounted && sbUser) {
          const resolvedName =
            sbUser.user_metadata?.full_name || sbUser.email?.split('@')[0] || 'Student';
          const mappedUser = {
            id: sbUser.id,
            fullName: resolvedName,
            email: sbUser.email || ''
          };
          setAuthUser(mappedUser);
          setUsername(resolvedName);
          writeStorage(STORAGE_KEYS.AUTH_USER, mappedUser);
        }

        // 2. Fetch leaderboard rows from Supabase quiz_results table
        const { data: rows, error } = await supabase
          .from('quiz_results')
          .select('*')
          .order('score', { ascending: false })
          .order('time_taken', { ascending: true })
          .limit(100);

        if (isMounted && !error && Array.isArray(rows) && rows.length > 0) {
          const mappedRows = rows.map((row) => ({
            id: row.id,
            name: row.player_name,
            category: row.category,
            categoryTitle: row.category_title,
            score: row.score,
            timeTaken: row.time_taken,
            date: row.created_at
          }));
          setLeaderboard(mappedRows);
          writeStorage(STORAGE_KEYS.LEADERBOARD, mappedRows);
        }
      } catch (e) {
        // Offline or schema not created yet -> continue seamlessly with LocalStorage
      }
    }

    syncFromSupabase();

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        const resolvedName =
          session.user.user_metadata?.full_name ||
          session.user.email?.split('@')[0] ||
          'Student';
        const mappedUser = {
          id: session.user.id,
          fullName: resolvedName,
          email: session.user.email || ''
        };
        setAuthUser(mappedUser);
        setUsername(resolvedName);
        writeStorage(STORAGE_KEYS.AUTH_USER, mappedUser);
      }
    });

    return () => {
      isMounted = false;
      authListener?.subscription?.unsubscribe();
    };
  }, []);

  // Compute platform stats dynamically
  const totalQuizzes = Object.keys(quizData).length;
  const totalQuestions = Object.values(quizData).reduce(
    (sum, list) => sum + list.length,
    0
  );
  const uniquePlayersSet = new Set(
    leaderboard.map((entry) => entry.name.trim().toLowerCase())
  );
  if (username.trim()) {
    uniquePlayersSet.add(username.trim().toLowerCase());
  }
  const bestScore =
    leaderboard.length > 0
      ? Math.max(...leaderboard.map((entry) => entry.score))
      : null;

  const stats = {
    totalQuizzes,
    totalQuestions,
    totalPlayers: uniquePlayersSet.size,
    bestScore
  };

  function handleSelectCategory(categoryKey) {
    setSelectedCategory(categoryKey);
    setCurrentPage('username');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleConfirmUsernameAndStart(playerName) {
    setUsername(playerName);
    try {
      localStorage.setItem(STORAGE_KEYS.USERNAME, playerName);
    } catch (e) {}

    const shuffled = prepareShuffledQuiz(selectedCategory);
    setActiveQuestions(shuffled);
    setCurrentPage('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleQuizComplete(recordedAnswers, elapsedSeconds) {
    const correctCount = recordedAnswers.filter((a) => a.isCorrect).length;
    const totalQ = recordedAnswers.length;
    const score = correctCount * POINTS_PER_CORRECT;
    const maxScore = totalQ * POINTS_PER_CORRECT;
    const percentage = Math.round((correctCount / totalQ) * 100);
    const categoryTitle = getCategoryInfo(selectedCategory, language).title;

    const leaderboardEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: username,
      category: selectedCategory,
      categoryTitle,
      score,
      timeTaken: elapsedSeconds,
      date: new Date().toISOString()
    };

    const fullResult = {
      ...leaderboardEntry,
      maxScore,
      percentage,
      correctCount,
      totalQuestions: totalQ,
      answers: recordedAnswers
    };

    const updatedLeaderboard = [...leaderboard, leaderboardEntry];
    setLeaderboard(updatedLeaderboard);
    writeStorage(STORAGE_KEYS.LEADERBOARD, updatedLeaderboard);

    // Save quiz result to Supabase cloud table 'quiz_results' (non-blocking)
    const uuidRegex =
      /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
    supabase
      .from('quiz_results')
      .insert([
        {
          id: leaderboardEntry.id,
          user_id: uuidRegex.test(authUser?.id || '') ? authUser.id : null,
          player_name: leaderboardEntry.name,
          player_email: authUser?.email || null,
          category: leaderboardEntry.category,
          category_title: leaderboardEntry.categoryTitle,
          score: leaderboardEntry.score,
          time_taken: leaderboardEntry.timeTaken,
          created_at: leaderboardEntry.date
        }
      ])
      .then(() => {})
      .catch(() => {});

    setLastResult(fullResult);
    writeStorage(STORAGE_KEYS.LAST_RESULT, fullResult);

    setCurrentPage('result');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleRetryQuiz() {
    const catToRetry = selectedCategory || lastResult?.category || 'html';
    setSelectedCategory(catToRetry);

    if (!username.trim()) {
      setCurrentPage('username');
      return;
    }

    const shuffled = prepareShuffledQuiz(catToRetry);
    setActiveQuestions(shuffled);
    setCurrentPage('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleClearLeaderboard() {
    setLeaderboard([]);
    writeStorage(STORAGE_KEYS.LEADERBOARD, []);
    try {
      localStorage.setItem('quizmaster_cleared', '1');
    } catch (e) {}
    supabase
      .from('quiz_results')
      .delete()
      .neq('id', '')
      .then(() => {})
      .catch(() => {});
  }

  function navigateTo(page) {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function handleAskUstozHint(questionObj) {
    if (questionObj) {
      setCurrentActiveQuestion(questionObj);
    }
    setUstozOpen(true);
    setUstozTrigger({
      id: Date.now(),
      intent: 'hint',
      label: t.ustozAi.chipHint
    });
  }

  function handleAnalyzeWithUstoz() {
    setUstozOpen(true);
    setUstozTrigger({
      id: Date.now(),
      intent: 'analyze_result',
      label: t.ustozAi.chipAnalyze
    });
  }

  // Open Ustoz AI and ask it to explain a specific IT lesson topic out loud
  function handleAskUstozTopic(topicKey, topicTitle) {
    setUstozOpen(true);
    setUstozTrigger({
      id: Date.now(),
      intent: null,
      label: `${topicTitle} (${topicKey})`
    });
  }

  // Handle Login / Register completion
  function handleAuthSuccess(userObj, persist = true) {
    setAuthUser(userObj);
    setUsername(userObj.fullName);
    if (persist) {
      writeStorage(STORAGE_KEYS.AUTH_USER, userObj);
    }
    try {
      localStorage.setItem(STORAGE_KEYS.USERNAME, userObj.fullName);
    } catch (e) {}
    setCurrentPage('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Handle Logout back to Login / Register screen
  function handleLogout() {
    setAuthUser(null);
    setUstozOpen(false);
    try {
      localStorage.removeItem(STORAGE_KEYS.AUTH_USER);
    } catch (e) {}
    supabase.auth.signOut().catch(() => {});
  }

  // Show Login / Register page when no user is signed in
  if (!authUser) {
    return (
      <AuthPage
        language={language}
        onChangeLanguage={setLanguage}
        t={t}
        onAuthSuccess={handleAuthSuccess}
      />
    );
  }

  return (
    <div className="min-h-screen flex bg-[#F6F8FC] dark:bg-[#07090F] text-slate-800 dark:text-slate-100 transition-colors duration-300">
      {/* Left Fixed EduNova-Style Navigation Sidebar */}
      <Sidebar
        currentPage={currentPage}
        selectedCategory={selectedCategory}
        language={language}
        t={t}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        onNavigate={navigateTo}
        onSelectCategory={handleSelectCategory}
        onOpenUstozAi={() => setUstozOpen(true)}
        onOpenHelp={() => setHelpOpen(true)}
        onLogout={handleLogout}
      />

      {/* Right Main Column: Sticky TopBar + Active Page Workspace */}
      <div className="flex-1 min-w-0 flex flex-col">
        <TopBar
          language={language}
          onChangeLanguage={setLanguage}
          darkMode={darkMode}
          onToggleTheme={() => setDarkMode((prev) => !prev)}
          t={t}
          username={username}
          userEmail={authUser?.email}
          leaderboard={leaderboard}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onSelectCategory={handleSelectCategory}
          onOpenUstozAi={() => setUstozOpen(true)}
          onNavigate={navigateTo}
          onLogout={handleLogout}
        />

        <main className="flex-1 max-w-[1400px] w-full mx-auto px-4 sm:px-7 py-5 sm:py-6">
          {currentPage === 'home' && (
            <Home
              stats={stats}
              leaderboard={leaderboard}
              language={language}
              t={t}
              username={username}
              onSelectCategory={handleSelectCategory}
              onLearnCategory={(catKey) => {
                setSelectedLearnCourse(catKey);
                navigateTo('learn');
              }}
              onBrowseCategories={() => navigateTo('categories')}
              onOpenLearnIT={() => {
                setSelectedLearnCourse(null);
                navigateTo('learn');
              }}
              onViewLeaderboard={() => navigateTo('leaderboard')}
              onViewReports={() => navigateTo('result')}
              onOpenUstozAi={() => setUstozOpen(true)}
            />
          )}

          {currentPage === 'learn' && (
            <LearnIT
              initialCourseId={selectedLearnCourse}
              language={language}
              t={t}
              onStartTopicQuiz={handleSelectCategory}
              onAskUstozTopic={handleAskUstozTopic}
            />
          )}

          {currentPage === 'categories' && (
            <Categories
              stats={stats}
              leaderboard={leaderboard}
              language={language}
              t={t}
              onSelectCategory={handleSelectCategory}
              onViewLeaderboard={() => navigateTo('leaderboard')}
            />
          )}

          {currentPage === 'username' && (
            <UsernameScreen
              categoryKey={selectedCategory}
              savedUsername={username}
              language={language}
              t={t}
              onConfirmStart={handleConfirmUsernameAndStart}
              onCancel={() => navigateTo('categories')}
            />
          )}

          {currentPage === 'quiz' && activeQuestions.length > 0 && (
            <Quiz
              categoryKey={selectedCategory}
              questions={activeQuestions}
              username={username}
              language={language}
              t={t}
              isPaused={ustozOpen}
              onQuestionChange={setCurrentActiveQuestion}
              onAskUstozHint={handleAskUstozHint}
              onComplete={handleQuizComplete}
              onQuit={() => navigateTo('categories')}
            />
          )}

          {currentPage === 'result' && (
            <Result
              resultData={lastResult}
              language={language}
              t={t}
              onRetry={handleRetryQuiz}
              onChooseCategory={() => navigateTo('categories')}
              onViewLeaderboard={() => navigateTo('leaderboard')}
              onAnalyzeWithUstoz={handleAnalyzeWithUstoz}
            />
          )}

          {currentPage === 'leaderboard' && (
            <Leaderboard
              leaderboard={leaderboard}
              language={language}
              t={t}
              onClearLeaderboard={handleClearLeaderboard}
              onStartQuiz={() => navigateTo('categories')}
            />
          )}
        </main>

        <footer className="border-t border-slate-200/75 dark:border-slate-800 py-3.5 text-center text-[11px] text-slate-400 dark:text-slate-500">
          {t.footer}
        </footer>
      </div>

      <HelpModal
        isOpen={helpOpen}
        onClose={() => setHelpOpen(false)}
        t={t}
      />

      <UstozAI
        isOpen={ustozOpen}
        onToggleOpen={() => setUstozOpen((prev) => !prev)}
        language={language}
        onChangeLanguage={setLanguage}
        t={t}
        currentPage={currentPage}
        currentQuestion={currentActiveQuestion}
        lastResult={lastResult}
        leaderboard={leaderboard}
        username={username}
        externalTrigger={ustozTrigger}
        onConsumeTrigger={() => setUstozTrigger(null)}
      />
    </div>
  );
}
