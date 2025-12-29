import type { ReactNode } from 'react'
import { createContext, useCallback, useMemo, useState } from 'react'

interface AuthState {
  token: string | null
  role: string | null
}

interface AuthContextValue extends AuthState {
  login: (token: string, role: string) => void
  logout: () => void
}

const tokenKey = 'auth_token'
const roleKey = 'auth_role'

export const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem(tokenKey))
  const [role, setRole] = useState<string | null>(() => localStorage.getItem(roleKey))

  const login = useCallback((nextToken: string, nextRole: string) => {
    localStorage.setItem(tokenKey, nextToken)
    localStorage.setItem(roleKey, nextRole)
    setToken(nextToken)
    setRole(nextRole)
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem(tokenKey)
    localStorage.removeItem(roleKey)
    setToken(null)
    setRole(null)
  }, [])

  const value = useMemo(
    () => ({
      token,
      role,
      login,
      logout,
    }),
    [token, role, login, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
