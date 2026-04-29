// src/pages/Patients.tsx
import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { mockPatients } from '../utils/mockData'
import type { Patient } from '../types'

const statusColor: Record<string, string> = {
  Critical: 'var(--danger)', Stable: 'var(--success)',
  Recovering: 'var(--info)', Discharged: 'var(--discharged)',
}
const statusBg: Record<string, string> = {
  Critical: 'var(--danger-dim)', Stable: 'var(--success-dim)',
  Recovering: 'rgba(96,165,250,0.12)', Discharged: 'rgba(148,163,184,0.1)',
}

const avatarColors = [
  'linear-gradient(135deg,#3b9eff,#6366f1)',
  'linear-gradient(135deg,#34d399,#0891b2)',
  'linear-gradient(135deg,#f97316,#dc2626)',
  'linear-gradient(135deg,#a78bfa,#7c3aed)',
  'linear-gradient(135deg,#fbbf24,#d97706)',
  'linear-gradient(135deg,#60a5fa,#3b82f6)',
]

function getAvatarColor(id: string) {
  const i = parseInt(id.replace('P-', '')) % avatarColors.length
  return avatarColors[i] ?? avatarColors[0]
}

export default function Patients() {
  const [view, setView] = useState<'grid' | 'list'>('grid')
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('All')
  const [sortBy, setSortBy] = useState<'name' | 'status' | 'admittedDate'>('name')
  const navigate = useNavigate()

  const filtered = useMemo(() => {
    return mockPatients
      .filter(p => {
        const matchSearch = search === '' || p.name.toLowerCase().includes(search.toLowerCase()) ||
          p.condition.toLowerCase().includes(search.toLowerCase()) || p.id.toLowerCase().includes(search.toLowerCase())
        const matchStatus = statusFilter === 'All' || p.status === statusFilter
        return matchSearch && matchStatus
      })
      .sort((a, b) => {
        if (sortBy === 'name') return a.name.localeCompare(b.name)
        if (sortBy === 'status') return a.status.localeCompare(b.status)
        return b.admittedDate.localeCompare(a.admittedDate)
      })
  }, [search, statusFilter, sortBy])

  return (
    <div style={s.root} className="animate-in">
      {/* Header */}
      <div style={s.pageHeader}>
        <div>
          <h1 style={s.title}>Patient Registry</h1>
          <p style={s.subtitle}>{mockPatients.length} total patients · {mockPatients.filter(p => p.status === 'Critical').length} critical</p>
        </div>
        <div style={s.viewToggle}>
          <button
            style={{...s.toggleBtn, ...(view === 'grid' ? s.toggleActive : {})}}
            onClick={() => setView('grid')}
            title="Grid View"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/>
              <rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>
            </svg>
            Grid
          </button>
          <button
            style={{...s.toggleBtn, ...(view === 'list' ? s.toggleActive : {})}}
            onClick={() => setView('list')}
            title="List View"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/>
              <line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/>
              <line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/>
            </svg>
            List
          </button>
        </div>
      </div>

      {/* Filters */}
      <div style={s.filterRow}>
        <div style={s.searchWrap}>
          <svg style={s.searchIcon} width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
          <input
            type="text"
            placeholder="Search patients, conditions, IDs…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={s.searchInput}
          />
        </div>
        <div style={s.filterGroup}>
          {['All', 'Critical', 'Stable', 'Recovering', 'Discharged'].map(status => (
            <button
              key={status}
              style={{
                ...s.filterBtn,
                ...(statusFilter === status ? {
                  background: status === 'All' ? 'var(--accent-dim)' : statusBg[status] || 'var(--accent-dim)',
                  color: status === 'All' ? 'var(--accent)' : statusColor[status] || 'var(--accent)',
                  borderColor: status === 'All' ? 'rgba(59,158,255,0.3)' : statusColor[status] + '44',
                } : {})
              }}
              onClick={() => setStatusFilter(status)}
            >
              {status}
            </button>
          ))}
        </div>
        <select
          value={sortBy}
          onChange={e => setSortBy(e.target.value as typeof sortBy)}
          style={s.sortSelect}
        >
          <option value="name">Sort: Name</option>
          <option value="status">Sort: Status</option>
          <option value="admittedDate">Sort: Admission Date</option>
        </select>
      </div>

      <div style={s.resultCount}>{filtered.length} patients found</div>

      {view === 'grid' ? (
        <div style={s.grid}>
          {filtered.map((p, i) => (
            <PatientCard key={p.id} patient={p} onClick={() => navigate(`/patients/${p.id}`)} delay={i * 0.04} />
          ))}
        </div>
      ) : (
        <div style={s.listContainer}>
          <div style={s.listHeader}>
            <span style={{flex: 2}}>Patient</span>
            <span style={{flex: 2}}>Condition</span>
            <span style={{flex: 1}}>Ward</span>
            <span style={{flex: 1}}>Status</span>
            <span style={{flex: 1.5}}>Doctor</span>
            <span style={{flex: 1}}>Admitted</span>
          </div>
          {filtered.map((p, i) => (
            <PatientRow key={p.id} patient={p} onClick={() => navigate(`/patients/${p.id}`)} delay={i * 0.03} />
          ))}
        </div>
      )}

      {filtered.length === 0 && (
        <div style={s.empty}>
          <div style={s.emptyIcon}>🔍</div>
          <div style={s.emptyText}>No patients match your search</div>
          <button style={s.emptyBtn} onClick={() => { setSearch(''); setStatusFilter('All') }}>Clear filters</button>
        </div>
      )}
    </div>
  )
}

function PatientCard({ patient: p, onClick, delay }: { patient: Patient; onClick: () => void; delay: number }) {
  return (
    <div
      style={{...s.card, animationDelay: `${delay}s`}}
      className="animate-in"
      onClick={onClick}
    >
      <div style={s.cardTop}>
        <div style={{...s.cardAvatar, background: getAvatarColor(p.id)}}>{p.avatar}</div>
        <div style={{
          ...s.cardStatus,
          background: statusBg[p.status],
          color: statusColor[p.status],
        }}>
          {p.status === 'Critical' && <span style={{animation: 'pulse-dot 1.5s ease infinite', marginRight: '4px', fontSize: '8px'}}>●</span>}
          {p.status}
        </div>
      </div>
      <div style={s.cardName}>{p.name}</div>
      <div style={s.cardMeta}>{p.age}y · {p.gender} · {p.bloodType}</div>
      <div style={s.cardCondition}>{p.condition}</div>
      <div style={s.cardDivider} />
      <div style={s.cardDetails}>
        <div style={s.cardDetail}>
          <span style={s.detailLabel}>Ward</span>
          <span style={s.detailValue}>{p.ward}</span>
        </div>
        <div style={s.cardDetail}>
          <span style={s.detailLabel}>Doctor</span>
          <span style={{...s.detailValue, fontSize: '11px'}}>{p.doctor.replace('Dr. ', '')}</span>
        </div>
      </div>
      <div style={s.vitalsRow}>
        <span style={s.vitalChip}>HR {p.vitals.heartRate}</span>
        <span style={s.vitalChip}>{p.vitals.bloodPressure}</span>
        <span style={s.vitalChip}>O₂ {p.vitals.oxygen}%</span>
      </div>
    </div>
  )
}

function PatientRow({ patient: p, onClick, delay }: { patient: Patient; onClick: () => void; delay: number }) {
  return (
    <div
      style={{...s.listRow, animationDelay: `${delay}s`}}
      className="animate-in"
      onClick={onClick}
    >
      <div style={{flex: 2, display: 'flex', alignItems: 'center', gap: '10px'}}>
        <div style={{...s.rowAvatar, background: getAvatarColor(p.id)}}>{p.avatar}</div>
        <div>
          <div style={s.rowName}>{p.name}</div>
          <div style={s.rowMeta}>{p.id} · {p.age}y {p.gender}</div>
        </div>
      </div>
      <div style={{flex: 2}}>
        <div style={s.rowCondition}>{p.condition}</div>
        <div style={s.rowMeta}>{p.bloodType}</div>
      </div>
      <div style={{flex: 1, fontSize: '13px', color: 'var(--text-secondary)'}}>{p.ward}</div>
      <div style={{flex: 1}}>
        <span style={{
          ...s.rowStatus,
          background: statusBg[p.status],
          color: statusColor[p.status],
        }}>
          {p.status}
        </span>
      </div>
      <div style={{flex: 1.5, fontSize: '12px', color: 'var(--text-muted)'}}>{p.doctor}</div>
      <div style={{flex: 1, fontSize: '12px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)'}}>{p.admittedDate}</div>
    </div>
  )
}

const s: Record<string, React.CSSProperties> = {
  root: { display: 'flex', flexDirection: 'column', gap: '18px', maxWidth: '1400px' },
  pageHeader: { display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '16px', flexWrap: 'wrap' },
  title: { fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 400, letterSpacing: '-0.02em', marginBottom: '4px' },
  subtitle: { fontSize: '13px', color: 'var(--text-muted)' },
  viewToggle: {
    display: 'flex', background: 'var(--bg-surface)',
    border: '1px solid var(--border)', borderRadius: '8px', padding: '3px',
  },
  toggleBtn: {
    display: 'flex', alignItems: 'center', gap: '6px',
    padding: '7px 14px', borderRadius: '6px', border: 'none',
    background: 'none', color: 'var(--text-muted)',
    fontSize: '13px', cursor: 'pointer', fontFamily: 'var(--font-body)',
    transition: 'all 0.15s',
  },
  toggleActive: { background: 'var(--accent-dim)', color: 'var(--accent)' },
  filterRow: { display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'center' },
  searchWrap: {
    position: 'relative', display: 'flex', alignItems: 'center', flex: 1, minWidth: '220px',
  },
  searchIcon: { position: 'absolute', left: '12px', color: 'var(--text-muted)', pointerEvents: 'none' },
  searchInput: {
    width: '100%', background: 'var(--bg-surface)', border: '1px solid var(--border)',
    borderRadius: '8px', padding: '9px 14px 9px 36px',
    color: 'var(--text-primary)', fontSize: '13.5px', outline: 'none',
    fontFamily: 'var(--font-body)',
  },
  filterGroup: { display: 'flex', gap: '4px', flexWrap: 'wrap' },
  filterBtn: {
    padding: '7px 12px', borderRadius: '6px',
    border: '1px solid var(--border)', background: 'none',
    color: 'var(--text-muted)', fontSize: '12px', cursor: 'pointer',
    fontFamily: 'var(--font-body)', transition: 'all 0.15s',
  },
  sortSelect: {
    background: 'var(--bg-surface)', border: '1px solid var(--border)',
    borderRadius: '8px', padding: '8px 12px',
    color: 'var(--text-secondary)', fontSize: '12.5px',
    fontFamily: 'var(--font-body)', outline: 'none', cursor: 'pointer',
  },
  resultCount: { fontSize: '12px', color: 'var(--text-muted)' },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
    gap: '14px',
  },
  card: {
    background: 'var(--bg-surface)', border: '1px solid var(--border)',
    borderRadius: 'var(--radius)', padding: '18px', cursor: 'pointer',
    transition: 'border-color 0.2s, box-shadow 0.2s, transform 0.15s',
    display: 'flex', flexDirection: 'column', gap: '10px',
  },
  cardTop: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  cardAvatar: {
    width: '44px', height: '44px', borderRadius: '50%',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: '13px', fontWeight: 600, color: '#fff',
  },
  cardStatus: {
    fontSize: '11px', fontWeight: 500, padding: '3px 10px',
    borderRadius: '20px', display: 'flex', alignItems: 'center',
  },
  cardName: { fontSize: '15px', fontWeight: 500, color: 'var(--text-primary)' },
  cardMeta: { fontSize: '12px', color: 'var(--text-muted)' },
  cardCondition: { fontSize: '13px', color: 'var(--text-secondary)' },
  cardDivider: { height: '1px', background: 'var(--border)' },
  cardDetails: { display: 'flex', gap: '16px' },
  cardDetail: { display: 'flex', flexDirection: 'column', gap: '2px' },
  detailLabel: { fontSize: '10px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em' },
  detailValue: { fontSize: '12px', color: 'var(--text-secondary)', fontWeight: 500 },
  vitalsRow: { display: 'flex', gap: '4px', flexWrap: 'wrap' },
  vitalChip: {
    fontSize: '10.5px', fontFamily: 'var(--font-mono)',
    background: 'var(--bg-elevated)', color: 'var(--text-muted)',
    padding: '2px 7px', borderRadius: '4px',
  },
  listContainer: {
    background: 'var(--bg-surface)', border: '1px solid var(--border)',
    borderRadius: 'var(--radius)', overflow: 'hidden',
  },
  listHeader: {
    display: 'flex', padding: '12px 16px',
    background: 'var(--bg-elevated)', borderBottom: '1px solid var(--border)',
    fontSize: '11px', fontWeight: 600, color: 'var(--text-muted)',
    textTransform: 'uppercase', letterSpacing: '0.06em',
    gap: '8px',
  },
  listRow: {
    display: 'flex', alignItems: 'center', padding: '12px 16px',
    borderBottom: '1px solid var(--border)', cursor: 'pointer',
    transition: 'background 0.15s', gap: '8px',
  },
  rowAvatar: {
    width: '32px', height: '32px', borderRadius: '50%',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: '11px', fontWeight: 600, color: '#fff', flexShrink: 0,
  },
  rowName: { fontSize: '13.5px', fontWeight: 500, marginBottom: '2px' },
  rowMeta: { fontSize: '11px', color: 'var(--text-muted)' },
  rowCondition: { fontSize: '13px', color: 'var(--text-secondary)', marginBottom: '2px' },
  rowStatus: {
    fontSize: '11px', fontWeight: 500, padding: '2px 8px', borderRadius: '20px',
  },
  empty: {
    display: 'flex', flexDirection: 'column', alignItems: 'center',
    padding: '64px 24px', gap: '12px',
  },
  emptyIcon: { fontSize: '36px' },
  emptyText: { fontSize: '15px', color: 'var(--text-secondary)' },
  emptyBtn: {
    background: 'var(--accent-dim)', color: 'var(--accent)',
    border: '1px solid rgba(59,158,255,0.2)',
    borderRadius: '6px', padding: '8px 16px', cursor: 'pointer',
    fontSize: '13px', fontFamily: 'var(--font-body)',
  },
}
