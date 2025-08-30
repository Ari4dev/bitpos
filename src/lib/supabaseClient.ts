import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

// Demo mode check
const isDemoMode = !supabaseUrl || !supabaseAnonKey || supabaseUrl.includes('demo')

let supabase: any

if (!isDemoMode) {
  supabase = createClient(supabaseUrl!, supabaseAnonKey!)
} else {
  // Mock Supabase client for demo
  supabase = {
    auth: {
      signInWithPassword: async ({ email, password }: { email: string, password: string }) => {
        // Demo login - accept any email with password "password123"
        if (password === 'password123') {
          return {
            data: {
              user: {
                id: 'demo-user-id',
                email,
                created_at: new Date().toISOString(),
                updated_at: new Date().toISOString(),
                user_metadata: {
                  full_name: email.split('@')[0]
                }
              },
              session: {
                access_token: 'demo-token',
                refresh_token: 'demo-refresh'
              }
            },
            error: null
          }
        } else {
          return {
            data: { user: null, session: null },
            error: { message: 'Invalid login credentials' }
          }
        }
      },
      signOut: async () => {
        return { error: null }
      },
      getUser: async () => {
        return {
          data: { user: null },
          error: null
        }
      },
      getSession: async () => {
        return {
          data: { session: null },
          error: null
        }
      },
      onAuthStateChange: (callback: Function) => {
        return {
          data: {
            subscription: {
              unsubscribe: () => {}
            }
          }
        }
      }
    }
  }
}

export { supabase }

// Auth helpers
export const signIn = async (email: string, password: string) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })
  return { data, error }
}

export const signOut = async () => {
  const { error } = await supabase.auth.signOut()
  return { error }
}

export const getCurrentUser = async () => {
  const { data: { user }, error } = await supabase.auth.getUser()
  return { user, error }
}

export const getSession = async () => {
  const { data: { session }, error } = await supabase.auth.getSession()
  return { session, error }
}