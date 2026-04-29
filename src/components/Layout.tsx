// src/components/Layout.tsx
import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useNotifications } from '../hooks/useNotifications'
import NotificationPanel from './NotificationPanel'

const navItems = [
  { path: '/dashboard', label: 'Dashboard', icon: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/>
      <rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>
    </svg>
  )},
  { path: '/analytics', label: 'Analytics', icon: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
    </svg>
  )},
  { path: '/patients', label: 'Patients', icon: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
      <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
    </svg>
  )},
]

export default function Layout({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth()
  const { unreadCount, notifications, markAsRead, markAllRead, requestPermission, permission } = useNotifications()
  const [notifOpen, setNotifOpen] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    navigate('/login')
  }

  const userInitials = user?.email?.slice(0, 2).toUpperCase() ?? 'DR'
  const displayName = user?.email?.split('@')[0]?.replace('.', ' ') ?? 'Doctor'

  return (
    <div style={s.root}>
      {/* Sidebar */}
      <aside style={{...s.sidebar, transform: sidebarOpen ? 'translateX(0)' : undefined}}>
        <div style={s.sidebarHeader}>
          <div style={s.logoRow}>
            <div style={s.logoIcon}>
              <svg width="22" height="22" viewBox="0 0 28 28" fill="none">
                <rect width="28" height="28" rx="7" fill="rgba(59,158,255,0.18)"/>
                <path d="M8 14h4v-6h4v6h4M14 8v12" stroke="#3b9eff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <span style={s.logoText}>HealthFlow</span>
          </div>
          <span style={s.versionBadge}>v2.4</span>
        </div>

        <nav style={s.nav}>
          <div style={s.navSection}>
            <span style={s.navLabel}>Navigation</span>
            {navItems.map(item => (
              <NavLink key={item.path} to={item.path} style={({ isActive }) => ({
                ...s.navItem,
                ...(isActive ? s.navItemActive : {})
              })} onClick={() => setSidebarOpen(false)}>
                <span style={s.navIcon}>{item.icon}</span>
                {item.label}
              </NavLink>
            ))}
          </div>
          <div style={s.navSection}>
            <span style={s.navLabel}>System</span>
            <button style={s.navItemBtn} onClick={() => {
              if (permission === 'default') requestPermission()
            }}>
              <span style={s.navIcon}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>
                </svg>
              </span>
              Notifications
              {permission === 'granted' && <span style={s.enabledDot} />}
            </button>
          </div>
        </nav>

        {/* User profile */}
        <div style={s.userCard}>
          <div style={s.avatar}>{userInitials}</div>
          <div style={s.userInfo}>
            <span style={s.userName}>Dr. {displayName}</span>
            <span style={s.userRole}>Attending Physician</span>
          </div>
          <button style={s.logoutBtn} onClick={handleLogout} title="Logout">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
              <polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
          </button>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {sidebarOpen && <div style={s.overlay} onClick={() => setSidebarOpen(false)} />}

      {/* Main */}
      <div style={s.main}>
        {/* Topbar */}
        <header style={s.topbar}>
          <button style={s.menuBtn} onClick={() => setSidebarOpen(!sidebarOpen)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
            </svg>
          </button>
          <div style={s.topbarSpacer} />
          <div style={s.topbarActions}>
            <button style={s.notifBtn} onClick={() => setNotifOpen(!notifOpen)}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>
              </svg>
              {unreadCount > 0 && <span style={s.badge}>{unreadCount}</span>}
            </button>
            <div style={s.topAvatar}>{userInitials}</div>
          </div>
        </header>

        <main style={s.content}>
          {children}
        </main>
      </div>

      {notifOpen && (
        <NotificationPanel
          notifications={notifications}
          onMarkRead={markAsRead}
          onMarkAllRead={markAllRead}
          onClose={() => setNotifOpen(false)}
        />
      )}
    </div>
  )
}

const s: Record<string, React.CSSProperties> = {
  root: { display: 'flex', minHeight: '100vh', background: 'var(--bg-base)' },
  sidebar: {
    width: 'var(--sidebar-width)', flexShrink: 0,
    background: 'var(--bg-surface)', borderRight: '1px solid var(--border)',
    display: 'flex', flexDirection: 'column', position: 'sticky', top: 0, height: '100vh',
    zIndex: 100,
    transition: 'transform 0.3s ease',
  },
  sidebarHeader: {
    padding: '20px 16px 16px',
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    borderBottom: '1px solid var(--border)',
  },
  logoRow: { display: 'flex', alignItems: 'center', gap: '10px' },
  logoIcon: {},
  logoText: { fontFamily: 'var(--font-display)', fontSize: '17px', letterSpacing: '-0.01em' },
  versionBadge: {
    fontSize: '10px', background: 'var(--accent-dim)', color: 'var(--accent)',
    border: '1px solid rgba(59,158,255,0.2)', borderRadius: '4px', padding: '2px 6px',
    fontFamily: 'var(--font-mono)',
  },
  nav: { flex: 1, padding: '12px 10px', display: 'flex', flexDirection: 'column', gap: '4px', overflowY: 'auto' },
  navSection: { marginBottom: '8px' },
  navLabel: {
    display: 'block', fontSize: '10px', fontWeight: 600, color: 'var(--text-muted)',
    textTransform: 'uppercase', letterSpacing: '0.08em', padding: '8px 8px 6px',
  },
  navItem: {
    display: 'flex', alignItems: 'center', gap: '10px',
    padding: '9px 10px', borderRadius: 'var(--radius-sm)',
    fontSize: '13.5px', fontWeight: 400, color: 'var(--text-secondary)',
    transition: 'all 0.18s', textDecoration: 'none',
    border: 'none', background: 'none', width: '100%', cursor: 'pointer',
  },
  navItemActive: {
    background: 'var(--accent-dim)', color: 'var(--accent)',
    border: '1px solid rgba(59,158,255,0.15)',
  },
  navItemBtn: {
    display: 'flex', alignItems: 'center', gap: '10px',
    padding: '9px 10px', borderRadius: 'var(--radius-sm)',
    fontSize: '13.5px', color: 'var(--text-secondary)',
    transition: 'all 0.18s', textDecoration: 'none',
    border: 'none', background: 'none', width: '100%', cursor: 'pointer',
    fontFamily: 'var(--font-body)',
  },
  navIcon: { opacity: 0.8, flexShrink: 0, display: 'flex' },
  enabledDot: {
    marginLeft: 'auto', width: '6px', height: '6px',
    borderRadius: '50%', background: 'var(--success)',
    animation: 'pulse-dot 2s ease infinite',
  },
  userCard: {
    padding: '12px 14px', borderTop: '1px solid var(--border)',
    display: 'flex', alignItems: 'center', gap: '10px',
  },
  avatar: {
    width: '34px', height: '34px', borderRadius: '50%', flexShrink: 0,
    background: 'linear-gradient(135deg, #3b9eff, #6366f1)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: '12px', fontWeight: 600, color: '#fff',
  },
  userInfo: { flex: 1, overflow: 'hidden' },
  userName: { display: 'block', fontSize: '13px', fontWeight: 500, color: 'var(--text-primary)', textTransform: 'capitalize' },
  userRole: { display: 'block', fontSize: '11px', color: 'var(--text-muted)' },
  logoutBtn: {
    background: 'none', border: 'none', color: 'var(--text-muted)',
    cursor: 'pointer', padding: '4px', borderRadius: '4px',
    display: 'flex', transition: 'color 0.2s',
  },
  main: { flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 },
  topbar: {
    height: 'var(--topbar-height)', background: 'var(--bg-surface)',
    borderBottom: '1px solid var(--border)',
    display: 'flex', alignItems: 'center', padding: '0 24px',
    position: 'sticky', top: 0, zIndex: 50,
  },
  menuBtn: {
    background: 'none', border: 'none', color: 'var(--text-secondary)',
    cursor: 'pointer', padding: '6px', borderRadius: '6px', display: 'none',
  },
  topbarSpacer: { flex: 1 },
  topbarActions: { display: 'flex', alignItems: 'center', gap: '12px' },
  notifBtn: {
    position: 'relative', background: 'none', border: 'none',
    color: 'var(--text-secondary)', cursor: 'pointer', padding: '8px',
    borderRadius: '8px', display: 'flex',
  },
  badge: {
    position: 'absolute', top: '3px', right: '3px',
    width: '16px', height: '16px', borderRadius: '50%',
    background: 'var(--danger)', fontSize: '9px', fontWeight: 700,
    color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
  },
  topAvatar: {
    width: '32px', height: '32px', borderRadius: '50%',
    background: 'linear-gradient(135deg, #3b9eff, #6366f1)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: '11px', fontWeight: 600, color: '#fff', cursor: 'pointer',
  },
  content: { flex: 1, padding: '28px 28px', overflowY: 'auto' },
  overlay: {
    position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
    zIndex: 99, display: 'none',
  }
}
