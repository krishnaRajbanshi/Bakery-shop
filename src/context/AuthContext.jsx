import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from 'firebase/auth'
import { auth, isFirebaseConfigured } from '../firebase/config'

const AuthContext = createContext()
const USERS_KEY = 'kiran-users'
const SESSION_KEY = 'kiran-session'

function loadLocalUsers() {
  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || '[]')
  } catch {
    return []
  }
}

function saveLocalUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

function seedDemoAdmin() {
  const users = loadLocalUsers()
  if (!users.find((u) => u.email === 'admin@kiranbakery.com')) {
    users.push({
      uid: 'admin-demo',
      email: 'admin@kiranbakery.com',
      password: 'admin123',
      isAdmin: true,
    })
    saveLocalUsers(users)
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (isFirebaseConfigured && auth) {
      const unsub = onAuthStateChanged(auth, (firebaseUser) => {
        setUser(
          firebaseUser
            ? {
                uid: firebaseUser.uid,
                email: firebaseUser.email,
                isAdmin: firebaseUser.email?.includes('admin'),
              }
            : null
        )
        setLoading(false)
      })
      return unsub
    }

    seedDemoAdmin()
    try {
      const session = localStorage.getItem(SESSION_KEY)
      if (session) setUser(JSON.parse(session))
    } catch {
      /* ignore */
    }
    setLoading(false)
  }, [])

  const signup = useCallback(async (email, password) => {
    if (isFirebaseConfigured && auth) {
      const cred = await createUserWithEmailAndPassword(auth, email, password)
      const u = { uid: cred.user.uid, email: cred.user.email, isAdmin: false }
      setUser(u)
      return u
    }

    const users = loadLocalUsers()
    if (users.find((u) => u.email === email)) {
      throw new Error('Email already registered')
    }
    const newUser = {
      uid: `local-${Date.now()}`,
      email,
      password,
      isAdmin: email === 'admin@kiranbakery.com',
    }
    users.push(newUser)
    saveLocalUsers(users)
    const session = { uid: newUser.uid, email: newUser.email, isAdmin: newUser.isAdmin }
    localStorage.setItem(SESSION_KEY, JSON.stringify(session))
    setUser(session)
    return session
  }, [])

  const login = useCallback(async (email, password) => {
    if (isFirebaseConfigured && auth) {
      const cred = await signInWithEmailAndPassword(auth, email, password)
      const u = {
        uid: cred.user.uid,
        email: cred.user.email,
        isAdmin: cred.user.email?.includes('admin'),
      }
      setUser(u)
      return u
    }

    const users = loadLocalUsers()
    const found = users.find((u) => u.email === email && u.password === password)
    if (!found) throw new Error('Invalid email or password')
    const session = { uid: found.uid, email: found.email, isAdmin: found.isAdmin }
    localStorage.setItem(SESSION_KEY, JSON.stringify(session))
    setUser(session)
    return session
  }, [])

  const logout = useCallback(async () => {
    if (isFirebaseConfigured && auth) await signOut(auth)
    localStorage.removeItem(SESSION_KEY)
    setUser(null)
  }, [])

  return (
    <AuthContext.Provider value={{ user, loading, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}
