// src/context/AuthContext.tsx
import React, { createContext, useContext, useEffect, useState } from 'react'
import {
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  createUserWithEmailAndPassword,
  type User
} from 'firebase/auth'
import { auth } from '../firebase'

interface AuthContextType {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
  demoLogin: () => Promise<void>
  error: string | null
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user)
      setLoading(false)
    })
    return unsubscribe
  }, [])

  const login = async (email: string, password: string) => {
    setError(null)
    try {
      await signInWithEmailAndPassword(auth, email, password)
    } catch (err: unknown) {
      const firebaseError = err as { code?: string }
      if (firebaseError.code === 'auth/invalid-credential') {
        setError('Invalid email or password')
      } else if (firebaseError.code === 'auth/user-not-found') {
        setError('No account found with this email')
      } else if (firebaseError.code === 'auth/too-many-requests') {
        setError('Too many attempts. Please try again later.')
      } else {
        setError('Authentication failed. Please try again.')
      }
      throw err
    }
  }

  const demoLogin = async () => {
    setError(null)
    const demoEmail = 'demo@healthflow.io'
    const demoPassword = 'HealthFlow2024!'
    try {
      await signInWithEmailAndPassword(auth, demoEmail, demoPassword)
    } catch {
      // If demo user doesn't exist, create it
      try {
        await createUserWithEmailAndPassword(auth, demoEmail, demoPassword)
      } catch (createErr: unknown) {
        const createFirebaseError = createErr as { code?: string }
        if (createFirebaseError.code === 'auth/email-already-in-use') {
          setError('Demo login unavailable. Please use your credentials.')
        } else {
          // Fallback: set a mock user for UI demo
          console.warn('Firebase not configured — using mock session')
          setUser({ email: demoEmail, uid: 'demo-uid', displayName: 'Dr. Demo User' } as User)
        }
      }
    }
  }

  const logout = async () => {
    await signOut(auth)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, demoLogin, error }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
