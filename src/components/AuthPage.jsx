import { useState } from 'react';
import { LANGUAGES } from '../data/translations';
import { STORAGE_KEYS } from '../data/quizData';
import { readStorage, writeStorage, getInitials, getAvatarColor } from '../utils/helpers';
import { QuizMasterIcon } from './BrandLogo';
import { supabase } from '../lib/supabaseClient';

// Pre-populated realistic accounts for Google, Facebook, and Apple pickers
const PROVIDER_DEFAULT_ACCOUNTS = {
  Google: [
    { fullName: 'Sardor Karimov', email: 'sardor.karimov@gmail.com', provider: 'Google' },
    { fullName: 'Madina Alieva', email: 'madina.alieva@gmail.com', provider: 'Google' },
    { fullName: 'Jasur Toshmatov', email: 'jasur.dev@gmail.com', provider: 'Google' }
  ],
  Facebook: [
    { fullName: 'Sardorbek Karimov', email: 'sardor.k@facebook.com', provider: 'Facebook' },
    { fullName: 'Dilnoza Rahmonova', email: 'dilnoza.r@facebook.com', provider: 'Facebook' },
    { fullName: 'Azizbek Umarov', email: 'azizbek.u@facebook.com', provider: 'Facebook' }
  ],
  Apple: [
    { fullName: 'Sardor Karimov', email: 'sardor@icloud.com', provider: 'Apple' },
    { fullName: 'Kamola Rustamova', email: 'kamola@icloud.com', provider: 'Apple' },
    { fullName: 'Bekzod Tursunov', email: 'bekzod@icloud.com', provider: 'Apple' }
  ]
};

// Reusable provider icon renderer
function ProviderIcon({ provider, size = 'w-5 h-5' }) {
  if (provider === 'Google') {
    return (
      <svg className={size} viewBox="0 0 24 24">
        <path
          fill="#EA4335"
          d="M12 10.2v3.9h5.4c-.2 1.2-.9 2.3-2 3l3.2 2.5c1.9-1.7 3-4.3 3-7.4 0-.7-.1-1.4-.2-2H12z"
        />
        <path
          fill="#34A853"
          d="M12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2.1 1-3.4 1-2.6 0-4.8-1.8-5.6-4.2l-3.3 2.6C4.8 19.8 8.1 22 12 22z"
        />
        <path
          fill="#FBBC05"
          d="M6.4 13.9c-.2-.6-.3-1.2-.3-1.9s.1-1.3.3-1.9L3.1 7.5C2.4 8.9 2 10.4 2 12s.4 3.1 1.1 4.5l3.3-2.6z"
        />
        <path
          fill="#4285F4"
          d="M12 5.9c1.5 0 2.8.5 3.8 1.5l2.9-2.9C17 2.9 14.7 2 12 2 8.1 2 4.8 4.2 3.1 7.5l3.3 2.6C7.2 7.7 9.4 5.9 12 5.9z"
        />
      </svg>
    );
  }
  if (provider === 'Facebook') {
    return (
      <span className="w-6 h-6 rounded-full bg-[#1877F2] text-white flex items-center justify-center shrink-0">
        <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M15.12 5.32H17V2.14A26.11 26.11 0 0014.26 2c-2.72 0-4.58 1.66-4.58 4.7v2.62H6.61v3.56h3.07V22h3.68v-9.12h3.06l.46-3.56h-3.52V7.05c0-1.05.29-1.73 1.76-1.73z" />
        </svg>
      </span>
    );
  }
  return (
    <svg className={`${size} text-white`} fill="currentColor" viewBox="0 0 24 24">
      <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.53 4.08zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
    </svg>
  );
}

/**
 * AuthPage Component (Login & Register + Social Account Picker Modal)
 * Clicking Google, Facebook, or Apple opens a realistic "Choose an account" popup!
 */
export default function AuthPage({
  language,
  onChangeLanguage,
  t,
  onAuthSuccess
}) {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [rememberMe, setRememberMe] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [infoMsg, setInfoMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Social Account Picker Modal state ('Google' | 'Facebook' | 'Apple' | null)
  const [activeProvider, setActiveProvider] = useState(null);
  const [addingCustomAccount, setAddingCustomAccount] = useState(false);
  const [customName, setCustomName] = useState('');
  const [customEmail, setCustomEmail] = useState('');
  const [customError, setCustomError] = useState('');

  const au = t.auth;

  function switchMode(nextMode) {
    setMode(nextMode);
    setErrorMsg('');
    setInfoMsg('');
  }

  // Open the Account Picker modal for Google, Facebook, or Apple
  function openAccountPicker(providerName) {
    setActiveProvider(providerName);
    setAddingCustomAccount(false);
    setCustomName('');
    setCustomEmail('');
    setCustomError('');
  }

  // Build combined list of saved LocalStorage accounts + provider default accounts
  function getAccountsForProvider(providerName) {
    const savedUsers = readStorage(STORAGE_KEYS.USERS, []);
    const defaults = PROVIDER_DEFAULT_ACCOUNTS[providerName] || [];

    const combined = [];
    const seenEmails = new Set();

    // First include any previously registered / saved accounts matching this provider (or all saved users for convenience)
    for (const u of savedUsers) {
      if (!u.email) continue;
      const key = u.email.toLowerCase();
      const matchesProvider =
        u.provider === providerName ||
        (providerName === 'Google' && key.includes('gmail')) ||
        (providerName === 'Facebook' && key.includes('facebook')) ||
        (providerName === 'Apple' && key.includes('icloud')) ||
        !u.provider;

      if (matchesProvider && !seenEmails.has(key)) {
        seenEmails.add(key);
        combined.push({ ...u, isSaved: true });
      }
    }

    // Then include default sample accounts for this provider
    for (const d of defaults) {
      const key = d.email.toLowerCase();
      if (!seenEmails.has(key)) {
        seenEmails.add(key);
        combined.push({ ...d, isSaved: false });
      }
    }

    return combined;
  }

  // Sign in with an account chosen from the Account Picker modal
  function handlePickAccount(account) {
    const users = readStorage(STORAGE_KEYS.USERS, []);
    const normalizedEmail = account.email.toLowerCase();
    let existing = users.find((u) => u.email.toLowerCase() === normalizedEmail);

    if (!existing) {
      existing = {
        id: `usr-${Date.now()}`,
        fullName: account.fullName,
        email: normalizedEmail,
        password: 'social-login',
        provider: activeProvider,
        createdAt: new Date().toISOString()
      };
      writeStorage(STORAGE_KEYS.USERS, [...users, existing]);
    }

    setActiveProvider(null);
    onAuthSuccess(
      {
        id: existing.id,
        fullName: existing.fullName,
        email: existing.email
      },
      true
    );
  }

  // Add a custom account inside the Account Picker modal ("Use another account")
  function handleAddCustomAccount(e) {
    e.preventDefault();
    const cleanedName = customName.trim();
    const cleanedEmail = customEmail.trim().toLowerCase();

    if (!cleanedName) {
      setCustomError(au.errName);
      return;
    }
    if (!cleanedEmail || !cleanedEmail.includes('@')) {
      setCustomError(au.errEmail);
      return;
    }

    handlePickAccount({
      fullName: cleanedName,
      email: cleanedEmail,
      provider: activeProvider
    });
  }

  // Handle Login or Register form submission (Supabase Auth + seamless LocalStorage sync)
  async function handleSubmit(e) {
    e.preventDefault();
    setErrorMsg('');
    setInfoMsg('');

    const cleanedName = fullName.trim();
    const cleanedEmail = email.trim().toLowerCase();

    if (mode === 'register') {
      if (!cleanedName) {
        setErrorMsg(au.errName);
        return;
      }
      if (!cleanedEmail || !cleanedEmail.includes('@') || !cleanedEmail.includes('.')) {
        setErrorMsg(au.errEmail);
        return;
      }
      if (password.length < 4) {
        setErrorMsg(au.errPassword);
        return;
      }
      if (!agreeTerms) {
        setErrorMsg(au.errTerms);
        return;
      }

      setIsSubmitting(true);
      try {
        let userId = `usr-${Date.now()}`;

        // Attempt real Supabase Auth registration
        if (password.length >= 6) {
          const { data, error } = await supabase.auth.signUp({
            email: cleanedEmail,
            password,
            options: {
              data: { full_name: cleanedName }
            }
          });

          if (error && error.message?.toLowerCase().includes('already registered')) {
            setErrorMsg(au.errEmailExists);
            return;
          }
          if (data?.user?.id) {
            userId = data.user.id;
          }
        }

        const users = readStorage(STORAGE_KEYS.USERS, []);
        const filteredUsers = users.filter(
          (u) => u.email.toLowerCase() !== cleanedEmail
        );
        const newUser = {
          id: userId,
          fullName: cleanedName,
          email: cleanedEmail,
          password,
          createdAt: new Date().toISOString()
        };

        writeStorage(STORAGE_KEYS.USERS, [...filteredUsers, newUser]);
        onAuthSuccess(
          {
            id: newUser.id,
            fullName: newUser.fullName,
            email: newUser.email
          },
          true
        );
      } finally {
        setIsSubmitting(false);
      }
      return;
    }

    // Login mode
    if (!cleanedEmail || !cleanedEmail.includes('@')) {
      setErrorMsg(au.errEmail);
      return;
    }
    if (!password) {
      setErrorMsg(au.errPassword);
      return;
    }

    setIsSubmitting(true);
    try {
      // 1. Try Supabase Auth first
      const { data, error } = await supabase.auth.signInWithPassword({
        email: cleanedEmail,
        password
      });

      if (!error && data?.user) {
        const resolvedName =
          data.user.user_metadata?.full_name || cleanedEmail.split('@')[0];
        onAuthSuccess(
          {
            id: data.user.id,
            fullName: resolvedName,
            email: data.user.email || cleanedEmail
          },
          rememberMe
        );
        return;
      }

      // 2. Fallback to LocalStorage accounts
      const users = readStorage(STORAGE_KEYS.USERS, []);
      const matched = users.find(
        (u) => u.email.toLowerCase() === cleanedEmail && u.password === password
      );

      if (!matched) {
        setErrorMsg(au.errInvalidLogin);
        return;
      }

      onAuthSuccess(
        {
          id: matched.id,
          fullName: matched.fullName,
          email: matched.email
        },
        rememberMe
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  const pickerAccounts = activeProvider ? getAccountsForProvider(activeProvider) : [];

  return (
    <div
      className="min-h-screen w-full flex flex-col items-center justify-center px-4 py-8 relative overflow-hidden select-none"
      style={{
        background:
          'radial-gradient(circle at 18% 20%, #4A1D46 0%, transparent 45%), radial-gradient(circle at 82% 80%, #3E1A47 0%, transparent 48%), linear-gradient(135deg, #211024 0%, #130A18 50%, #241129 100%)'
      }}
    >
      {/* Top Language Pill Bar (UZ | RU | EN) */}
      <div className="mb-5 z-20 inline-flex items-center gap-1 p-1 rounded-full bg-white/[0.08] border border-white/15 backdrop-blur-md">
        {LANGUAGES.map((item) => {
          const active = language === item.code;
          return (
            <button
              key={item.code}
              type="button"
              onClick={() => onChangeLanguage(item.code)}
              className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${active
                  ? 'bg-gradient-to-r from-[#FF7E5F] to-[#8B5CF6] text-white shadow'
                  : 'text-white/70 hover:text-white'
                }`}
            >
              {item.short}
            </button>
          );
        })}
      </div>

      {/* Main Auth Card Frame matching uploaded phone card design */}
      <div className="w-full max-w-[410px] rounded-[36px] overflow-hidden border border-white/15 shadow-[0_28px_80px_rgba(0,0,0,0.72)] bg-[#150B18] relative z-10 animate-fade-in">
        {/* UPPER PLUM-VIOLET RADIAL GLOW HEADER */}
        <div
          className="px-7 pt-8 pb-9 text-center relative"
          style={{
            background:
              'radial-gradient(circle at 50% -5%, #651E59 0%, #2A1029 58%, #150B18 100%)'
          }}
        >
          <div className="flex justify-center mb-2.5">
            <QuizMasterIcon className="w-11 h-11 drop-shadow-md" />
          </div>

          <h1 className="text-[25px] sm:text-[27px] font-semibold tracking-tight text-white">
            {au.brandTitle}
          </h1>

          <p className="text-xs sm:text-[13px] text-white/60 leading-relaxed max-w-[265px] mx-auto mt-1.5">
            {mode === 'register' ? au.registerSubtitle : au.loginSubtitle}
          </p>

          {/* 3 Circular Glass Social Login Buttons (Google, Facebook, Apple) -> Opens Account Picker */}
          <div className="flex items-center justify-center gap-4 mt-5">
            {['Google', 'Facebook', 'Apple'].map((provider) => (
              <button
                key={provider}
                type="button"
                onClick={() => openAccountPicker(provider)}
                title={provider}
                aria-label={`Sign in with ${provider}`}
                className="w-12 h-12 rounded-full bg-white/[0.07] hover:bg-white/[0.16] border border-white/15 flex items-center justify-center transition-all hover:scale-105 focus:outline-none focus:ring-2 focus:ring-pink-400"
              >
                <ProviderIcon provider={provider} />
              </button>
            ))}
          </div>

          {/* Horizontal Divider */}
          <div className="flex items-center gap-3 mt-6">
            <span className="h-px flex-1 bg-white/15" />
            <span className="text-[11.5px] font-medium text-white/85">
              {au.orSignInWith}
            </span>
            <span className="h-px flex-1 bg-white/15" />
          </div>
        </div>

        {/* LOWER ELEVATED ROUNDED-T-[32px] FORM SHEET */}
        <div
          className="rounded-t-[32px] border-t border-white/10 px-6 sm:px-7 pt-6 pb-8 -mt-3 relative z-10"
          style={{
            background:
              'linear-gradient(180deg, #2D2630 0%, #251E28 55%, #37223B 100%)'
          }}
        >
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            {mode === 'register' && (
              <div>
                <label
                  htmlFor="auth-fullname"
                  className="block text-[13px] font-medium text-white/90 mb-2"
                >
                  {au.fullNameLabel}
                </label>
                <input
                  id="auth-fullname"
                  type="text"
                  maxLength={36}
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={au.fullNamePlaceholder}
                  className="w-full px-5 py-3.5 rounded-full bg-[#221C25]/85 border border-white/15 focus:border-[#E866A0] text-sm text-white placeholder-white/40 focus:outline-none transition"
                />
              </div>
            )}

            <div>
              <label
                htmlFor="auth-email"
                className="block text-[13px] font-medium text-white/90 mb-2"
              >
                {au.emailLabel}
              </label>
              <input
                id="auth-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={au.emailPlaceholder}
                className="w-full px-5 py-3.5 rounded-full bg-[#221C25]/85 border border-white/15 focus:border-[#E866A0] text-sm text-white placeholder-white/40 focus:outline-none transition"
              />
            </div>

            <div>
              <label
                htmlFor="auth-password"
                className="block text-[13px] font-medium text-white/90 mb-2"
              >
                {au.passwordLabel}
              </label>
              <div className="relative">
                <input
                  id="auth-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={au.passwordPlaceholder}
                  className="w-full pl-5 pr-12 py-3.5 rounded-full bg-[#221C25]/85 border border-white/15 focus:border-[#E866A0] text-sm text-white placeholder-white/40 focus:outline-none transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((p) => !p)}
                  aria-label="Toggle password visibility"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white/45 hover:text-white/85 transition-colors p-1"
                >
                  {showPassword ? (
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            {mode === 'register' ? (
              <div className="flex items-center justify-between pt-1">
                <span className="text-xs text-white/85">{au.agreeTerms}</span>
                <button
                  type="button"
                  role="switch"
                  aria-checked={agreeTerms}
                  onClick={() => setAgreeTerms((p) => !p)}
                  className={`w-11 h-6 rounded-full p-0.5 transition-all flex items-center ${agreeTerms
                      ? 'bg-gradient-to-r from-[#FF7E5F] to-[#8B5CF6] justify-end'
                      : 'bg-white/20 justify-start'
                    }`}
                >
                  <span className="w-5 h-5 rounded-full bg-white shadow-sm block" />
                </button>
              </div>
            ) : (
              <div className="flex items-center justify-between pt-1 text-xs">
                <label className="inline-flex items-center gap-2 cursor-pointer text-white/85">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded border-white/40 bg-transparent accent-[#D650A0]"
                  />
                  <span>{au.rememberMe}</span>
                </label>

                <button
                  type="button"
                  onClick={() => {
                    setErrorMsg('');
                    setInfoMsg(au.forgotInfo);
                  }}
                  className="underline text-white/80 hover:text-white transition-colors"
                >
                  {au.forgotPassword}
                </button>
              </div>
            )}

            {errorMsg && (
              <p
                role="alert"
                className="text-xs font-medium text-[#FF8A80] bg-red-950/50 border border-red-500/30 rounded-2xl px-4 py-2.5"
              >
                {errorMsg}
              </p>
            )}
            {infoMsg && (
              <p className="text-xs font-medium text-purple-200 bg-purple-950/50 border border-purple-400/30 rounded-2xl px-4 py-2.5">
                {infoMsg}
              </p>
            )}

            <div className="pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-full font-semibold text-sm text-white shadow-[0_10px_25px_rgba(214,80,160,0.35)] hover:opacity-95 disabled:opacity-60 active:scale-[0.99] transition-all focus:outline-none focus:ring-2 focus:ring-pink-400"
                style={{
                  background:
                    'linear-gradient(90deg, #FF7E5F 0%, #D650A0 50%, #7B52EE 100%)'
                }}
              >
                {isSubmitting ? '...' : mode === 'register' ? au.registerBtn : au.loginBtn}
              </button>
            </div>

            <p className="text-center text-xs text-white/85 pt-2">
              {mode === 'register' ? (
                <>
                  {au.haveAccount}{' '}
                  <button
                    type="button"
                    onClick={() => switchMode('login')}
                    className="font-semibold text-[#D95B96] hover:text-[#FF7E5F] transition-colors ml-1"
                  >
                    {au.logInLink}
                  </button>
                </>
              ) : (
                <>
                  {au.noAccount}{' '}
                  <button
                    type="button"
                    onClick={() => switchMode('register')}
                    className="font-semibold text-[#D95B96] hover:text-[#FF7E5F] transition-colors ml-1"
                  >
                    {au.registerLink}
                  </button>
                </>
              )}
            </p>
          </form>
        </div>
      </div>

      {/* =====================================================================
          SOCIAL ACCOUNT PICKER MODAL (Google / Facebook / Apple)
         ===================================================================== */}
      {activeProvider && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-4 animate-fade-in"
          onClick={() => setActiveProvider(null)}
        >
          <div
            className="w-full max-w-[390px] rounded-[28px] overflow-hidden border border-white/15 bg-[#231B26] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header with Provider Icon */}
            <div className="px-6 pt-6 pb-4 border-b border-white/10 flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
                  <ProviderIcon provider={activeProvider} size="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-white leading-tight">
                    {au.chooseAccountTitle(activeProvider)}
                  </h2>
                  <p className="text-[11.5px] text-white/60 mt-0.5">
                    {au.chooseAccountSub}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActiveProvider(null)}
                aria-label="Close"
                className="text-white/50 hover:text-white p-1 rounded-lg transition-colors"
              >
                ✕
              </button>
            </div>

            {/* Account List or Inline "Use another account" Form */}
            {!addingCustomAccount ? (
              <div className="p-3 space-y-1.5 max-h-[340px] overflow-y-auto">
                {pickerAccounts.map((acc) => (
                  <button
                    key={acc.email}
                    type="button"
                    onClick={() => handlePickAccount(acc)}
                    className="w-full text-left px-3.5 py-3 rounded-2xl hover:bg-white/[0.08] border border-transparent hover:border-white/10 flex items-center justify-between gap-3 transition-all group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-10 h-10 rounded-full ${getAvatarColor(
                          acc.fullName
                        )} text-white text-xs font-extrabold flex items-center justify-center shrink-0 shadow-sm`}
                      >
                        {getInitials(acc.fullName)}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="text-sm font-semibold text-white truncate">
                            {acc.fullName}
                          </p>
                          {acc.isSaved && (
                            <span className="px-1.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[9.5px] font-bold shrink-0">
                              {au.signedInBadge}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-white/55 truncate">
                          {acc.email}
                        </p>
                      </div>
                    </div>

                    <span className="text-white/40 group-hover:text-white group-hover:translate-x-0.5 transition-all text-base">
                      ›
                    </span>
                  </button>
                ))}

                {/* "Use another account" Row */}
                <button
                  type="button"
                  onClick={() => {
                    setAddingCustomAccount(true);
                    setCustomError('');
                  }}
                  className="w-full text-left px-3.5 py-3 rounded-2xl hover:bg-white/[0.08] border border-dashed border-white/15 flex items-center gap-3 transition-colors mt-2"
                >
                  <span className="w-10 h-10 rounded-full bg-white/10 text-white/80 flex items-center justify-center shrink-0 text-lg font-bold">
                    +
                  </span>
                  <span className="text-sm font-semibold text-white/90">
                    {au.useAnotherAccount}
                  </span>
                </button>
              </div>
            ) : (
              <form onSubmit={handleAddCustomAccount} className="p-5 space-y-3.5">
                <div>
                  <label className="block text-xs font-medium text-white/80 mb-1.5">
                    {au.fullNameLabel}
                  </label>
                  <input
                    type="text"
                    autoFocus
                    value={customName}
                    onChange={(e) => setCustomName(e.target.value)}
                    placeholder={au.fullNamePlaceholder}
                    className="w-full px-4 py-2.5 rounded-full bg-[#19131C] border border-white/15 focus:border-[#E866A0] text-sm text-white placeholder-white/40 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-white/80 mb-1.5">
                    {au.emailLabel}
                  </label>
                  <input
                    type="email"
                    value={customEmail}
                    onChange={(e) => setCustomEmail(e.target.value)}
                    placeholder={
                      activeProvider === 'Google'
                        ? 'name@gmail.com'
                        : activeProvider === 'Apple'
                          ? 'name@icloud.com'
                          : 'name@facebook.com'
                    }
                    className="w-full px-4 py-2.5 rounded-full bg-[#19131C] border border-white/15 focus:border-[#E866A0] text-sm text-white placeholder-white/40 focus:outline-none"
                  />
                </div>

                {customError && (
                  <p className="text-xs text-[#FF8A80]">{customError}</p>
                )}

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setAddingCustomAccount(false)}
                    className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/15 text-xs font-semibold text-white/85"
                  >
                    {au.cancelBtn}
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-full text-xs font-semibold text-white shadow"
                    style={{
                      background:
                        'linear-gradient(90deg, #FF7E5F 0%, #D650A0 50%, #7B52EE 100%)'
                    }}
                  >
                    {au.addAccountBtn}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
