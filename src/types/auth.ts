export interface User {
  id: string
  email: string
  full_name?: string
  phone?: string
  role: 'admin' | 'kasir' | 'owner'
  created_at: string
  updated_at: string
}

export interface AuthState {
  user: User | null
  loading: boolean
  signIn: (email: string, password: string) => Promise<{ error?: string }>
  signUp: (data: SignUpData) => Promise<{ error?: string }>
  signOut: () => Promise<void>
  resetPassword: (email: string) => Promise<{ error?: string }>
}

export interface SignUpData {
  email: string
  password: string
  fullName: string
  phone: string
}

export interface LoginData {
  email: string
  password: string
  remember?: boolean
}
