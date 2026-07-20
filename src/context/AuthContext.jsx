import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react'
import { login as loginRequest, saveSession, loadSession, clearSession } from '@/services/authService'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [isInitializing, setIsInitializing] = useState(true)

  // Restore session on first load (page refresh, new tab, etc.)
  useEffect(() => {
    const session = loadSession()
    if (session) setUser(session.user)
    setIsInitializing(false)
  }, [])

  const login = useCallback(async (credentials) => {
    const { token, user: loggedInUser } = await loginRequest(credentials)
    saveSession({ token, user: loggedInUser })
    setUser(loggedInUser)
    return loggedInUser
  }, [])

  const logout = useCallback(() => {
    clearSession()
    setUser(null)
  }, [])

  const hasPermission = useCallback(
    (permissionKey) => Boolean(user?.permissions?.includes(permissionKey)),
    [user],
  )

  const value = useMemo(
    () => ({
      user,
      role: user?.role ?? null,
      permissions: user?.permissions ?? [],
      isAuthenticated: Boolean(user),
      isInitializing,
      login,
      logout,
      hasPermission,
    }),
    [user, isInitializing, login, logout, hasPermission],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

/**
 * useAuth
 * const { user, role, hasPermission, login, logout } = useAuth()
 */
export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within an <AuthProvider>')
  return ctx
}
