// src/pages/Dashboard.tsx
import { useAuth } from '../context/AuthContext'
import { mockPatients } from '../utils/mockData'
import { format } from 'date-fns'

const stats = [
  { label: 'Total Patients', value: 248, change: '+12', up: true, icon: '👥', color: 'var(--accent)' },
  { label: 'Critical Cases', value: 14, change: '+2', up: false, icon: '🚨', color: 'var(--danger)' },
  { label: 'Discharges Today', value: 7, change: '+3', up: true, icon: '✅', color: 'var(--success)' },
  { label: 'Avg Recovery Days', value: '8.4', change: '-0.6', up: true, icon: '📈', color: 'var(--warning)' },
]

const statusColor: Record<string, string> = {
  Critical: 'var(--danger)',
  Stable: 'var(--success)',
  Recovering: 'var(--info)',
  Discharged: 'var(--discharged)',
}

const statusBg: Record<string, string> = {
  Critical: 'var(--danger-dim)',
  Stable: 'var(--success-dim)',
  Recovering: 'rgba(96,165,250,0.12)',
  Discharged: 'rgba(148,163,184,0.1)',
}

export default function Dashboard() {
  const { user } = useAuth()
  const displayName = user?.email?.split('@')[0]?.replace('.', ' ') ?? 'Doctor'
  const recentPatients = mockPatients.slice(0, 5)
  const criticalPatients = mockPatients.filter(p => p.status === 'Critical')

  return (
    <div style={s.root} className="animate-in">
      {/* Header */}
      <div style={s.pageHeader}>
        <div>
          <h1 style={s.greeting}>
            Good {getGreeting()}, <em style={s.name}>Dr. {displayName}</em>
          </h1>
          <p style={s.date}>{format(new Date(), 'EEEE, MMMM d, yyyy')} · Morning Rounds</p>
        </div>
        <div style={s.headerActions}>
          <div style={s.statusIndicator}>
            <span style={s.pulsingDot} />
            System Operational
          </div>
        </div>
      </div>

      {/* Stats grid */}
      <div style={s.statsGrid}>
        {stats.map((stat, i) => (
          <div key={stat.label} style={{...s.statCard, animationDelay: `${i * 0.06}s`}} className="animate-in">
            <div style={s.statTop}>
              <span style={s.statLabel}>{stat.label}</span>
              <span style={s.statIcon}>{stat.icon}</span>
            </div>
            <div style={s.statValue}>{stat.value}</div>
            <div style={{...s.statChange, color: stat.up ? 'var(--success)' : 'var(--danger)'}}>
              {stat.change} vs last week
            </div>
            <div style={{...s.statBar, background: stat.color + '22'}}>
              <div style={{
                height: '3px', borderRadius: '2px', background: stat.color,
                width: `${Math.min((Number(stat.value) / 300) * 100, 100)}%`,
                transition: 'width 1s ease',
              }} />
            </div>
          </div>
        ))}
      </div>

      {/* Two column layout */}
      <div style={s.twoCol}>
        {/* Critical patients */}
        <div style={s.card}>
          <div style={s.cardHeader}>
            <h2 style={s.cardTitle}>
              <span style={{color: 'var(--danger)', marginRight: '8px'}}>⚠</span>
              Critical Patients
            </h2>
            <span style={s.count}>{criticalPatients.length} patients</span>
          </div>
          <div style={s.patientList}>
            {criticalPatients.map(p => (
              <div key={p.id} style={s.criticalRow}>
                <div style={{...s.patAvatar, background: 'linear-gradient(135deg, #ef4444, #dc2626)'}}>{p.avatar}</div>
                <div style={s.patInfo}>
                  <span style={s.patName}>{p.name}</span>
                  <span style={s.patMeta}>{p.condition} · {p.ward}</span>
                </div>
                <div style={s.vitalsChip}>
                  <span style={{color: 'var(--danger)'}}>HR: {p.vitals.heartRate}</span>
                  <span style={{color: 'var(--text-muted)', margin: '0 4px'}}>|</span>
                  <span style={{color: 'var(--warning)'}}>O₂: {p.vitals.oxygen}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent activity */}
        <div style={s.card}>
          <div style={s.cardHeader}>
            <h2 style={s.cardTitle}>Recent Admissions</h2>
            <span style={s.count}>Today</span>
          </div>
          <div style={s.patientList}>
            {recentPatients.map(p => (
              <div key={p.id} style={s.patientRow}>
                <div style={{
                  ...s.patAvatar,
                  background: `linear-gradient(135deg, hsl(${p.id.split('').reduce((a, c) => a + c.charCodeAt(0), 0) % 360}, 60%, 45%), hsl(${(p.id.split('').reduce((a, c) => a + c.charCodeAt(0), 0) + 60) % 360}, 50%, 35%))`
                }}>{p.avatar}</div>
                <div style={s.patInfo}>
                  <span style={s.patName}>{p.name}</span>
                  <span style={s.patMeta}>{p.condition}</span>
                </div>
                <div style={{
                  ...s.statusPill,
                  background: statusBg[p.status],
                  color: statusColor[p.status],
                }}>
                  {p.status}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Ward occupancy */}
      <div style={s.card}>
        <div style={s.cardHeader}>
          <h2 style={s.cardTitle}>Ward Occupancy</h2>
          <span style={s.count}>Live</span>
        </div>
        <div style={s.wardGrid}>
          {[
            { name: 'ICU', pct: 87, color: 'var(--danger)' },
            { name: 'Ward A', pct: 72, color: 'var(--warning)' },
            { name: 'Ward B', pct: 65, color: 'var(--accent)' },
            { name: 'Ward C', pct: 58, color: 'var(--success)' },
            { name: 'Orthopedics', pct: 79, color: '#a78bfa' },
            { name: 'Nephrology', pct: 91, color: 'var(--danger)' },
            { name: 'Pulmonology', pct: 62, color: 'var(--info)' },
            { name: 'Surgery', pct: 45, color: 'var(--success)' },
          ].map(ward => (
            <div key={ward.name} style={s.wardItem}>
              <div style={s.wardMeta}>
                <span style={s.wardName}>{ward.name}</span>
                <span style={{color: ward.pct > 80 ? 'var(--danger)' : 'var(--text-secondary)', fontSize: '13px', fontFamily: 'var(--font-mono)'}}>{ward.pct}%</span>
              </div>
              <div style={s.wardTrack}>
                <div style={{
                  height: '100%', borderRadius: '3px',
                  background: ward.color,
                  width: `${ward.pct}%`,
                  transition: 'width 1.2s ease',
                  opacity: 0.85,
                }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function getGreeting() {
  const h = new Date().getHours()
  if (h < 12) return 'morning'
  if (h < 17) return 'afternoon'
  return 'evening'
}

const s: Record<string, React.CSSProperties> = {
  root: { display: 'flex', flexDirection: 'column', gap: '24px', maxWidth: '1200px' },
  pageHeader: {
    display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between',
    flexWrap: 'wrap', gap: '16px',
  },
  greeting: { fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 400, letterSpacing: '-0.02em', marginBottom: '6px' },
  name: { fontStyle: 'italic', color: 'var(--accent)', textTransform: 'capitalize' },
  date: { fontSize: '13px', color: 'var(--text-muted)' },
  headerActions: { display: 'flex', gap: '12px', alignItems: 'center' },
  statusIndicator: {
    display: 'flex', alignItems: 'center', gap: '8px',
    fontSize: '12px', color: 'var(--success)',
    background: 'var(--success-dim)', border: '1px solid rgba(52,211,153,0.2)',
    borderRadius: '20px', padding: '6px 12px',
  },
  pulsingDot: {
    display: 'inline-block', width: '7px', height: '7px',
    borderRadius: '50%', background: 'var(--success)',
    animation: 'pulse-dot 2s ease infinite',
  },
  statsGrid: {
    display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: '16px',
  },
  statCard: {
    background: 'var(--bg-surface)', border: '1px solid var(--border)',
    borderRadius: 'var(--radius)', padding: '20px',
    display: 'flex', flexDirection: 'column', gap: '8px',
  },
  statTop: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  statLabel: { fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' },
  statIcon: { fontSize: '18px' },
  statValue: { fontSize: '36px', fontFamily: 'var(--font-mono)', fontWeight: 500, color: 'var(--text-primary)' },
  statChange: { fontSize: '12px' },
  statBar: { height: '3px', borderRadius: '2px', overflow: 'hidden' },
  twoCol: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' },
  card: {
    background: 'var(--bg-surface)', border: '1px solid var(--border)',
    borderRadius: 'var(--radius)', padding: '20px',
  },
  cardHeader: {
    display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px',
  },
  cardTitle: { fontFamily: 'var(--font-display)', fontSize: '17px', fontWeight: 400 },
  count: { fontSize: '11px', color: 'var(--text-muted)', background: 'var(--bg-elevated)', padding: '3px 8px', borderRadius: '4px' },
  patientList: { display: 'flex', flexDirection: 'column', gap: '2px' },
  patientRow: {
    display: 'flex', alignItems: 'center', gap: '12px',
    padding: '10px 8px', borderRadius: 'var(--radius-sm)', transition: 'background 0.15s',
  },
  criticalRow: {
    display: 'flex', alignItems: 'center', gap: '12px',
    padding: '10px 8px', borderRadius: 'var(--radius-sm)',
    background: 'rgba(239,68,68,0.05)', border: '1px solid rgba(239,68,68,0.1)',
    marginBottom: '6px',
  },
  patAvatar: {
    width: '34px', height: '34px', borderRadius: '50%', flexShrink: 0,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: '11px', fontWeight: 600, color: '#fff',
  },
  patInfo: { flex: 1, display: 'flex', flexDirection: 'column', gap: '2px' },
  patName: { fontSize: '13.5px', fontWeight: 500 },
  patMeta: { fontSize: '11.5px', color: 'var(--text-muted)' },
  statusPill: {
    fontSize: '11px', fontWeight: 500, padding: '3px 9px',
    borderRadius: '20px', flexShrink: 0,
  },
  vitalsChip: {
    fontSize: '11px', fontFamily: 'var(--font-mono)',
    background: 'var(--bg-elevated)', padding: '4px 8px', borderRadius: '4px',
    flexShrink: 0,
  },
  wardGrid: { display: 'flex', flexDirection: 'column', gap: '12px' },
  wardItem: { display: 'flex', flexDirection: 'column', gap: '5px' },
  wardMeta: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  wardName: { fontSize: '12.5px', color: 'var(--text-secondary)' },
  wardTrack: {
    height: '6px', background: 'var(--bg-elevated)',
    borderRadius: '3px', overflow: 'hidden',
  },
}
