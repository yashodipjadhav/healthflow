// src/pages/PatientDetail.tsx
import { useParams, useNavigate } from 'react-router-dom'
import { mockPatients } from '../utils/mockData'

const statusColor: Record<string, string> = {
  Critical: 'var(--danger)', Stable: 'var(--success)',
  Recovering: 'var(--info)', Discharged: 'var(--discharged)',
}
const statusBg: Record<string, string> = {
  Critical: 'var(--danger-dim)', Stable: 'var(--success-dim)',
  Recovering: 'rgba(96,165,250,0.12)', Discharged: 'rgba(148,163,184,0.1)',
}

export default function PatientDetail() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const patient = mockPatients.find(p => p.id === id)

  if (!patient) {
    return (
      <div style={{ textAlign: 'center', padding: '80px 24px' }}>
        <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔍</div>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '24px', marginBottom: '8px' }}>Patient Not Found</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '24px' }}>No patient with ID {id}</p>
        <button style={s.backBtn} onClick={() => navigate('/patients')}>← Back to Patients</button>
      </div>
    )
  }

  const p = patient
  const isVitalCritical = (type: string, val: number) => {
    if (type === 'hr') return val > 100 || val < 50
    if (type === 'o2') return val < 95
    if (type === 'temp') return val > 38.5 || val < 36
    return false
  }

  return (
    <div style={s.root} className="animate-in">
      {/* Breadcrumb */}
      <div style={s.breadcrumb}>
        <button style={s.breadLink} onClick={() => navigate('/patients')}>Patients</button>
        <span style={s.breadSep}>›</span>
        <span style={s.breadCurrent}>{p.name}</span>
      </div>

      {/* Profile header */}
      <div style={s.profileCard}>
        <div style={s.profileLeft}>
          <div style={s.bigAvatar}>{p.avatar}</div>
          <div style={s.profileInfo}>
            <div style={s.profileName}>{p.name}</div>
            <div style={s.profileMeta}>
              {p.id} · {p.age} years · {p.gender} · Blood type: <strong style={{ color: 'var(--accent)' }}>{p.bloodType}</strong>
            </div>
            <div style={{ display: 'flex', gap: '8px', marginTop: '10px', flexWrap: 'wrap' }}>
              <span style={{
                ...s.statusPill,
                background: statusBg[p.status],
                color: statusColor[p.status],
              }}>
                {p.status === 'Critical' && '⚠ '}{p.status}
              </span>
              <span style={s.wardPill}>{p.ward}</span>
              <span style={s.wardPill}>{p.doctor}</span>
            </div>
          </div>
        </div>
        <div style={s.profileActions}>
          <button style={s.actionBtn}>📋 View Chart</button>
          <button style={{...s.actionBtn, ...s.actionBtnPrimary}}>+ Add Note</button>
        </div>
      </div>

      {/* Vitals strip */}
      <div style={s.vitalsStrip}>
        {[
          { label: 'Heart Rate', value: p.vitals.heartRate, unit: 'BPM', type: 'hr', icon: '♥', normal: '60–100' },
          { label: 'Blood Pressure', value: p.vitals.bloodPressure, unit: 'mmHg', type: 'bp', icon: '🩸', normal: '<130/80' },
          { label: 'Temperature', value: p.vitals.temperature, unit: '°C', type: 'temp', icon: '🌡', normal: '36–37.5' },
          { label: 'Oxygen Sat.', value: p.vitals.oxygen, unit: '%', type: 'o2', icon: '💨', normal: '>95%' },
        ].map(v => {
          const crit = typeof v.value === 'number' ? isVitalCritical(v.type, v.value) : false
          return (
            <div key={v.label} style={{
              ...s.vitalCard,
              ...(crit ? { borderColor: 'rgba(239,68,68,0.3)', background: 'rgba(239,68,68,0.05)' } : {})
            }}>
              <div style={s.vitalIcon}>{v.icon}</div>
              <div style={s.vitalLabel}>{v.label}</div>
              <div style={{...s.vitalValue, color: crit ? 'var(--danger)' : 'var(--text-primary)', animation: crit ? 'heartbeat 2s ease infinite' : 'none'}}>
                {v.value}
                <span style={s.vitalUnit}> {v.unit}</span>
              </div>
              <div style={s.vitalNormal}>Normal: {v.normal}</div>
            </div>
          )
        })}
      </div>

      {/* Detail sections */}
      <div style={s.detailGrid}>
        {/* Patient Info */}
        <div style={s.sectionCard}>
          <h3 style={s.sectionTitle}>Patient Information</h3>
          <div style={s.infoGrid}>
            {[
              { label: 'Condition', value: p.condition },
              { label: 'Admitted', value: p.admittedDate },
              { label: 'Last Visit', value: p.lastVisit },
              { label: 'Next Appointment', value: p.nextAppointment },
              { label: 'Insurance', value: p.insurance },
              { label: 'Phone', value: p.phone },
              { label: 'Email', value: p.email },
              { label: 'Attending Physician', value: p.doctor },
            ].map(item => (
              <div key={item.label} style={s.infoItem}>
                <span style={s.infoLabel}>{item.label}</span>
                <span style={s.infoValue}>{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Allergies */}
          <div style={s.sectionCard}>
            <h3 style={s.sectionTitle}>
              <span style={{ color: 'var(--warning)', marginRight: '6px' }}>⚠</span>
              Allergies
            </h3>
            {p.allergies.length === 0 ? (
              <div style={s.emptySection}>No known allergies</div>
            ) : (
              <div style={s.tagList}>
                {p.allergies.map(a => (
                  <span key={a} style={s.allergyTag}>{a}</span>
                ))}
              </div>
            )}
          </div>

          {/* Medications */}
          <div style={s.sectionCard}>
            <h3 style={s.sectionTitle}>Current Medications</h3>
            <div style={s.medList}>
              {p.medications.map((med, i) => (
                <div key={med} style={s.medItem}>
                  <div style={{...s.medNum, background: `hsl(${210 + i * 40}, 70%, 40%)`}}>
                    {(i + 1).toString().padStart(2, '0')}
                  </div>
                  <span style={s.medName}>{med}</span>
                  <span style={s.medDose}>Active</span>
                </div>
              ))}
            </div>
          </div>

          {/* Timeline */}
          <div style={s.sectionCard}>
            <h3 style={s.sectionTitle}>Care Timeline</h3>
            <div style={s.timeline}>
              {[
                { date: p.admittedDate, event: 'Admitted', type: 'info' },
                { date: p.lastVisit, event: 'Last physician visit', type: 'success' },
                { date: p.nextAppointment, event: 'Next scheduled appointment', type: 'warning' },
              ].map((item, i) => (
                <div key={i} style={s.timelineItem}>
                  <div style={{
                    ...s.timelineDot,
                    background: item.type === 'info' ? 'var(--accent)' : item.type === 'success' ? 'var(--success)' : 'var(--warning)'
                  }} />
                  <div>
                    <div style={s.timelineDate}>{item.date}</div>
                    <div style={s.timelineEvent}>{item.event}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

const s: Record<string, React.CSSProperties> = {
  root: { display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '1100px' },
  breadcrumb: { display: 'flex', alignItems: 'center', gap: '8px' },
  breadLink: {
    background: 'none', border: 'none', color: 'var(--accent)',
    fontSize: '13px', cursor: 'pointer', fontFamily: 'var(--font-body)',
    padding: 0,
  },
  breadSep: { color: 'var(--text-muted)', fontSize: '14px' },
  breadCurrent: { fontSize: '13px', color: 'var(--text-secondary)' },
  profileCard: {
    background: 'var(--bg-surface)', border: '1px solid var(--border)',
    borderRadius: 'var(--radius-lg)', padding: '24px 28px',
    display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
    flexWrap: 'wrap', gap: '16px',
  },
  profileLeft: { display: 'flex', alignItems: 'flex-start', gap: '20px' },
  bigAvatar: {
    width: '72px', height: '72px', borderRadius: '50%', flexShrink: 0,
    background: 'linear-gradient(135deg, #3b9eff, #6366f1)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: '20px', fontWeight: 600, color: '#fff',
    boxShadow: '0 0 0 4px rgba(59,158,255,0.15)',
  },
  profileInfo: {},
  profileName: { fontFamily: 'var(--font-display)', fontSize: '26px', fontWeight: 400, letterSpacing: '-0.01em', marginBottom: '4px' },
  profileMeta: { fontSize: '13px', color: 'var(--text-muted)' },
  statusPill: { display: 'inline-block', fontSize: '12px', fontWeight: 500, padding: '4px 12px', borderRadius: '20px' },
  wardPill: {
    display: 'inline-block', fontSize: '12px', padding: '4px 12px', borderRadius: '20px',
    background: 'var(--bg-elevated)', color: 'var(--text-secondary)',
  },
  profileActions: { display: 'flex', gap: '10px', flexWrap: 'wrap' },
  actionBtn: {
    background: 'var(--bg-elevated)', border: '1px solid var(--border)',
    borderRadius: '8px', padding: '9px 16px', fontSize: '13px',
    color: 'var(--text-secondary)', cursor: 'pointer', fontFamily: 'var(--font-body)',
    transition: 'all 0.15s',
  },
  actionBtnPrimary: {
    background: 'var(--accent-dim)', color: 'var(--accent)',
    borderColor: 'rgba(59,158,255,0.25)',
  },
  vitalsStrip: {
    display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '12px',
  },
  vitalCard: {
    background: 'var(--bg-surface)', border: '1px solid var(--border)',
    borderRadius: 'var(--radius)', padding: '16px 18px',
    transition: 'border-color 0.2s',
  },
  vitalIcon: { fontSize: '20px', marginBottom: '8px' },
  vitalLabel: { fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '4px' },
  vitalValue: { fontSize: '26px', fontFamily: 'var(--font-mono)', fontWeight: 500 },
  vitalUnit: { fontSize: '13px', color: 'var(--text-muted)' },
  vitalNormal: { fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px' },
  detailGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' },
  sectionCard: {
    background: 'var(--bg-surface)', border: '1px solid var(--border)',
    borderRadius: 'var(--radius)', padding: '20px',
  },
  sectionTitle: {
    fontFamily: 'var(--font-display)', fontSize: '16px', fontWeight: 400,
    marginBottom: '14px', paddingBottom: '12px', borderBottom: '1px solid var(--border)',
  },
  infoGrid: { display: 'flex', flexDirection: 'column', gap: '10px' },
  infoItem: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' },
  infoLabel: { fontSize: '12px', color: 'var(--text-muted)', flexShrink: 0 },
  infoValue: { fontSize: '13px', color: 'var(--text-secondary)', textAlign: 'right' },
  emptySection: { fontSize: '13px', color: 'var(--text-muted)', fontStyle: 'italic' },
  tagList: { display: 'flex', gap: '6px', flexWrap: 'wrap' },
  allergyTag: {
    background: 'var(--warning-dim)', color: 'var(--warning)',
    border: '1px solid rgba(251,191,36,0.2)', borderRadius: '4px',
    padding: '4px 10px', fontSize: '12px', fontWeight: 500,
  },
  medList: { display: 'flex', flexDirection: 'column', gap: '8px' },
  medItem: { display: 'flex', alignItems: 'center', gap: '10px' },
  medNum: {
    width: '24px', height: '24px', borderRadius: '6px', flexShrink: 0,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: '10px', fontFamily: 'var(--font-mono)', fontWeight: 600, color: '#fff',
  },
  medName: { flex: 1, fontSize: '13px', color: 'var(--text-primary)' },
  medDose: {
    fontSize: '11px', background: 'var(--success-dim)', color: 'var(--success)',
    padding: '2px 8px', borderRadius: '4px',
  },
  timeline: { display: 'flex', flexDirection: 'column', gap: '0' },
  timelineItem: {
    display: 'flex', gap: '14px', alignItems: 'flex-start', paddingBottom: '14px',
    borderLeft: '1px dashed var(--border)', marginLeft: '6px', paddingLeft: '14px',
    position: 'relative',
  },
  timelineDot: {
    position: 'absolute', left: '-5px', top: '4px',
    width: '9px', height: '9px', borderRadius: '50%', flexShrink: 0,
  },
  timelineDate: { fontSize: '11px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', marginBottom: '2px' },
  timelineEvent: { fontSize: '13px', color: 'var(--text-secondary)' },
  backBtn: {
    background: 'var(--accent-dim)', color: 'var(--accent)',
    border: '1px solid rgba(59,158,255,0.2)', borderRadius: '8px',
    padding: '10px 20px', fontSize: '13px', cursor: 'pointer',
    fontFamily: 'var(--font-body)',
  }
}
