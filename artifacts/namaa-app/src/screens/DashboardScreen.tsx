import { useEffect, useRef, useState } from 'react';
import { Chart } from 'chart.js/auto';
import type { FinancialProfile } from '../types';
import {
  toNumber, formatNumber, formatPercent,
  buildBalanceHistory, computeSavingCategories, getGoalInfo,
} from '../utils/financial';

interface Props {
  active: boolean;
  loaded: boolean;
  leaving: boolean;
  profile: FinancialProfile | null;
  onPrediction: () => void;
  onQr: () => void;
}

export default function DashboardScreen({ active, loaded, leaving, profile, onPrediction, onQr }: Props) {
  const cls = ['screen light-screen dashboard-screen', active && 'active', loaded && 'loaded', leaving && 'leaving']
    .filter(Boolean).join(' ');

  const lineRef = useRef<HTMLCanvasElement>(null);
  const donutRef = useRef<HTMLCanvasElement>(null);
  const lineChart = useRef<Chart | null>(null);
  const donutChart = useRef<Chart | null>(null);
  const [months, setMonths] = useState(12);
  const screenRef = useRef<HTMLDivElement>(null);

  const income      = toNumber(profile?.monthlyIncome);
  const expenses    = toNumber(profile?.monthlyExpenses);
  const commitments = toNumber(profile?.monthlyCommitments);
  const remaining   = income - expenses - commitments;
  const savingRate  = income > 0 ? Math.max((remaining / income) * 100, 0) : 0;
  const goal        = getGoalInfo(profile?.goal ?? '', profile?.goalOther ?? '');
  const yearSaving  = Math.max(remaining, 0) * 12;
  const goalPct     = goal.target > 0 ? Math.min((yearSaving / goal.target) * 100, 100) : 0;
  const cats        = computeSavingCategories(profile ?? { customerIdentity:'', phone:'', monthlyIncome:'0', monthlyExpenses:'0', monthlyCommitments:'0', goal:'', goalOther:'' });
  const firstName   = (profile?.customerIdentity ?? '').split(' ')[0] || '';

  // Build / rebuild line chart when active + months changes
  useEffect(() => {
    if (!active || !lineRef.current || !profile) return;
    const history = buildBalanceHistory(profile, months);
    const ctx = lineRef.current.getContext('2d');
    if (!ctx) return;

    lineChart.current?.destroy();

    const gradient = ctx.createLinearGradient(0, 0, 0, 200);
    gradient.addColorStop(0, 'rgba(106,174,247,0.36)');
    gradient.addColorStop(1, 'rgba(106,174,247,0)');

    lineChart.current = new Chart(lineRef.current, {
      type: 'line',
      data: {
        labels: history.labels,
        datasets: [{
          label: 'الرصيد',
          data: history.values,
          borderColor: 'rgba(151,199,255,0.88)',
          backgroundColor: gradient,
          borderWidth: 2.4,
          fill: true,
          tension: 0.42,
          pointRadius: 0,
          pointHoverRadius: 6,
          pointHoverBackgroundColor: '#ffffff',
          pointHoverBorderColor: '#23b8ae',
          pointHoverBorderWidth: 3,
        }],
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        interaction: { intersect: false, mode: 'index' },
        animation: { duration: 1250, easing: 'easeOutQuart' },
        plugins: {
          legend: { display: false },
          tooltip: {
            enabled: true, displayColors: false,
            backgroundColor: 'rgba(5,19,43,0.95)',
            titleColor: '#ffffff', bodyColor: '#ffffff',
            padding: 13, cornerRadius: 12,
            callbacks: { label: (ctx) => formatNumber(ctx.raw as number) + ' SAR' },
          },
        },
        scales: {
          x: { display: false, grid: { display: false } },
          y: { display: false, beginAtZero: true, grid: { display: false } },
        },
      },
    });
  }, [active, months, profile]);

  // Build donut chart
  useEffect(() => {
    if (!active || !donutRef.current || !profile) return;
    donutChart.current?.destroy();

    donutChart.current = new Chart(donutRef.current, {
      type: 'doughnut',
      data: {
        labels: ['الاحتياجات الأساسية', 'الكماليات', 'الالتزامات المالية', 'النمو والعطاء'],
        datasets: [{
          data: [cats.needsAmount, cats.luxuryAmount, cats.commitmentsAmount, cats.growthAmount],
          backgroundColor: ['#173c7e', '#8176df', '#d9dadd', '#15b7aa'],
          borderWidth: 0,
          borderRadius: 5,
          spacing: 3,
          hoverOffset: 14,
        }],
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        cutout: '62%',
        animation: { duration: 1350, easing: 'easeOutQuart' },
        plugins: {
          legend: { display: false },
          tooltip: {
            displayColors: false,
            backgroundColor: 'rgba(5,19,43,0.95)',
            titleColor: '#ffffff', bodyColor: '#ffffff',
            padding: 13, cornerRadius: 12,
            callbacks: {
              label: (ctx) => {
                const val = Number(ctx.raw || 0);
                const pct = cats.total > 0 ? (val / cats.total) * 100 : 0;
                return `${ctx.label}: ${formatNumber(val)} SAR (${formatPercent(pct)}%)`;
              },
            },
          },
        },
      },
    });
  }, [active, profile]);

  // Resize charts when screen becomes loaded
  useEffect(() => {
    if (loaded) {
      requestAnimationFrame(() => {
        lineChart.current?.resize();
        donutChart.current?.resize();
      });
    }
  }, [loaded]);

  // Reset scroll
  useEffect(() => {
    if (active && screenRef.current) screenRef.current.scrollTop = 0;
  }, [active]);

  // Cleanup
  useEffect(() => () => { lineChart.current?.destroy(); donutChart.current?.destroy(); }, []);

  return (
    <div className={cls} aria-hidden={!active} ref={screenRef}>
      <div className="dashboard-page">

        {/* الشريط العلوي */}
        <div className="dashboard-topbar">
          <div className="dashboard-actions">
            <button className="dashboard-icon-button" onClick={onPrediction} title="التنبؤ المالي">
              <svg viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12" /></svg>
            </button>
            <button className="dashboard-icon-button" onClick={onQr} title="QR Code">
              <svg viewBox="0 0 24 24"><rect x="3" y="3" width="5" height="5" rx="0.5"/><rect x="16" y="3" width="5" height="5" rx="0.5"/><rect x="3" y="16" width="5" height="5" rx="0.5"/><path d="M21 16h-3v3"/><path d="M21 21h-3"/><path d="M16 21v-3"/><path d="M11 3v4"/><path d="M3 11h4"/><path d="M7 11v4"/><path d="M11 7h4"/><path d="M11 11h2v2"/><path d="M11 15v2"/><path d="M15 11v2"/></svg>
              <span className="notification-dot" />
            </button>
          </div>
        </div>

        {/* الترويسة */}
        <div className="dashboard-hero">
          <div className="dashboard-hero-copy">
            <p className="dashboard-welcome">👋 أهلًا {firstName}</p>
            <h1>
              {remaining >= 0
                ? <>فائضك الشهري <span style={{ color: '#23b8ae' }}>{formatNumber(remaining)}</span> ﷼</>
                : <>عجزك الشهري <span style={{ color: '#f96f78' }}>{formatNumber(Math.abs(remaining))}</span> ﷼</>
              }
            </h1>
            <p>
              {remaining > 0
                ? 'أنتِ على المسار الصحيح! استمري في الادخار والاستثمار'
                : remaining < 0
                  ? 'مصروفاتك أعلى من دخلك، دعينا نضع خطة لتحسين وضعك المالي'
                  : 'دخلك يساوي مصروفاتك، ابدأي بتقليل النفقات لبناء مدخراتك'
              }
            </p>
          </div>
          <div className="dashboard-hero-art">
            <svg viewBox="0 0 320 260" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', maxWidth: 320 }}>
              <ellipse cx="160" cy="240" rx="120" ry="14" fill="rgba(23,47,104,0.1)" />
              <rect x="40" y="60" width="240" height="160" rx="24" fill="#172f68" />
              <rect x="40" y="60" width="240" height="60" rx="24" fill="#1e3d82" />
              <text x="160" y="102" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontSize="14" fontFamily="sans-serif">الرصيد الإجمالي</text>
              <text x="160" y="130" textAnchor="middle" fill="#ffffff" fontSize="26" fontFamily="sans-serif" fontWeight="bold">
                {formatNumber(income)} ﷼
              </text>
              <rect x="68" y="152" width="52" height="44" rx="10" fill="#23b8ae" opacity="0.7" />
              <rect x="134" y="140" width="52" height="56" rx="10" fill="#23b8ae" opacity="0.9" />
              <rect x="200" y="128" width="52" height="68" rx="10" fill="#23b8ae" />
              <path d="M80 170 C120 148 160 130 210 115" stroke="rgba(255,255,255,0.6)" strokeWidth="2" strokeLinecap="round" strokeDasharray="4 3" />
            </svg>
          </div>
        </div>

        {/* بطاقات الملخص */}
        <div className="summary-grid">
          <SummaryCard title="الدخل الشهري" value={formatNumber(income)} unit="SAR" icon="💰" color="#e5f7f7" iconColor="#18a9a4" />
          <SummaryCard title="المصروفات" value={formatNumber(expenses)} unit="SAR" icon="🛒" color="#fff3f0" iconColor="#e06050" />
          <SummaryCard title="نسبة الادخار" value={formatPercent(savingRate)} unit="%" icon="📊" color="#f0f4ff" iconColor="#5074ae" progress={savingRate} goal={goal.title} />
          <SummaryCard title="تحقيق الهدف" value={Math.round(goalPct)} unit="%" icon="🎯" color="#f5f0ff" iconColor="#7060cc" progress={goalPct} goal={goal.title} />
        </div>

        {/* قسم الرسم الخطي */}
        <div className="balance-section" style={{ marginBottom: 42 }}>
          <div className="section-head" style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:20 }}>
            <h2 className="section-title" style={{ color:'var(--text)', fontSize:22, fontWeight:700 }}>مسار الرصيد الشهري</h2>
            <select
              className="forecast-period-select"
              value={months}
              onChange={e => setMonths(Number(e.target.value))}
            >
              <option value={3}>3 أشهر</option>
              <option value={6}>6 أشهر</option>
              <option value={12}>12 شهر</option>
            </select>
          </div>
          <div className="balance-card" style={{ border:'1px solid var(--border)', borderRadius:24, background:'linear-gradient(145deg,#172f68,#0f2254)', padding:'28px 24px', boxShadow:'0 12px 32px rgba(10,43,79,0.18)' }}>
            <div style={{ marginBottom:16 }}>
              <p style={{ color:'rgba(255,255,255,0.65)', fontSize:14, marginBottom:4 }}>الرصيد المتاح</p>
              <div style={{ display:'flex', alignItems:'baseline', gap:8 }}>
                <span style={{ color:'#ffffff', fontSize:36, fontWeight:700 }}>{formatNumber(Math.abs(remaining))}</span>
                <span style={{ color:'rgba(255,255,255,0.7)', fontSize:18 }}>SAR</span>
              </div>
              <p style={{ color: remaining >= 0 ? '#5dd6cf' : '#f96f78', fontSize:14, marginTop:6 }}>
                {remaining >= 0 ? `↑ فائض شهري بقيمة ${formatNumber(remaining)} SAR` : `↓ عجز شهري بقيمة ${formatNumber(Math.abs(remaining))} SAR`}
              </p>
            </div>
            <div style={{ position:'relative', height:160 }}>
              <canvas ref={lineRef} />
            </div>
          </div>
        </div>

        {/* قسم الإنفاق */}
        <div className="spending-section" style={{ marginBottom: 42 }}>
          <h2 style={{ color:'var(--text)', fontSize:22, fontWeight:700, marginBottom:20 }}>توزيع الإنفاق</h2>
          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:24, background:'var(--bg)', border:'1px solid var(--border)', borderRadius:24, padding:28, boxShadow:'0 8px 24px var(--shadow)' }}>
            <div style={{ position:'relative', height:240 }}>
              <canvas ref={donutRef} />
              <div style={{ position:'absolute', inset:0, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center' }}>
                <span style={{ color:'var(--muted)', fontSize:12 }}>الإجمالي</span>
                <span style={{ color:'var(--text)', fontSize:20, fontWeight:700 }}>{formatNumber(cats.total)}</span>
              </div>
            </div>
            <div style={{ display:'flex', flexDirection:'column', gap:14, justifyContent:'center' }}>
              {[
                { label:'الاحتياجات', pct: cats.needsPercentage, color:'#173c7e' },
                { label:'الكماليات', pct: cats.luxuryPercentage, color:'#8176df' },
                { label:'الالتزامات', pct: cats.commitmentsPercentage, color:'#d9dadd' },
                { label:'النمو', pct: cats.growthPercentage, color:'#15b7aa' },
              ].map(item => (
                <div key={item.label}>
                  <div style={{ display:'flex', justifyContent:'space-between', marginBottom:5 }}>
                    <span style={{ color:'var(--muted)', fontSize:14 }}>{item.label}</span>
                    <span style={{ color:'var(--text)', fontSize:14, fontWeight:700 }}>{formatPercent(item.pct)}%</span>
                  </div>
                  <div style={{ height:6, borderRadius:4, background:'var(--border)', overflow:'hidden' }}>
                    <div style={{ height:'100%', width:`${item.pct}%`, borderRadius:4, background:item.color, transition:'width 1s ease' }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* زر التنبؤ المالي */}
        <button className="primary-button" onClick={onPrediction} style={{ gap:12 }}>
          <span>🔮 التنبؤ المالي</span>
        </button>
      </div>
    </div>
  );
}

function SummaryCard({ title, value, unit, icon, color, iconColor, progress, goal }: {
  title: string; value: string | number; unit: string; icon: string;
  color: string; iconColor: string; progress?: number; goal?: string;
}) {
  return (
    <div className="summary-card" style={{ background:'var(--bg)', border:'1px solid var(--border)', borderRadius:22, padding:'22px 20px', boxShadow:'0 8px 20px var(--shadow)' }}>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', marginBottom:14 }}>
        <span style={{ fontSize:28 }}>{icon}</span>
        <span style={{ background:color, color:iconColor, borderRadius:8, padding:'3px 10px', fontSize:13, fontWeight:700 }}>{unit}</span>
      </div>
      <p style={{ color:'var(--muted)', fontSize:13, marginBottom:6 }}>{title}</p>
      <p style={{ color:'var(--text)', fontSize:28, fontWeight:700 }}>{value}</p>
      {progress !== undefined && (
        <div style={{ marginTop:10 }}>
          <div style={{ height:5, borderRadius:3, background:'var(--border)', overflow:'hidden' }}>
            <div style={{ height:'100%', width:`${Math.min(progress,100)}%`, background:iconColor, borderRadius:3, transition:'width 1s ease' }} />
          </div>
          {goal && <p style={{ color:'var(--muted)', fontSize:12, marginTop:5 }}>{goal}</p>}
        </div>
      )}
    </div>
  );
}
