import { NextRequest } from 'next/server'
import { UserRole } from './rbac'

/**
 * Get user authentication status and role from request
 * This is a simplified version for demo purposes
 */
export async function getAuthFromRequest(req: NextRequest): Promise<{
  isAuthenticated: boolean
  user: { id: string; email: string; role: UserRole } | null
}> {
  try {
    // In demo mode, we'll simulate authentication
    // In a real app, you'd check the JWT token from cookies or headers
    
    const authCookie = req.cookies.get('auth-token')
    const sessionCookie = req.cookies.get('sb-access-token') // Supabase token name
    
    // For demo purposes, simulate authentication based on demo credentials
    if (process.env.NEXT_PUBLIC_SUPABASE_URL?.includes('demo')) {
      // Demo mode - simulate authenticated admin user
      return {
        isAuthenticated: true,
        user: {
          id: 'demo-admin-1',
          email: 'admin@bitpos.com',
          role: 'admin'
        }
      }
    }
    
    // In production, you would:
    // 1. Extract JWT token from cookies
    // 2. Verify the token with Supabase
    // 3. Get user profile from database
    // 4. Return user info with role
    
    if (authCookie || sessionCookie) {
      // For now, return a default admin user if any auth token exists
      return {
        isAuthenticated: true,
        user: {
          id: 'user-1',
          email: 'admin@bitpos.com',
          role: 'admin'
        }
      }
    }
    
    return {
      isAuthenticated: false,
      user: null
    }
    
  } catch (error) {
    console.error('Auth middleware error:', error)
    return {
      isAuthenticated: false,
      user: null
    }
  }
}

/**
 * Extract user role from demo login credentials
 * This is only for demo purposes
 */
function getRoleFromDemoEmail(email: string): UserRole {
  if (email.includes('admin')) return 'admin'
  return 'kasir'
}

/**
 * Get user info from demo session
 * In production, this would be replaced with proper JWT decoding
 */
export function getUserFromDemoSession(): {
  isAuthenticated: boolean
  user: { id: string; email: string; role: UserRole } | null
} {
  // This is a simplified demo implementation
  // In a real app, you'd decode the JWT token properly
  
  return {
    isAuthenticated: true,
    user: {
      id: 'demo-admin-1',
      email: 'admin@bitpos.com',
      role: 'admin'
    }
  }
}