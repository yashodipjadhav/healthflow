// src/hooks/useNotifications.ts
import { useState, useEffect, useCallback } from 'react'
import type { Notification } from '../types'
import { mockNotifications } from '../utils/mockData'

export function useNotifications() {
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications)
  const [permission, setPermission] = useState<NotificationPermission>('default')

  useEffect(() => {
    if ('Notification' in window) {
      setPermission(Notification.permission)
    }
  }, [])

  const requestPermission = useCallback(async () => {
    if (!('Notification' in window)) return
    const result = await Notification.requestPermission()
    setPermission(result)

    if (result === 'granted' && 'serviceWorker' in navigator) {
      try {
        const reg = await navigator.serviceWorker.ready
        reg.showNotification('HealthFlow Notifications Enabled', {
          body: 'You will now receive critical patient alerts.',
          icon: '/favicon.ico',
          badge: '/favicon.ico',
          tag: 'healthflow-enabled',
        })
      } catch (e) {
        console.warn('SW notification failed:', e)
      }
    }
  }, [])

  const sendPushNotification = useCallback(async (title: string, body: string) => {
    if (permission !== 'granted') return
    if ('serviceWorker' in navigator) {
      try {
        const reg = await navigator.serviceWorker.ready
        reg.showNotification(title, {
          body,
          icon: '/favicon.ico',
          badge: '/favicon.ico',
          tag: `healthflow-${Date.now()}`,
          requireInteraction: title.includes('Critical'),
        })
      } catch {
        new Notification(title, { body })
      }
    } else {
      new Notification(title, { body })
    }
  }, [permission])

  const markAsRead = useCallback((id: string) => {
    setNotifications(prev =>
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    )
  }, [])

  const markAllRead = useCallback(() => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })))
  }, [])

  const addNotification = useCallback((notif: Omit<Notification, 'id' | 'timestamp' | 'read'>) => {
    const newNotif: Notification = {
      ...notif,
      id: `N-${Date.now()}`,
      timestamp: new Date().toISOString(),
      read: false
    }
    setNotifications(prev => [newNotif, ...prev])
    sendPushNotification(notif.title, notif.message)
  }, [sendPushNotification])

  const unreadCount = notifications.filter(n => !n.read).length

  // Simulate periodic alerts
  useEffect(() => {
    const interval = setInterval(() => {
      const alerts = [
        { type: 'warning' as const, title: 'Medication Due', message: 'Patient P-002 medication due in 15 minutes.' },
        { type: 'alert' as const, title: 'Vital Sign Alert', message: 'Patient in Ward ICU-3 showing elevated BP.' },
        { type: 'info' as const, title: 'Lab Results', message: 'New lab results available for review.' },
      ]
      const random = alerts[Math.floor(Math.random() * alerts.length)]
      // Only add occasionally for demo
      if (Math.random() > 0.7) addNotification(random)
    }, 45000)
    return () => clearInterval(interval)
  }, [addNotification])

  return { notifications, permission, requestPermission, markAsRead, markAllRead, addNotification, unreadCount }
}
