import { useState } from 'react';
import Waves from '../components/Waves';
import type { FinancialProfile } from '../types';

interface Props {
  active: boolean;
  loaded: boolean;
  leaving: boolean;
  customerName: string;
  onDone: (profile: FinancialProfile) => void;
}

const GOALS = [
  { id: 'house', label: 'منزل', icon: '🏡' },
  { id: 'car', label: 'سيارة', icon: '🚗' },
  { id: 'travel', label: 'سفر', icon: '✈️' },
  { id: 'investment', label: 'استثمار', icon: '📈' },
  { id: 'education', label: 'تعليم', icon: '🎓' },
  { id: 'emergency', label: 'طوارئ', icon: '🛡️' },
  { id: 'other', label: 'هدف آخر', icon: '✨' },
];

export default function FinancialSetupScreen({ active, loaded, leaving, customerName, onDone }: Props) {
  const cls = ['screen light-screen financial-screen', active && 'active', loaded && 'loaded', leaving && 'leaving']
    .filter(Boolean).join(' ');

  const [income, setIncome] = useState('');
  const [expenses, setExpenses] = useState('');
  const [commitments, setCommitments] = useState('');
  const [goal, setGoal] = useState('');
  const [goalOther, setGoalOther] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  function handleSubmit() {
    setError('');
    if (!income) { setError('أدخلي دخلك الشهري'); return; }
    if (!goal) { setError('اختاري هدفك المالي'); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onDone({ customerIdentity: customerName, phone: '', monthlyIncome: income, monthlyExpenses: expenses, monthlyCommitments: commitments, goal, goalOther });
    }, 1200);
  }

  const firstName = customerName.split(' ')[0] || 'عزيزتي';

  return (
    <div className={cls} aria-hidden={!active}>
      <div className="financial-page">

        {/* رأس الصفحة */}
        <div className="financial-hero">
          <div className="financial-copy">
            <h1>مرحبًا {firstName}! 👋</h1>
            <span className="accent-line" />
            <p>دعينا نتعرف على وضعك المالي لنبني لك خطة استثمارية مخصصة وذكية</p>
          </div>
          <div className="financial-art">
            <svg viewBox="0 0 320 280" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ maxWidth: 300 }}>
              <ellipse cx="160" cy="250" rx="130" ry="18" fill="rgba(35,184,174,0.08)" />
              <rect x="60" y="80" width="200" height="140" rx="20" fill="#172f68" />
              <rect x="60" y="80" width="200" height="50" rx="20" fill="#1a3b7e" />
              <circle cx="95" cy="155" r="28" fill="rgba(255,255,255,0.08)" />
              <circle cx="95" cy="155" r="20" fill="rgba(255,255,255,0.12)" />
              <text x="95" y="161" textAnchor="middle" fill="#ffffff" fontSize="18">﷼</text>
              <rect x="140" y="140" width="100" height="8" rx="4" fill="rgba(255,255,255,0.2)" />
              <rect x="140" y="158" width="70" height="8" rx="4" fill="rgba(255,255,255,0.12)" />
              <circle cx="226" cy="105" r="12" fill="#23b8ae" />
              <path d="M220 105 L224 109 L232 101" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <rect x="80" y="200" width="60" height="40" rx="8" fill="#23b8ae" opacity="0.9" />
              <rect x="150" y="210" width="50" height="30" rx="8" fill="#23b8ae" opacity="0.6" />
              <rect x="210" y="195" width="40" height="45" rx="8" fill="#23b8ae" opacity="0.8" />
              <path d="M85 170 C110 150 150 130 190 120 C220 112 250 118 270 105" stroke="#23b8ae" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            </svg>
          </div>
        </div>

        {/* الدخل */}
        <div className="financial-card">
          <div className="financial-info">
            <div className="card-icon teal">
              <svg viewBox="0 0 24 24"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
            </div>
            <div>
              <h2>الدخل الشهري</h2>
              <p>راتبك أو أي دخل ثابت شهري</p>
            </div>
          </div>
          <div className="money-box">
            <span>SAR</span>
            <input type="number" placeholder="0" value={income} onChange={e => setIncome(e.target.value)} inputMode="decimal" />
          </div>
        </div>

        {/* المصروفات */}
        <div className="financial-card">
          <div className="financial-info">
            <div className="card-icon blue">
              <svg viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>
            </div>
            <div>
              <h2>المصروفات الشهرية</h2>
              <p>الإنفاق اليومي والأساسي</p>
            </div>
          </div>
          <div className="money-box">
            <span>SAR</span>
            <input type="number" placeholder="0" value={expenses} onChange={e => setExpenses(e.target.value)} inputMode="decimal" />
          </div>
        </div>

        {/* الالتزامات */}
        <div className="financial-card">
          <div className="financial-info">
            <div className="card-icon purple">
              <svg viewBox="0 0 24 24"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>
            </div>
            <div>
              <h2>الالتزامات الشهرية</h2>
              <p>الأقساط والاشتراكات الثابتة</p>
            </div>
          </div>
          <div className="money-box">
            <span>SAR</span>
            <input type="number" placeholder="0" value={commitments} onChange={e => setCommitments(e.target.value)} inputMode="decimal" />
          </div>
        </div>

        {/* الهدف المالي */}
        <div className="goal-card">
          <div className="goal-header">
            <div>
              <h2>ما هو هدفك المالي؟ 🎯</h2>
              <p>اختاري الهدف الذي تسعين إلى تحقيقه</p>
            </div>
          </div>
          <div className="goal-options">
            {GOALS.filter(g => g.id !== 'other').map(g => (
              <button
                key={g.id}
                className={`goal-option${goal === g.id ? ' selected' : ''}`}
                onClick={() => setGoal(g.id)}
              >
                <span style={{ fontSize: 32 }}>{g.icon}</span>
                {g.label}
                {goal === g.id && <span className="goal-check">✓</span>}
              </button>
            ))}
            <button
              className={`goal-option${goal === 'other' ? ' selected' : ''}`}
              onClick={() => setGoal('other')}
              style={{ gridColumn: 'span 2' }}
            >
              <span style={{ fontSize: 32 }}>✨</span>
              هدف آخر
              {goal === 'other' && <span className="goal-check">✓</span>}
            </button>
          </div>
          {goal === 'other' && (
            <div className="other-goal" style={{ marginTop: 18 }}>
              <input
                type="text"
                placeholder="اكتبي هدفك هنا..."
                value={goalOther}
                onChange={e => setGoalOther(e.target.value)}
                style={{ direction: 'rtl', textAlign: 'right' }}
              />
            </div>
          )}
        </div>

        {error && <p className="field-error show" style={{ marginTop: 16, textAlign: 'right' }}>{error}</p>}

        <div className="financial-submit">
          <button className={`primary-button${loading ? ' loading' : ''}`} onClick={handleSubmit}>
            {!loading && <span>ابدأي تحليل وضعك المالي</span>}
          </button>
          <p className="privacy-caption" style={{ textAlign: 'center' }}>
            بياناتك آمنة ومشفرة ولا تُشارك مع أي طرف ثالث 🔒
          </p>
        </div>
      </div>
      <Waves dark={false} />
    </div>
  );
}
