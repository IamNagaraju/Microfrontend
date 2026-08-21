import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'

import {
  getCurrentUser,
  login as loginApi,
  type User,
} from '../api/auth'

interface AuthContextValue {
  user: User | null
  loading: boolean
  login: (
    email: string,
    password: string
  ) => Promise<void>
  logout: () => Promise<void>
}

const AuthContext =
  createContext<AuthContextValue | null>(null)

export function AuthProvider({
  children,
}: {
  children: ReactNode
}) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getCurrentUser()
      .then(setUser)
      .catch(() => {
        setUser(null)
      })
      .finally(() => {
        setLoading(false)
      })
  }, [])

  const login = async (
    email: string,
    password: string
  ) => {
    await loginApi(email, password)

    const currentUser =
      await getCurrentUser()

    setUser(currentUser)
  }

  const logout = async () => {
    await fetch(
      'http://localhost:4000/api/auth/logout',
      {
        method: 'POST',
        credentials: 'include',
      }
    )

    setUser(null)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)

  if (!context) {
    throw new Error(
      'useAuth must be used inside AuthProvider'
    )
  }

  return context
}