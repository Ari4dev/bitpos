import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY

// Demo mode check
const isDemoMode = !supabaseUrl || !supabaseServiceRoleKey || supabaseUrl.includes('demo')

let supabaseAdmin: any

if (!isDemoMode) {
  // Real Supabase admin client with service role key
  supabaseAdmin = createClient(supabaseUrl!, supabaseServiceRoleKey!, {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  })
} else {
  // Mock Supabase admin client for demo
  supabaseAdmin = {
    auth: {
      admin: {
        createUser: async ({ email, password, user_metadata }: { 
          email: string, 
          password: string, 
          user_metadata?: any 
        }) => {
          // Demo mode - simulate user creation
          if (email && password) {
            return {
              data: {
                user: {
                  id: `demo-user-${Date.now()}`,
                  email,
                  created_at: new Date().toISOString(),
                  user_metadata: user_metadata || {}
                }
              },
              error: null
            }
          } else {
            return {
              data: { user: null },
              error: { message: 'Email and password are required' }
            }
          }
        },
        listUsers: async (page = 1, perPage = 50) => {
          // Demo mode - return mock users
          return {
            data: {
              users: [
                {
                  id: 'demo-admin-1',
                  email: 'admin@bitpos.com',
                  role: 'admin',
                  created_at: new Date().toISOString(),
                  user_metadata: { full_name: 'Admin User', role: 'admin' }
                },
                {
                  id: 'demo-kasir-1',
                  email: 'kasir@bitpos.com',
                  role: 'kasir',
                  created_at: new Date().toISOString(),
                  user_metadata: { full_name: 'Kasir User', role: 'kasir' }
                }
              ]
            },
            error: null
          }
        },
        deleteUser: async (userId: string) => {
          // Demo mode - simulate user deletion
          return {
            data: { user: null },
            error: null
          }
        }
      }
    },
    from: () => ({
      select: () => ({
        eq: () => ({
          single: async () => ({
            data: null,
            error: null
          })
        })
      }),
      insert: async () => ({
        data: null,
        error: null
      }),
      update: () => ({
        eq: () => ({
          single: async () => ({
            data: null,
            error: null
          })
        })
      }),
      delete: () => ({
        eq: async () => ({
          data: null,
          error: null
        })
      })
    })
  }
}

export { supabaseAdmin }