import { useCallback, useEffect, useRef, useState } from 'react';
import type { FinancialProfile, Screen } from './types';
import GlobalTools from './components/GlobalTools';
import SplashScreen from './screens/SplashScreen';
import OtpScreen from './screens/OtpScreen';
import SignupScreen from './screens/SignupScreen';
import LoginScreen from './screens/LoginScreen';
import FinancialSetupScreen from './screens/FinancialSetupScreen';
import DashboardScreen from './screens/DashboardScreen';
import PredictionScreen from './screens/PredictionScreen';

const TRANSITION_MS = 550;
const LOADED_DELAY  = 60;

function cls(base: string, active: boolean, loaded: boolean, leaving: boolean) {
  return [base, active && 'active', loaded && 'loaded', leaving && 'leaving']
    .filter(Boolean).join(' ');
}

export default function App() {
  const [current,  setCurrent]  = useState<Screen>('splash');
  const [loaded,   setLoaded]   = useState<Screen | null>(null);
  const [leaving,  setLeaving]  = useState<Screen | null>(null);
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('namaa-dark');
    return saved ? saved === '1' : window.matchMedia('(prefers-color-scheme: dark)').matches;
  });
  const [language, setLanguage] = useState<'ar' | 'en'>(() => (localStorage.getItem('namaa-lang') as 'ar' | 'en') ?? 'ar');
  const [profile,  setProfile]  = useState<FinancialProfile | null>(() => {
    try { return JSON.parse(localStorage.getItem('namaa-profile') ?? 'null'); } catch { return null; }
  });
  const [customerName, setCustomerName] = useState(() => localStorage.getItem('namaa-name') ?? '');
  const [showQr, setShowQr] = useState(false);

  const transitionRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Apply dark mode to html element
  useEffect(() => {
    document.documentElement.classList.toggle('dark-mode', darkMode);
    localStorage.setItem('namaa-dark', darkMode ? '1' : '0');
  }, [darkMode]);

  // Apply language direction
  useEffect(() => {
    document.documentElement.setAttribute('dir', language === 'ar' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', language);
    localStorage.setItem('namaa-lang', language);
  }, [language]);

  // Navigate to next screen with animation
  const navigate = useCallback((next: Screen) => {
    if (transitionRef.current) clearTimeout(transitionRef.current);
    setLoaded(null);
    setLeaving(current);

    transitionRef.current = setTimeout(() => {
      setCurrent(next);
      setLeaving(null);

      // Give browser 2 frames to paint, then trigger loaded animations
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setTimeout(() => setLoaded(next), LOADED_DELAY);
        });
      });
    }, TRANSITION_MS);
  }, [current]);

  // Trigger loaded state on initial splash screen
  useEffect(() => {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setTimeout(() => setLoaded('splash'), 60);
      });
    });
  }, []);

  // Splash auto-transition
  useEffect(() => {
    const t = setTimeout(() => navigate('otp'), 4200);
    return () => clearTimeout(t);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function toggleDark() { setDarkMode(p => !p); }
  function toggleLang() { setLanguage(p => p === 'ar' ? 'en' : 'ar'); }

  function handleOtpVerified() { navigate('signup'); }

  function handleSignupDone(name: string) {
    setCustomerName(name);
    localStorage.setItem('namaa-name', name);
    navigate('login');
  }

  function handleLogin() { navigate('financial'); }

  function handleFinancialDone(p: FinancialProfile) {
    setProfile(p);
    localStorage.setItem('namaa-profile', JSON.stringify(p));
    navigate('dashboard');
  }

  function handleGoPrediction() { navigate('prediction'); }
  function handleBackToDashboard() { navigate('dashboard'); }

  // Helper: is this screen active / loaded / leaving
  const isActive  = (s: Screen) => current  === s;
  const isLoaded  = (s: Screen) => loaded   === s;
  const isLeaving = (s: Screen) => leaving  === s;

  return (
    <>
      <GlobalTools
        darkMode={darkMode}
        language={language}
        onToggleDark={toggleDark}
        onToggleLang={toggleLang}
        onQr={() => setShowQr(p => !p)}
      />

      <main className="app" dir={language === 'ar' ? 'rtl' : 'ltr'}>

        <SplashScreen
          active={isActive('splash')}
          loaded={isLoaded('splash')}
          leaving={isLeaving('splash')}
        />

        <OtpScreen
          active={isActive('otp')}
          loaded={isLoaded('otp')}
          leaving={isLeaving('otp')}
          onVerified={handleOtpVerified}
        />

        <SignupScreen
          active={isActive('signup')}
          loaded={isLoaded('signup')}
          leaving={isLeaving('signup')}
          onDone={handleSignupDone}
        />

        <LoginScreen
          active={isActive('login')}
          loaded={isLoaded('login')}
          leaving={isLeaving('login')}
          customerName={customerName}
          onLogin={handleLogin}
        />

        <FinancialSetupScreen
          active={isActive('financial')}
          loaded={isLoaded('financial')}
          leaving={isLeaving('financial')}
          customerName={customerName}
          onDone={handleFinancialDone}
        />

        <DashboardScreen
          active={isActive('dashboard')}
          loaded={isLoaded('dashboard')}
          leaving={isLeaving('dashboard')}
          profile={profile}
          onPrediction={handleGoPrediction}
          onQr={() => setShowQr(p => !p)}
        />

        <PredictionScreen
          active={isActive('prediction')}
          loaded={isLoaded('prediction')}
          leaving={isLeaving('prediction')}
          profile={profile}
          onBack={handleBackToDashboard}
        />

      </main>

      {/* QR Dialog */}
      {showQr && (
        <div
          style={{
            position: 'fixed', inset: 0, zIndex: 9999,
            background: 'rgba(5,15,32,0.72)', backdropFilter: 'blur(6px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
          onClick={() => setShowQr(false)}
        >
          <div
            className="qr-dialog"
            style={{ background: 'var(--bg)', borderRadius: 24, padding: '32px 28px', textAlign: 'center', maxWidth: 340, width: '90%' }}
            onClick={e => e.stopPropagation()}
          >
            <h2 style={{ color: 'var(--text)', fontSize: 22, fontWeight: 700, marginBottom: 18 }}>شارك تطبيق نماء</h2>
            <div style={{ width: 180, height: 180, margin: '0 auto 18px', background: 'var(--surface)', borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg viewBox="0 0 120 120" width="140" height="140">
                {/* Simple QR pattern */}
                <rect x="10" y="10" width="40" height="40" rx="4" fill="var(--navy)" />
                <rect x="15" y="15" width="30" height="30" rx="2" fill="var(--bg)" />
                <rect x="20" y="20" width="20" height="20" rx="1" fill="var(--navy)" />
                <rect x="70" y="10" width="40" height="40" rx="4" fill="var(--navy)" />
                <rect x="75" y="15" width="30" height="30" rx="2" fill="var(--bg)" />
                <rect x="80" y="20" width="20" height="20" rx="1" fill="var(--navy)" />
                <rect x="10" y="70" width="40" height="40" rx="4" fill="var(--navy)" />
                <rect x="15" y="75" width="30" height="30" rx="2" fill="var(--bg)" />
                <rect x="20" y="80" width="20" height="20" rx="1" fill="var(--navy)" />
                <rect x="60" y="60" width="8" height="8" rx="1" fill="var(--navy)" />
                <rect x="72" y="60" width="8" height="8" rx="1" fill="var(--navy)" />
                <rect x="84" y="60" width="8" height="8" rx="1" fill="var(--navy)" />
                <rect x="96" y="60" width="8" height="8" rx="1" fill="var(--navy)" />
                <rect x="60" y="72" width="8" height="8" rx="1" fill="var(--navy)" />
                <rect x="84" y="72" width="8" height="8" rx="1" fill="var(--navy)" />
                <rect x="60" y="84" width="8" height="8" rx="1" fill="var(--navy)" />
                <rect x="72" y="84" width="8" height="8" rx="1" fill="var(--navy)" />
                <rect x="96" y="84" width="8" height="8" rx="1" fill="var(--navy)" />
                <rect x="60" y="96" width="8" height="8" rx="1" fill="var(--navy)" />
                <rect x="84" y="96" width="8" height="8" rx="1" fill="var(--navy)" />
              </svg>
            </div>
            <p style={{ color: 'var(--muted)', fontSize: 14 }}>امسحي الكود للوصول إلى نماء</p>
            <button
              style={{ marginTop: 20, padding: '10px 28px', border: 'none', borderRadius: 12, background: '#172f68', color: '#fff', fontSize: 16, fontWeight: 700, cursor: 'pointer' }}
              onClick={() => setShowQr(false)}
            >
              إغلاق
            </button>
          </div>
        </div>
      )}
    </>
  );
}
