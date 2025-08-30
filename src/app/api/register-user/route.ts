import { NextRequest, NextResponse } from 'next/server'
import { supabaseAdmin } from '@/lib/supabaseAdmin'
import { getAuthFromRequest } from '@/lib/auth-middleware'
import { z } from 'zod'

// Validation schema for registration input
const registerSchema = z.object({
  email: z.string().email('Email tidak valid'),
  password: z.string().min(6, 'Password minimal 6 karakter'),
  role: z.enum(['admin', 'kasir']),
  full_name: z.string().min(1, 'Nama lengkap wajib diisi').optional()
})

export async function POST(request: NextRequest) {
  try {
    // Check if user is authenticated and has admin role
    const { isAuthenticated, user } = await getAuthFromRequest(request)
    
    if (!isAuthenticated || !user) {
      return NextResponse.json(
        { error: 'Unauthorized - Login required' },
        { status: 401 }
      )
    }
    
    if (user.role !== 'admin') {
      return NextResponse.json(
        { error: 'Forbidden - Admin access required' },
        { status: 403 }
      )
    }
    // Parse request body
    const body = await request.json()
    
    // Validate input data
    const validationResult = registerSchema.safeParse(body)
    if (!validationResult.success) {
      return NextResponse.json(
        { 
          error: 'Data input tidak valid', 
          details: validationResult.error.issues 
        },
        { status: 400 }
      )
    }

    const { email, password, role, full_name } = validationResult.data

    // Check if user already exists (for demo mode we'll skip this check)
    if (process.env.NODE_ENV !== 'development' || !process.env.NEXT_PUBLIC_SUPABASE_URL?.includes('demo')) {
      // In production, check if user exists
      const { data: existingUser } = await supabaseAdmin
        .from('auth.users')
        .select('id')
        .eq('email', email)
        .single()

      if (existingUser) {
        return NextResponse.json(
          { error: 'Email sudah terdaftar' },
          { status: 409 }
        )
      }
    }

    // Create user with Supabase Admin
    const { data: userData, error: createError } = await supabaseAdmin.auth.admin.createUser({
      email,
      password,
      user_metadata: {
        full_name: full_name || email.split('@')[0],
        role,
        created_by: 'admin', // Track that this user was created by admin
        created_at: new Date().toISOString()
      },
      email_confirm: true // Auto-confirm email in admin creation
    })

    if (createError) {
      console.error('Supabase user creation error:', createError)
      return NextResponse.json(
        { 
          error: 'Gagal membuat user', 
          details: createError.message 
        },
        { status: 500 }
      )
    }

    if (!userData.user) {
      return NextResponse.json(
        { error: 'Gagal membuat user - data tidak ditemukan' },
        { status: 500 }
      )
    }

    // Create user profile in profiles table (if using custom profiles table)
    try {
      const { error: profileError } = await supabaseAdmin
        .from('profiles')
        .insert({
          id: userData.user.id,
          email: userData.user.email,
          full_name: full_name || email.split('@')[0],
          role,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        })

      // Note: In demo mode, this might fail silently since we don't have real tables
      if (profileError && !process.env.NEXT_PUBLIC_SUPABASE_URL?.includes('demo')) {
        console.error('Profile creation error:', profileError)
        // Don't fail the whole operation for profile creation issues
      }
    } catch (profileErr) {
      console.warn('Profile table insertion failed (expected in demo mode):', profileErr)
    }

    // Return success response
    return NextResponse.json(
      {
        success: true,
        message: 'User berhasil dibuat',
        user: {
          id: userData.user.id,
          email: userData.user.email,
          role,
          full_name: full_name || email.split('@')[0],
          created_at: userData.user.created_at
        }
      },
      { status: 201 }
    )

  } catch (error) {
    console.error('Registration API error:', error)
    return NextResponse.json(
      { 
        error: 'Terjadi kesalahan server', 
        details: error instanceof Error ? error.message : 'Unknown error' 
      },
      { status: 500 }
    )
  }
}

// Only allow POST method
export async function GET() {
  return NextResponse.json(
    { error: 'Method not allowed' },
    { status: 405 }
  )
}

export async function PUT() {
  return NextResponse.json(
    { error: 'Method not allowed' },
    { status: 405 }
  )
}

export async function DELETE() {
  return NextResponse.json(
    { error: 'Method not allowed' },
    { status: 405 }
  )
}