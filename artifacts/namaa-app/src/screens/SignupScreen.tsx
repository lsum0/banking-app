import { useState } from 'react';
import Waves from '../components/Waves';

interface Props {
  active: boolean;
  loaded: boolean;
  leaving: boolean;
  onDone: (identity: string) => void;
}

export default function SignupScreen({ active, loaded, leaving, onDone }: Props) {
  const cls = ['screen light-screen', active && 'active', loaded && 'loaded', leaving && 'leaving']
    .filter(Boolean).join(' ');

  const [name, setName] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState('');

  function handleSubmit() {
    setError('');
    if (!name.trim()) { setError('أدخلي اسمك الكريم'); return; }
    if (password.length < 6) { setError('كلمة المرور يجب أن تكون 6 أحرف على الأقل'); return; }
    if (!agreed) { setError('يرجى الموافقة على الشروط والأحكام'); return; }
    onDone(name.trim());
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
          <h1>إنشاء حساب</h1>
          <p>أنشئي حسابك وابدأي رحلتك المالية الذكية</p>
        </div>

        <label className="field-label">الاسم الكامل</label>
        <input
          className="field-input"
          type="text"
          placeholder="اسمك الكريم"
          value={name}
          onChange={e => setName(e.target.value)}
          style={{ textAlign: 'right', direction: 'rtl' }}
        />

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
          />
        </div>

        <label className="check-card" style={{ marginTop: 24 }}>
          <input type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)} />
          <span className="check-ui">{agreed ? '✓' : ''}</span>
          <span>أوافق على <a href="#" onClick={e => e.preventDefault()}>الشروط والأحكام</a> وسياسة الخصوصية</span>
        </label>

        {error && <p style={{ color: '#d04f4f', fontSize: 15, marginTop: 12, textAlign: 'right' }}>{error}</p>}

        <button className="primary-button" onClick={handleSubmit}>
          <span>إنشاء حساب</span>
        </button>

        <div className="login-links">
          <p>لديك حساب بالفعل؟ <a href="#" onClick={e => { e.preventDefault(); }}>تسجيل الدخول</a></p>
        </div>
      </div>
      <Waves dark={false} />
    </div>
  );
}
