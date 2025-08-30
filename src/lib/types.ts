export interface Product {
  id: string
  name: string
  price: number
  barcode?: string
  stock: number
}

export interface CartItem {
  id: string
  product: Product
  quantity: number
  subtotal: number
}

export interface Transaction {
  id: string
  items: CartItem[]
  total: number
  amountPaid: number
  change: number
  timestamp: Date
}

// Dashboard Types
export interface DashboardStats {
  todaySales: number
  totalIncome: number
  totalExpenses: number
  transactionCount: number
}

export interface SalesData {
  date: string
  sales: number
  transactions: number
}

export interface RecentTransaction {
  id: string
  timestamp: Date
  items: string[]
  total: number
  cashier: string
  status: 'completed' | 'pending' | 'cancelled'
}

// Auth Types
export interface UserProfile {
  id: string
  email: string
  role: 'admin' | 'kasir'
  full_name?: string
  created_at: string
  updated_at: string
}

export interface AuthContextType {
  user: UserProfile | null
  session: any
  loading: boolean
  signIn: (email: string, password: string) => Promise<{ error?: any }>
  signOut: () => Promise<void>
}