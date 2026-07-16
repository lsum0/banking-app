import { useState } from 'react';
import Waves from '../components/Waves';

interface Props {
  active: boolean;
  loaded: boolean;
  leaving: boolean;
  customerName: string;
  onLogin: () => void;
}

export default function LoginScreen({ active, loaded, leaving, customerName, onLogin }: Props) {
  const cls = ['screen light-screen', active && 'active', loaded && 'loaded', leaving && 'leaving']
    .filter(Boolean).join(' ');

  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  function handleLogin() {
    setError('');
    if (password.length < 1) { setError('أدخلي كلمة المرور'); return; }
    setLoading(true);
    setTimeout(() => { setLoading(false); onLogin(); }, 1000);
  }

  return (
    <div className={cls} aria-hidden={!active}>
      <div className="form-page">
        <div className="small-brand">
          <div className="small-brand-icon"><span /></div>
          <div>
            <h2>نماء</h2>
            <p>شريكك في التخطيط المالي</p>
          </div>
        </div>

        <div className="page-heading">
          <h1>أهلًا بعودتك{customerName ? ` ${customerName.split(' ')[0]}` : ''}!</h1>
          <p>سجّلي دخولك للمتابعة من حيث توقفت</p>
        </div>

        <label className="field-label">كلمة المرور</label>
        <div className="password-box">
          <button type="button" onClick={() => setShowPass(p => !p)} tabIndex={-1}>
            <svg viewBox="0 0 24 24">
              {showPass
                ? <><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></>
                : <><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></>
              }
            </svg>
          </button>
          <input
            type={showPass ? 'text' : 'password'}
            placeholder="كلمة المرور"
            value={password}
            onChange={e => setPassword(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleLogin()}
          />
        </div>

        <label className="remember-row">
          <input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} />
          <span className="check-ui" style={{ width: 20, height: 20, fontSize: 13 }}>{remember ? '✓' : ''}</span>
          <span style={{ fontSize: 16 }}>تذكريني</span>
        </label>

        {error && <p style={{ color: '#d04f4f', fontSize: 15, marginTop: 12, textAlign: 'right' }}>{error}</p>}

        <button className={`primary-button${loading ? ' loading' : ''}`} onClick={handleLogin}>
          {!loading && <span>تسجيل الدخول</span>}
        </button>

        <div className="login-links">
          <a href="#" onClick={e => e.preventDefault()}>نسيت كلمة المرور؟</a>
          <p>لا تملكين حسابًا؟ <a href="#" onClick={e => e.preventDefault()}>أنشئي حسابًا</a></p>
        </div>
      </div>
      <Waves dark={false} />
    </div>
  );
}
