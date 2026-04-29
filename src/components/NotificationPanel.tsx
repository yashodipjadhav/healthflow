// src/components/NotificationPanel.tsx
import { formatDistanceToNow } from 'date-fns'
import type { Notification } from '../types'

interface Props {
  notifications: Notification[]
  onMarkRead: (id: string) => void
  onMarkAllRead: () => void
  onClose: () => void
}

const typeConfig = {
  alert: { color: 'var(--danger)', bg: 'var(--danger-dim)', icon: '⚠' },
  warning: { color: 'var(--warning)', bg: 'var(--warning-dim)', icon: '!' },
  success: { color: 'var(--success)', bg: 'var(--success-dim)', icon: '✓' },
  info: { color: 'var(--info)', bg: 'rgba(96,165,250,0.12)', icon: 'i' },
}

export default function NotificationPanel({ notifications, onMarkRead, onMarkAllRead, onClose }: Props) {
  const unread = notifications.filter(n => !n.read).length

  return (
    <>
      <div style={s.backdrop} onClick={onClose} />
      <div style={s.panel} className="animate-slide">
        <div style={s.header}>
          <div>
            <h3 style={s.title}>Notifications</h3>
            {unread > 0 && <span style={s.unreadBadge}>{unread} new</span>}
          </div>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            {unread > 0 && (
              <button style={s.clearBtn} onClick={onMarkAllRead}>Mark all read</button>
            )}
            <button style={s.closeBtn} onClick={onClose}>✕</button>
          </div>
        </div>

        <div style={s.list}>
          {notifications.length === 0 ? (
            <div style={s.empty}>No notifications</div>
          ) : notifications.map(notif => {
            const cfg = typeConfig[notif.type]
            return (
              <div
                key={notif.id}
                style={{...s.item, ...(notif.read ? {} : s.itemUnread)}}
                onClick={() => onMarkRead(notif.id)}
              >
                <div style={{...s.typeIcon, background: cfg.bg, color: cfg.color}}>
                  {cfg.icon}
                </div>
                <div style={s.itemContent}>
                  <div style={s.itemTitle}>{notif.title}</div>
                  <div style={s.itemMsg}>{notif.message}</div>
                  <div style={s.itemTime}>
                    {formatDistanceToNow(new Date(notif.timestamp), { addSuffix: true })}
                  </div>
                </div>
                {!notif.read && <div style={s.unreadDot} />}
              </div>
            )
          })}
        </div>
      </div>
    </>
  )
}

const s: Record<string, React.CSSProperties> = {
  backdrop: { position: 'fixed', inset: 0, zIndex: 199 },
  panel: {
    position: 'fixed', top: 'var(--topbar-height)', right: '16px',
    width: '360px', maxHeight: 'calc(100vh - var(--topbar-height) - 24px)',
    background: 'var(--bg-surface)', border: '1px solid var(--border)',
    borderRadius: 'var(--radius)', boxShadow: 'var(--shadow-lg)',
    zIndex: 200, display: 'flex', flexDirection: 'column', overflow: 'hidden',
  },
  header: {
    padding: '16px 16px 12px',
    borderBottom: '1px solid var(--border)',
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
  },
  title: { fontFamily: 'var(--font-display)', fontSize: '16px', fontWeight: 400 },
  unreadBadge: {
    display: 'inline-block', fontSize: '11px', background: 'var(--accent-dim)',
    color: 'var(--accent)', borderRadius: '4px', padding: '1px 6px', marginLeft: '8px',
  },
  clearBtn: {
    background: 'none', border: 'none', color: 'var(--accent)',
    fontSize: '12px', cursor: 'pointer', fontFamily: 'var(--font-body)',
  },
  closeBtn: {
    background: 'none', border: 'none', color: 'var(--text-muted)',
    fontSize: '14px', cursor: 'pointer', padding: '4px',
  },
  list: { overflowY: 'auto', flex: 1 },
  empty: { padding: '32px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '13px' },
  item: {
    display: 'flex', alignItems: 'flex-start', gap: '12px',
    padding: '14px 16px', borderBottom: '1px solid var(--border)',
    cursor: 'pointer', transition: 'background 0.15s',
  },
  itemUnread: { background: 'rgba(59,158,255,0.04)' },
  typeIcon: {
    width: '28px', height: '28px', borderRadius: '50%', flexShrink: 0,
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: '12px', fontWeight: 700,
  },
  itemContent: { flex: 1 },
  itemTitle: { fontSize: '13px', fontWeight: 500, marginBottom: '3px' },
  itemMsg: { fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.4, marginBottom: '5px' },
  itemTime: { fontSize: '11px', color: 'var(--text-muted)' },
  unreadDot: {
    width: '7px', height: '7px', borderRadius: '50%',
    background: 'var(--accent)', flexShrink: 0, marginTop: '4px',
  },
}
