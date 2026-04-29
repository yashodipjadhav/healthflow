// src/pages/Analytics.tsx
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend
} from 'recharts'
import { analyticsData } from '../utils/mockData'

const COLORS = ['#3b9eff', '#34d399', '#fbbf24', '#f87171', '#a78bfa', '#60a5fa']

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ name: string; value: number; color: string }>; label?: string }) => {
  if (!active || !payload?.length) return null
  return (
    <div style={{
      background: 'var(--bg-elevated)', border: '1px solid var(--border)',
      borderRadius: '8px', padding: '10px 14px', boxShadow: 'var(--shadow)',
    }}>
      <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '6px' }}>{label}</div>
      {payload.map((entry) => (
        <div key={entry.name} style={{ fontSize: '13px', color: entry.color, display: 'flex', gap: '8px', alignItems: 'center' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>{entry.value}</span>
          <span style={{ color: 'var(--text-muted)', fontSize: '11px' }}>{entry.name}</span>
        </div>
      ))}
    </div>
  )
}

export default function Analytics() {
  const kpis = [
    { label: 'Patient Satisfaction', value: '94.2%', trend: '↑ 2.1%', up: true },
    { label: 'Bed Utilization', value: '76.8%', trend: '↑ 3.4%', up: true },
    { label: 'Avg Length of Stay', value: '8.4 days', trend: '↓ 0.6d', up: true },
    { label: 'Readmission Rate', value: '4.1%', trend: '↓ 0.8%', up: true },
  ]

  return (
    <div style={s.root} className="animate-in">
      <div style={s.pageHeader}>
        <div>
          <h1 style={s.title}>Analytics</h1>
          <p style={s.subtitle}>Hospital performance metrics · March 2024</p>
        </div>
        <div style={s.controls}>
          {['1W', '1M', '3M', '6M', '1Y'].map((t, i) => (
            <button key={t} style={{...s.timeBtn, ...(i === 2 ? s.timeBtnActive : {})}}>
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* KPI row */}
      <div style={s.kpiGrid}>
        {kpis.map((k, i) => (
          <div key={k.label} style={{...s.kpiCard, animationDelay: `${i * 0.07}s`}} className="animate-in">
            <div style={s.kpiLabel}>{k.label}</div>
            <div style={s.kpiValue}>{k.value}</div>
            <div style={{...s.kpiTrend, color: k.up ? 'var(--success)' : 'var(--danger)'}}>
              {k.trend} from last period
            </div>
          </div>
        ))}
      </div>

      {/* Charts row 1 */}
      <div style={s.chartsRow}>
        {/* Admissions vs Discharges */}
        <div style={{...s.chartCard, flex: 2}}>
          <div style={s.chartHeader}>
            <h3 style={s.chartTitle}>Admissions & Discharges</h3>
            <span style={s.chartBadge}>8-month trend</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={analyticsData.admissions} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="admGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b9eff" stopOpacity={0.25}/>
                  <stop offset="95%" stopColor="#3b9eff" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="disGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#34d399" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#34d399" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="month" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="admissions" stroke="#3b9eff" strokeWidth={2} fill="url(#admGrad)" name="Admissions" />
              <Area type="monotone" dataKey="discharges" stroke="#34d399" strokeWidth={2} fill="url(#disGrad)" name="Discharges" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Condition breakdown */}
        <div style={{...s.chartCard, flex: 1}}>
          <div style={s.chartHeader}>
            <h3 style={s.chartTitle}>Case Mix</h3>
            <span style={s.chartBadge}>By condition</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={analyticsData.conditionBreakdown}
                cx="50%" cy="50%"
                innerRadius={55} outerRadius={85}
                paddingAngle={3}
                dataKey="value"
              >
                {analyticsData.conditionBreakdown.map((_, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend
                iconType="circle" iconSize={8}
                formatter={(value) => <span style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>{value}</span>}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts row 2 */}
      <div style={s.chartsRow}>
        {/* Ward occupancy bar */}
        <div style={{...s.chartCard, flex: 1}}>
          <div style={s.chartHeader}>
            <h3 style={s.chartTitle}>Ward Occupancy %</h3>
            <span style={s.chartBadge}>Current</span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={analyticsData.wardOccupancy} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="name" tick={{ fill: 'var(--text-muted)', fontSize: 10 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} domain={[0, 100]} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="value" radius={[4, 4, 0, 0]} name="Occupancy %">
                {analyticsData.wardOccupancy.map((entry, index) => (
                  <Cell key={index} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Weekly vitals */}
        <div style={{...s.chartCard, flex: 1.5}}>
          <div style={s.chartHeader}>
            <h3 style={s.chartTitle}>Weekly Avg Vitals</h3>
            <span style={s.chartBadge}>All wards</span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={analyticsData.weeklyVitals} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="day" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="avg_hr" stroke="#f87171" strokeWidth={2} dot={false} name="Heart Rate" />
              <Line type="monotone" dataKey="avg_bp" stroke="#fbbf24" strokeWidth={2} dot={false} name="BP Systolic" />
              <Line type="monotone" dataKey="avg_o2" stroke="#34d399" strokeWidth={2} dot={false} name="O₂ Sat" />
              <Legend
                formatter={(v) => <span style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>{v}</span>}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Critical bar */}
      <div style={s.chartCard}>
        <div style={s.chartHeader}>
          <h3 style={s.chartTitle}>Monthly Critical Cases</h3>
          <span style={{...s.chartBadge, background: 'var(--danger-dim)', color: 'var(--danger)'}}>High priority</span>
        </div>
        <ResponsiveContainer width="100%" height={140}>
          <BarChart data={analyticsData.admissions} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis dataKey="month" tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: 'var(--text-muted)', fontSize: 11 }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="critical" fill="#ef4444" radius={[4, 4, 0, 0]} name="Critical Cases" opacity={0.8} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

const s: Record<string, React.CSSProperties> = {
  root: { display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '1200px' },
  pageHeader: {
    display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between',
    flexWrap: 'wrap', gap: '16px',
  },
  title: { fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 400, letterSpacing: '-0.02em', marginBottom: '4px' },
  subtitle: { fontSize: '13px', color: 'var(--text-muted)' },
  controls: { display: 'flex', gap: '4px' },
  timeBtn: {
    background: 'none', border: '1px solid var(--border)',
    color: 'var(--text-muted)', fontSize: '12px', fontWeight: 500,
    padding: '6px 12px', borderRadius: '6px', cursor: 'pointer',
    fontFamily: 'var(--font-body)', transition: 'all 0.15s',
  },
  timeBtnActive: { background: 'var(--accent-dim)', color: 'var(--accent)', borderColor: 'rgba(59,158,255,0.3)' },
  kpiGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '14px' },
  kpiCard: {
    background: 'var(--bg-surface)', border: '1px solid var(--border)',
    borderRadius: 'var(--radius)', padding: '18px',
  },
  kpiLabel: { fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '8px' },
  kpiValue: { fontSize: '28px', fontFamily: 'var(--font-mono)', fontWeight: 500, marginBottom: '6px' },
  kpiTrend: { fontSize: '12px' },
  chartsRow: { display: 'flex', gap: '16px', flexWrap: 'wrap' },
  chartCard: {
    background: 'var(--bg-surface)', border: '1px solid var(--border)',
    borderRadius: 'var(--radius)', padding: '20px', minWidth: '240px',
  },
  chartHeader: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px',
  },
  chartTitle: { fontFamily: 'var(--font-display)', fontSize: '16px', fontWeight: 400 },
  chartBadge: {
    fontSize: '11px', background: 'var(--bg-elevated)',
    color: 'var(--text-muted)', borderRadius: '4px', padding: '2px 8px',
  },
}
