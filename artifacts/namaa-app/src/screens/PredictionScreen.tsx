import { useEffect, useRef, useState, useCallback } from 'react';
import { Chart } from 'chart.js/auto';
import * as XLSX from 'xlsx';
import type { FinancialProfile } from '../types';
import {
  toNumber, formatNumber, formatPercent,
  buildPredictionData, getGoalInfo, getRating,
  ARABIC_MONTHS, parseExcelRows,
} from '../utils/financial';

interface Props {
  active: boolean;
  loaded: boolean;
  leaving: boolean;
  profile: FinancialProfile | null;
  onBack: () => void;
}

const INVESTMENT_YEARS = [
  { id: 1,  label: 'سنة واحدة',  months: 12  },
  { id: 5,  label: '5 سنوات',    months: 60  },
  { id: 10, label: '10 سنوات+',  months: 120 },
];
const INVEST_AMOUNTS = [500, 1500, 2000];
const PERIOD_TABS = [6, 12, 24, 36];

export default function PredictionScreen({ active, loaded, leaving, profile, onBack }: Props) {
  const cls = ['screen light-screen prediction-screen', active && 'active', loaded && 'loaded', leaving && 'leaving']
    .filter(Boolean).join(' ');

  // State
  const [period, setPeriod] = useState(12);
  const [investYears, setInvestYears] = useState(5);
  const [investAmount, setInvestAmount] = useState(1500);
  const [customAmount, setCustomAmount] = useState('');
  const [xlsxFile, setXlsxFile] = useState<string | null>(null);
  const [xlsxLoading, setXlsxLoading] = useState(false);
  const [excelData, setExcelData] = useState<{income:number;expenses:number;commitments:number;balance:number}[] | null>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const chartRef = useRef<HTMLCanvasElement>(null);
  const chartInst = useRef<Chart | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const effectiveProfile: FinancialProfile = profile ?? {
    customerIdentity: '', phone: '',
    monthlyIncome: '0', monthlyExpenses: '0', monthlyCommitments: '0',
    goal: '', goalOther: '',
  };

  const actualInvestAmount = customAmount ? (Number(customAmount) || 0) : investAmount;
  const selectedYearObj = INVESTMENT_YEARS.find(y => y.id === investYears) ?? INVESTMENT_YEARS[1];
  const months = selectedYearObj.months;

  // Computed
  const income      = excelData ? (excelData.reduce((s,r) => s + r.income, 0) / excelData.length) : toNumber(effectiveProfile.monthlyIncome);
  const expenses    = excelData ? (excelData.reduce((s,r) => s + r.expenses, 0) / excelData.length) : toNumber(effectiveProfile.monthlyExpenses);
  const commitments = excelData ? (excelData.reduce((s,r) => s + r.commitments, 0) / excelData.length) : toNumber(effectiveProfile.monthlyCommitments);
  const monthlySave = Math.max(income - expenses - commitments, 0);
  const projBalance = (monthlySave + actualInvestAmount) * period;
  const goal        = getGoalInfo(effectiveProfile.goal, effectiveProfile.goalOther);
  const goalPct     = goal.target > 0 ? Math.min((projBalance / goal.target) * 100, 100) : 68;
  const savingRate  = income > 0 ? (monthlySave / income) * 100 : 0;
  const rating      = getRating(savingRate);

  // Build chart
  const buildChart = useCallback(() => {
    if (!chartRef.current || !active) return;
    chartInst.current?.destroy();

    const profileForChart: FinancialProfile = {
      ...effectiveProfile,
      monthlyIncome: String(income),
      monthlyExpenses: String(expenses),
      monthlyCommitments: String(commitments),
    };
    const data = buildPredictionData(profileForChart, months, actualInvestAmount);

    const ctx = chartRef.current.getContext('2d');
    if (!ctx) return;

    const gradient = ctx.createLinearGradient(0, 0, 0, 230);
    gradient.addColorStop(0, 'rgba(35,184,174,0.28)');
    gradient.addColorStop(1, 'rgba(35,184,174,0)');

    chartInst.current = new Chart(chartRef.current, {
      type: 'line',
      data: {
        labels: data.labels,
        datasets: [{
          label: 'الرصيد المتوقع',
          data: data.values,
          borderColor: '#23b8ae',
          backgroundColor: gradient,
          borderWidth: 2.5,
          fill: true,
          tension: 0.42,
          pointRadius: months <= 18 ? 5 : 3,
          pointBackgroundColor: '#23b8ae',
          pointBorderColor: '#ffffff',
          pointBorderWidth: 2,
          pointHoverRadius: 7,
          pointHoverBackgroundColor: '#ffffff',
          pointHoverBorderColor: '#23b8ae',
          pointHoverBorderWidth: 3,
        }],
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        interaction: { intersect: false, mode: 'index' },
        animation: { duration: 1400, easing: 'easeOutQuart' },
        plugins: {
          legend: { display: false },
          tooltip: {
            displayColors: false,
            backgroundColor: 'rgba(5,19,43,0.96)',
            titleColor: '#ffffff', bodyColor: '#5dd6cf',
            padding: 14, cornerRadius: 12,
            callbacks: { label: (c) => formatNumber(c.raw as number) + ' SAR' },
          },
        },
        scales: {
          x: {
            display: true,
            ticks: {
              color: 'var(--muted)', font: { size: 11 },
              maxRotation: 0, maxTicksLimit: months <= 24 ? months : 12,
            },
            grid: { display: false },
            border: { display: false },
          },
          y: {
            display: true,
            ticks: {
              color: 'var(--muted)', font: { size: 11 },
              callback: (val) => formatNumber(Number(val)),
            },
            grid: { color: 'rgba(0,0,0,0.05)' },
            border: { display: false },
          },
        },
      },
    });
  }, [active, months, actualInvestAmount, income, expenses, commitments]);

  useEffect(() => { buildChart(); }, [buildChart]);
  useEffect(() => { if (loaded) { requestAnimationFrame(() => chartInst.current?.resize()); } }, [loaded]);
  useEffect(() => { if (active && screenRef.current) screenRef.current.scrollTop = 0; }, [active]);
  useEffect(() => () => { chartInst.current?.destroy(); }, []);

  // Excel upload
  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setXlsxLoading(true);
    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const data = new Uint8Array(evt.target!.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: 'array' });
        const sheet = workbook.Sheets[workbook.SheetNames[0]];
        const rows = XLSX.utils.sheet_to_json<Record<string, unknown>>(sheet);
        const parsed = parseExcelRows(rows);
        if (parsed.length > 0) {
          setExcelData(parsed);
          setXlsxFile(file.name);
        }
      } catch (err) {
        console.error('Excel parse error:', err);
      }
      setXlsxLoading(false);
    };
    reader.readAsArrayBuffer(file);
    e.target.value = '';
  }

  const finalValue = (monthlySave + actualInvestAmount) * months * (1 + 0.06 * selectedYearObj.id);

  return (
    <div className={cls} aria-hidden={!active} ref={screenRef}>
      <div className="prediction-page">

        {/* الشريط العلوي */}
        <div className="pred-topbar">
          <h2 style={{ color:'var(--text)', fontSize:20, fontWeight:700 }}>التنبؤ المالي</h2>
          <button className="pred-back-btn" onClick={onBack}>
            <svg viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6" /></svg>
            <span>العودة للتحليل</span>
          </button>
        </div>

        {/* الترويسة */}
        <div className="pred-hero">
          <div className="pred-hero-copy">
            <h1>التنبؤ المالي</h1>
            <span className="accent-line" />
            <p>توقعات مالية ذكية تحوّل بياناتك إلى قرارات استثمارية واثقة</p>
          </div>
          <div className="pred-hero-art">
            <CoinsIllustration />
          </div>
        </div>

        {/* تبويبات الفترة */}
        <div className="period-tabs">
          {PERIOD_TABS.map(t => (
            <button key={t} className={`period-tab${period === t ? ' active' : ''}`} onClick={() => setPeriod(t)}>
              {t} شهر
            </button>
          ))}
        </div>

        {/* بطاقات الملخص */}
        <div className="pred-summary-grid">
          {/* الرصيد المتوقع */}
          <div className="pred-sum-card navy-card">
            <p className="pred-card-label">الرصيد المتوقع في {period} شهر</p>
            <p className="pred-card-value">{formatNumber(projBalance)}</p>
            <span className="pred-card-badge green" style={{ background:'rgba(255,255,255,0.18)', color:'#a8f0eb' }}>
              ↑ {formatPercent(savingRate)}% ادخار
            </span>
          </div>

          {/* متوسط الادخار */}
          <div className="pred-sum-card">
            <p className="pred-card-label">متوسط الادخار الشهري</p>
            <p className="pred-card-value">{formatNumber(monthlySave)}</p>
            <p className="pred-card-sub">﷼ شهريًا</p>
          </div>

          {/* تحقيق الهدف */}
          <div className="pred-sum-card">
            <p className="pred-card-label">تحقيق الهدف</p>
            <div className="pred-goal-ring">
              <svg viewBox="0 0 68 68" width="68" height="68">
                <circle cx="34" cy="34" r="28" className="pred-goal-ring-bg" />
                <circle
                  cx="34" cy="34" r="28"
                  className="pred-goal-ring-fill"
                  strokeDasharray={`${2 * Math.PI * 28}`}
                  strokeDashoffset={`${2 * Math.PI * 28 * (1 - Math.min(goalPct, 100) / 100)}`}
                />
              </svg>
              <div className="pred-goal-pct">{Math.round(goalPct)}%</div>
            </div>
            <p className="pred-card-sub" style={{ textAlign:'center', marginTop:4 }}>خلال {period} شهر</p>
          </div>

          {/* التصنيف المالي */}
          <div className="pred-sum-card">
            <p className="pred-card-label">التصنيف المالي</p>
            <div className={`pred-rating-badge ${rating.cls}`}>{rating.label}</div>
            <p className="pred-card-sub" style={{ marginTop:8 }}>نسبة {formatPercent(savingRate)}% ادخار</p>
          </div>
        </div>

        {/* بطاقة التنبؤ الرئيسية */}
        <div className="forecast-card">
          <div className="forecast-card-head">
            <span className="forecast-card-title">🔮 التنبؤ المالي</span>
          </div>

          {/* محددات الاستثمار */}
          <div className="invest-selectors">
            <div className="invest-col">
              <p className="invest-col-title">اختر سنوات الاستثمار</p>
              <div className="invest-options">
                {INVESTMENT_YEARS.map(y => (
                  <button
                    key={y.id}
                    className={`invest-opt${investYears === y.id ? ' selected' : ''}`}
                    onClick={() => setInvestYears(y.id)}
                  >
                    {y.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="invest-col">
              <p className="invest-col-title">اختر المبلغ المراد استثماره</p>
              <div className="invest-options">
                {INVEST_AMOUNTS.map(a => (
                  <button
                    key={a}
                    className={`invest-opt${investAmount === a && !customAmount ? ' selected' : ''}`}
                    onClick={() => { setInvestAmount(a); setCustomAmount(''); }}
                  >
                    {formatNumber(a)} ﷼
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* مبلغ مخصص */}
          <div className="custom-invest-row">
            <label className="custom-invest-label">مبلغ آخر:</label>
            <input
              className="custom-invest-input"
              type="number"
              placeholder="0"
              value={customAmount}
              onChange={e => setCustomAmount(e.target.value)}
              inputMode="decimal"
            />
            <span style={{ color:'var(--muted)', fontSize:15, fontWeight:700, whiteSpace:'nowrap' }}>﷼ / شهر</span>
          </div>

          {/* الرسم البياني */}
          <div className="forecast-chart-section">
            <div className="forecast-chart-head">
              <span className="forecast-chart-title">الرصيد المتوقع</span>
              <select className="forecast-period-select" value={investYears} onChange={e => setInvestYears(Number(e.target.value))}>
                {INVESTMENT_YEARS.map(y => <option key={y.id} value={y.id}>{y.label}</option>)}
              </select>
            </div>
            <div className="forecast-chart-wrap">
              <canvas ref={chartRef} />
            </div>
            <p className="forecast-chart-note">
              القيمة المتوقعة بعد {selectedYearObj.id > 1 ? selectedYearObj.label : 'سنة'}:{' '}
              <strong>{formatNumber(finalValue)} ريال</strong>
            </p>
          </div>

          {/* رفع الإكسل */}
          <div className="excel-upload-section">
            <div className="excel-upload-info">
              <div className="excel-upload-icon">📊</div>
              <div className="excel-upload-text">
                <h4>استيراد بياناتك من Excel</h4>
                <p>{xlsxFile ? `✓ ${xlsxFile}` : 'ارفع ملف .xlsx لتحديث التحليل'}</p>
              </div>
            </div>
            <div style={{ display:'flex', alignItems:'center', gap:12 }}>
              {xlsxLoading
                ? <div className="excel-loading"><div className="excel-spinner" /><span>جاري القراءة...</span></div>
                : (
                  <button className={`excel-upload-btn${xlsxFile ? ' has-file' : ''}`} onClick={() => fileInputRef.current?.click()}>
                    {xlsxFile ? '🔄 تحديث الملف' : '📂 اختر الملف'}
                  </button>
                )
              }
              {excelData && (
                <button
                  style={{ padding:'8px 14px', border:'1px solid var(--border)', borderRadius:10, background:'var(--surface)', color:'var(--muted)', fontSize:13, cursor:'pointer' }}
                  onClick={() => { setExcelData(null); setXlsxFile(null); }}
                >
                  ✕ إزالة
                </button>
              )}
            </div>
            <input ref={fileInputRef} type="file" accept=".xlsx,.xls,.csv" style={{ display:'none' }} onChange={handleFileChange} />
          </div>
        </div>

        {excelData && (
          <div style={{ marginBottom:24, padding:'18px 24px', border:'1px solid rgba(35,184,174,0.3)', borderRadius:18, background:'rgba(35,184,174,0.06)' }}>
            <p style={{ color:'#18a9a4', fontSize:15, fontWeight:700, marginBottom:8 }}>📊 البيانات من ملف Excel</p>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:12 }}>
              <div><p style={{ color:'var(--muted)', fontSize:12 }}>متوسط الدخل</p><p style={{ color:'var(--text)', fontSize:18, fontWeight:700 }}>{formatNumber(income)} ﷼</p></div>
              <div><p style={{ color:'var(--muted)', fontSize:12 }}>متوسط المصروفات</p><p style={{ color:'var(--text)', fontSize:18, fontWeight:700 }}>{formatNumber(expenses)} ﷼</p></div>
              <div><p style={{ color:'var(--muted)', fontSize:12 }}>متوسط الفائض</p><p style={{ color:'#18a9a4', fontSize:18, fontWeight:700 }}>{formatNumber(monthlySave)} ﷼</p></div>
            </div>
          </div>
        )}

        {/* زر CTA */}
        <button className="pred-cta-btn" onClick={() => alert('جاري إعداد خطتك الاستثمارية الشخصية...')}>
          <svg viewBox="0 0 24 24"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" /></svg>
          استعراض خطتك الاستثمارية
        </button>

      </div>
    </div>
  );
}

function CoinsIllustration() {
  return (
    <svg viewBox="0 0 240 220" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="120" cy="200" rx="100" ry="12" fill="rgba(35,184,174,0.1)" />

      {/* قطعة نقدية كبيرة - يسار */}
      <ellipse cx="80" cy="160" rx="50" ry="14" fill="#1a8a84" />
      <rect x="30" y="120" width="100" height="40" rx="4" fill="#23b8ae" />
      <ellipse cx="80" cy="120" rx="50" ry="14" fill="#2dcec3" />
      <text x="80" y="125" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="bold">﷼</text>

      {/* قطعة نقدية وسط */}
      <ellipse cx="150" cy="130" rx="45" ry="12" fill="#0f6e7a" />
      <rect x="105" y="94" width="90" height="36" rx="4" fill="#1299a8" />
      <ellipse cx="150" cy="94" rx="45" ry="12" fill="#23b8ae" />
      <text x="150" y="99" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="bold">﷼</text>

      {/* قطعة نقدية صغيرة - يمين */}
      <ellipse cx="190" cy="110" rx="35" ry="10" fill="#0d5a64" />
      <rect x="155" y="78" width="70" height="32" rx="3" fill="#1589a0" />
      <ellipse cx="190" cy="78" rx="35" ry="10" fill="#23b8ae" />
      <text x="190" y="83" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="bold">﷼</text>

      {/* نقاط لامعة */}
      <circle cx="60" cy="60" r="6" fill="#23b8ae" opacity="0.6" />
      <circle cx="180" cy="40" r="4" fill="#23b8ae" opacity="0.4" />
      <circle cx="130" cy="55" r="8" fill="#23b8ae" opacity="0.3" />

      {/* سهم صاعد */}
      <path d="M40 80 C70 60 110 50 150 30" stroke="#23b8ae" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="5 4" />
      <polygon points="152,22 158,34 146,34" fill="#23b8ae" />
    </svg>
  );
}
