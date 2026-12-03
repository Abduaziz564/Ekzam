import { createContext, useContext, useEffect, useState } from 'react'
import { seedUsers } from '../data/users'

const AuthContext = createContext(null)

const USERS_KEY = 'uyoldi_users'
const CURRENT_KEY = 'uyoldi_current_user'

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function stripPassword(user) {
  const { password, ...safe } = user
  return safe
}

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => load(USERS_KEY, seedUsers))
  const [user, setUser] = useState(() => load(CURRENT_KEY, null))

  useEffect(() => {
    localStorage.setItem(USERS_KEY, JSON.stringify(users))
  }, [users])

  useEffect(() => {
    if (user) localStorage.setItem(CURRENT_KEY, JSON.stringify(user))
    else localStorage.removeItem(CURRENT_KEY)
  }, [user])

  const login = (email, password) => {
    const found = users.find(
      (item) =>
        item.email.toLowerCase() === email.trim().toLowerCase() && item.password === password,
    )
    if (!found) return { ok: false, error: 'invalid' }
    const safe = stripPassword(found)
    setUser(safe)
    return { ok: true, user: safe }
  }

  const register = ({ name, email, password, phone }) => {
    const exists = users.some((item) => item.email.toLowerCase() === email.trim().toLowerCase())
    if (exists) return { ok: false, error: 'exists' }

    const newUser = {
      id: `u-${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      password,
      phone: phone?.trim() || '',
      role: 'user',
      createdAt: new Date().toISOString(),
    }
    setUsers((prev) => [...prev, newUser])
    const safe = stripPassword(newUser)
    setUser(safe)
    return { ok: true, user: safe }
  }

  const logout = () => setUser(null)

  const deleteUser = (id) => {
    setUsers((prev) => prev.filter((item) => item.id !== id))
  }

  const toggleRole = (id) => {
    setUsers((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, role: item.role === 'admin' ? 'user' : 'admin' }
          : item,
      ),
    )
  }

  const value = {
    user,
    users,
    isAdmin: user?.role === 'admin',
    login,
    register,
    logout,
    deleteUser,
    toggleRole,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used inside AuthProvider')
  return context
}
