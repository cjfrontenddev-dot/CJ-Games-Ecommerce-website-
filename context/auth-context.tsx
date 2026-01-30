"use client"

import { createContext, useContext, useState, useCallback, type ReactNode } from "react"

interface User {
  id: string
  name: string
  email: string
  walletBalance: number
}

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<boolean>
  signup: (name: string, email: string, password: string) => Promise<boolean>
  logout: () => void
  addToWallet: (amount: number) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Mock user database
const mockUsers: { email: string; password: string; name: string }[] = []

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  const login = useCallback(async (email: string, password: string): Promise<boolean> => {
    // Mock authentication
    const foundUser = mockUsers.find(
      (u) => u.email === email && u.password === password
    )
    if (foundUser) {
      setUser({
        id: Math.random().toString(36).substr(2, 9),
        name: foundUser.name,
        email: foundUser.email,
        walletBalance: 5000,
      })
      return true
    }
    
    // For demo purposes, allow any login
    setUser({
      id: Math.random().toString(36).substr(2, 9),
      name: email.split("@")[0],
      email,
      walletBalance: 5000,
    })
    return true
  }, [])

  const signup = useCallback(
    async (name: string, email: string, password: string): Promise<boolean> => {
      // Check if user already exists
      if (mockUsers.some((u) => u.email === email)) {
        return false
      }
      
      mockUsers.push({ name, email, password })
      setUser({
        id: Math.random().toString(36).substr(2, 9),
        name,
        email,
        walletBalance: 0,
      })
      return true
    },
    []
  )

  const logout = useCallback(() => {
    setUser(null)
  }, [])

  const addToWallet = useCallback((amount: number) => {
    setUser((prev) => {
      if (!prev) return null
      return { ...prev, walletBalance: prev.walletBalance + amount }
    })
  }, [])

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        signup,
        logout,
        addToWallet,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
