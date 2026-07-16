import { useState, useRef, useEffect } from 'react';
import Waves from '../components/Waves';

interface Props {
  active: boolean;
  loaded: boolean;
  leaving: boolean;
  onVerified: () => void;
}

export default function OtpScreen({ active, loaded, leaving, onVerified }: Props) {
  const cls = ['screen blue-screen', active && 'active', loaded && 'loaded', leaving && 'leaving']
    .filter(Boolean).join(' ');

  const [phone, setPhone] = useState('');
  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [otp, setOtp] = useState(['', '', '', '']);
  const [status, setStatus] = useState('');
  const inputRefs = [
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
    useRef<HTMLInputElement>(null),
  ];

  useEffect(() => {
    if (!active) { setStep('phone'); setPhone(''); setOtp(['','','','']); setStatus(''); }
  }, [active]);

  function handleSendOtp() {
    if (phone.length < 9) { setStatus('أدخلي رقم هاتف صحيح'); return; }
    setStatus('جاري إرسال الرمز...');
    setTimeout(() => {
      setStatus('تم إرسال رمز التحقق ✓');
      setStep('otp');
      setTimeout(() => inputRefs[0].current?.focus(), 300);
    }, 900);
  }

  function handleOtpChange(idx: number, val: string) {
    const d = val.replace(/\D/g, '').slice(-1);
    const next = [...otp];
    next[idx] = d;
    setOtp(next);
    if (d && idx < 3) inputRefs[idx + 1].current?.focus();
    if (next.every(c => c !== '')) {
      setStatus('جاري التحقق...');
      setTimeout(() => { setStatus(''); onVerified(); }, 700);
    }
  }

  function handleOtpKeyDown(idx: number, e: React.KeyboardEvent) {
    if (e.key === 'Backspace' && !otp[idx] && idx > 0) inputRefs[idx - 1].current?.focus();
  }

  return (
    <div id="otpScreen" className={cls} aria-hidden={!active}>
      <div className="otp-wrap">
        <h2>من أين نبدأ؟</h2>
        {step === 'phone' ? (
          <>
            <p>أدخلي رقم هاتفك لنتواصل معك</p>
            <div className="status-message">{status}</div>
            <div className="otp-inputs" style={{ marginTop: 32 }}>
              <div className="phone-box" style={{ width: '100%', maxWidth: 420, margin: '0 auto' }}>
                <span>+966</span>
                <input
                  type="tel"
                  inputMode="numeric"
                  placeholder="5xxxxxxxx"
                  value={phone}
                  onChange={e => setPhone(e.target.value.replace(/\D/g, '').slice(0, 9))}
                  onKeyDown={e => e.key === 'Enter' && handleSendOtp()}
                  style={{ textAlign: 'left', paddingRight: 16 }}
                />
              </div>
            </div>
            <button className="primary-button" onClick={handleSendOtp} style={{ maxWidth: 420, margin: '32px auto 0', display: 'flex' }}>
              <span>إرسال الرمز</span>
            </button>
          </>
        ) : (
          <>
            <p>أدخلي رمز التحقق المرسل إلى {phone}</p>
            <div className="status-message">{status}</div>
            <div className="otp-inputs">
              {otp.map((val, i) => (
                <input
                  key={i}
                  ref={inputRefs[i]}
                  className="otp-input"
                  type="tel"
                  inputMode="numeric"
                  maxLength={1}
                  value={val}
                  onChange={e => handleOtpChange(i, e.target.value)}
                  onKeyDown={e => handleOtpKeyDown(i, e)}
                />
              ))}
            </div>
            <button
              style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.7)', marginTop: 24, fontSize: 16, cursor: 'pointer' }}
              onClick={() => { setStep('phone'); setOtp(['','','','']); setStatus(''); }}
            >
              ← تغيير الرقم
            </button>
          </>
        )}
      </div>
      <Waves dark />
    </div>
  );
}
