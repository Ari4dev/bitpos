"use client"

import { useState, useEffect } from "react"
import { 
  DollarSign, 
  TrendingUp, 
  TrendingDown, 
  ShoppingCart,
  Clock,
  User,
  LogOut
} from "lucide-react"
import { StatCard } from "@/components/dashboard/StatCard"
import { RecentTransactions } from "@/components/dashboard/RecentTransactions"
import { SalesChart } from "@/components/dashboard/SalesChart"
import { Button } from "@/components/ui/button"
import { DashboardStats, SalesData, RecentTransaction } from "@/lib/types"
import { formatTime } from "@/lib/utils"
import { useAuth } from "@/providers/auth-provider"

// Dummy data - will be replaced with Supabase data later
const getDummyStats = (): DashboardStats => ({
  todaySales: 2750000,
  totalIncome: 15420000,
  totalExpenses: 3200000,
  transactionCount: 47
})

const getDummySalesData = (): SalesData[] => [
  { date: "Sen", sales: 1200000, transactions: 23 },
  { date: "Sel", sales: 1800000, transactions: 31 },
  { date: "Rab", sales: 2100000, transactions: 28 },
  { date: "Kam", sales: 1600000, transactions: 25 },
  { date: "Jum", sales: 2400000, transactions: 35 },
  { date: "Sab", sales: 3200000, transactions: 42 },
  { date: "Min", sales: 2750000, transactions: 47 },
]

const getDummyTransactions = (): RecentTransaction[] => [
  {
    id: "TRX-001",
    timestamp: new Date(Date.now() - 5 * 60 * 1000),
    items: ["Coca Cola 330ml", "Indomie Goreng"],
    total: 8500,
    cashier: "Admin",
    status: "completed"
  },
  {
    id: "TRX-002", 
    timestamp: new Date(Date.now() - 12 * 60 * 1000),
    items: ["Teh Botol Sosro", "Aqua 600ml", "Chitato"],
    total: 15500,
    cashier: "Kasir1",
    status: "completed"
  },
  {
    id: "TRX-003",
    timestamp: new Date(Date.now() - 18 * 60 * 1000),
    items: ["Indomie Goreng", "Coca Cola 330ml", "Teh Botol Sosro", "Aqua 600ml"],
    total: 19000,
    cashier: "Admin",
    status: "completed"
  },
  {
    id: "TRX-004",
    timestamp: new Date(Date.now() - 25 * 60 * 1000),
    items: ["Chitato Sapi Panggang"],
    total: 8500,
    cashier: "Kasir1",
    status: "pending"
  },
  {
    id: "TRX-005",
    timestamp: new Date(Date.now() - 35 * 60 * 1000),
    items: ["Coca Cola 330ml", "Aqua 600ml"],
    total: 8000,
    cashier: "Admin",
    status: "completed"
  }
]

export default function DashboardPage() {
  const [currentTime, setCurrentTime] = useState<string>("")
  const [stats, setStats] = useState<DashboardStats>(getDummyStats())
  const [salesData, setSalesData] = useState<SalesData[]>(getDummySalesData())
  const [recentTransactions, setRecentTransactions] = useState<RecentTransaction[]>(getDummyTransactions())
  const [isLoading, setIsLoading] = useState(true)
  const { user, signOut } = useAuth()

  // Update time every second
  useEffect(() => {
    const updateTime = () => {
      setCurrentTime(formatTime())
    }
    
    updateTime()
    const interval = setInterval(updateTime, 1000)
    
    return () => clearInterval(interval)
  }, [])

  // Simulate data loading
  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true)
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // In real app, fetch from Supabase here
      setStats(getDummyStats())
      setSalesData(getDummySalesData())
      setRecentTransactions(getDummyTransactions())
      setIsLoading(false)
    }
    
    loadData()
  }, [])

  const currentUser = user?.full_name || user?.email || "Admin" // Get from auth context

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center h-auto sm:h-16 py-4 sm:py-0 gap-2 sm:gap-0">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-foreground">Dashboard Admin</h1>
              <p className="text-sm text-muted-foreground">
                Ringkasan aktivitas toko hari ini
              </p>
            </div>
            
            <div className="flex items-center justify-between sm:justify-end gap-4">
              <div className="flex sm:hidden items-center gap-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span className="font-mono text-xs">{currentTime}</span>
              </div>
              
              <div className="hidden sm:flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span className="font-mono">{currentTime}</span>
              </div>
              
              <div className="flex items-center gap-2">
                <User className="h-5 w-5 text-muted-foreground" />
                <span className="text-sm font-medium">{currentUser}</span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={signOut}
                  className="ml-2 text-muted-foreground hover:text-foreground"
                >
                  <LogOut className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="space-y-6">
          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard
              title="Penjualan Hari Ini"
              value={stats.todaySales}
              icon={DollarSign}
              format="currency"
              trend={{
                value: 12.5,
                isPositive: true,
                label: "vs kemarin"
              }}
              description="Target: Rp 3.000.000"
            />
            
            <StatCard
              title="Total Pemasukan"
              value={stats.totalIncome}
              icon={TrendingUp}
              format="currency"
              trend={{
                value: 8.2,
                isPositive: true,
                label: "bulan ini"
              }}
              description="Bulan berjalan"
            />
            
            <StatCard
              title="Total Pengeluaran"
              value={stats.totalExpenses}
              icon={TrendingDown}
              format="currency"
              trend={{
                value: 3.1,
                isPositive: false,
                label: "vs bulan lalu"
              }}
              description="Termasuk operasional"
            />
            
            <StatCard
              title="Jumlah Transaksi"
              value={stats.transactionCount}
              icon={ShoppingCart}
              trend={{
                value: 15.3,
                isPositive: true,
                label: "vs kemarin"
              }}
              description="Transaksi hari ini"
            />
          </div>

          {/* Charts and Tables */}
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            {/* Sales Chart */}
            <SalesChart data={salesData} />
            
            {/* Recent Transactions */}
            <RecentTransactions transactions={recentTransactions} />
          </div>

          {/* Welcome Message */}
          <div className="bg-white rounded-lg border p-6">
            <h2 className="text-lg font-semibold mb-2">Selamat Datang di BitPOS Dashboard!</h2>
            <p className="text-muted-foreground">
              Dashboard ini menampilkan ringkasan aktivitas toko Anda hari ini. 
              Fitur lengkap sedang dalam pengembangan.
            </p>
          </div>
        </div>
      </main>

      {/* Mobile Time Display */}
      <div className="sm:hidden fixed bottom-4 left-4 bg-background border rounded-lg px-3 py-2 shadow-lg z-10">
        <div className="flex items-center gap-2 text-sm">
          <Clock className="h-4 w-4 text-muted-foreground" />
          <span className="font-mono text-xs">{currentTime}</span>
        </div>
      </div>
    </div>
  )
}