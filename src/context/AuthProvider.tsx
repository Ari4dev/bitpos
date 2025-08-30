"use client"

import { createContext, useContext, useEffect, useState } from 'react'
import { supabase, signIn as supabaseSignIn, signOut as supabaseSignOut } from '@/lib/supabaseClient'
import { AuthContextType, UserProfile } from '@/lib/types'
import { Session } from '@supabase/supabase-js'

const AuthContext = createContext<AuthContextType>({
  user: null,
  session: null,
  loading: true,
  signIn: async () => ({ error: null }),
  signOut: async () => {},
})

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

interface AuthProviderProps {
  children: React.ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<UserProfile | null>(null)
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Get initial session
    const getInitialSession = async () => {
      const { data: { session }, error } = await supabase.auth.getSession()
      
      if (session && session.user) {
        setSession(session)
        // In a real app, you'd fetch the user profile from your users table
        // For now, we'll create a mock profile from the auth user
        const mockProfile: UserProfile = {
          id: session.user.id,
          email: session.user.email || '',
          role: 'admin', // Default role, should be fetched from database
          full_name: session.user.user_metadata?.full_name || session.user.email?.split('@')[0] || '',
          created_at: session.user.created_at || new Date().toISOString(),
          updated_at: session.user.updated_at || new Date().toISOString(),
        }
        setUser(mockProfile)
      }
      
      setLoading(false)
    }

    getInitialSession()

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (session && session.user) {
          setSession(session)
          // Create mock profile - in real app, fetch from database
          const mockProfile: UserProfile = {
            id: session.user.id,
            email: session.user.email || '',
            role: 'admin',
            full_name: session.user.user_metadata?.full_name || session.user.email?.split('@')[0] || '',
            created_at: session.user.created_at || new Date().toISOString(),
            updated_at: session.user.updated_at || new Date().toISOString(),
          }
          setUser(mockProfile)
        } else {
          setSession(null)
          setUser(null)
        }
        setLoading(false)
      }
    )

    return () => subscription.unsubscribe()
  }, [])

  const signIn = async (email: string, password: string) => {
    try {
      const { data, error } = await supabaseSignIn(email, password)
      return { error }
    } catch (error) {
      return { error }
    }
  }

  const signOut = async () => {
    await supabaseSignOut()
    setUser(null)
    setSession(null)
  }

  const value: AuthContextType = {
    user,
    session,
    loading,
    signIn,
    signOut,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}