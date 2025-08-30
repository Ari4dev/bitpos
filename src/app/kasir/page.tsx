"use client"

import { useState, useEffect } from "react"
import { Clock, ShoppingCart, DollarSign, LogOut, User } from "lucide-react"
import { ProductInput } from "@/components/kasir/ProductInput"
import { CartTable } from "@/components/kasir/CartTable"
import { PaymentSummary } from "@/components/kasir/PaymentSummary"
import { PrintButton } from "@/components/kasir/PrintButton"
import { Button } from "@/components/ui/button"
import { Product, CartItem, Transaction } from "@/lib/types"
import { formatTime, formatCurrency } from "@/lib/utils"
import { useAuth } from "@/context/AuthProvider"

export default function KasirPage() {
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [currentTime, setCurrentTime] = useState<string>("")
  const [lastTransaction, setLastTransaction] = useState<Transaction | null>(null)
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

  const handleProductSelect = (product: Product) => {
    setCartItems(currentItems => {
      const existingItem = currentItems.find(item => item.product.id === product.id)
      
      if (existingItem) {
        // Update quantity if product already exists
        return currentItems.map(item =>
          item.product.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1,
                subtotal: (item.quantity + 1) * item.product.price
              }
            : item
        )
      } else {
        // Add new item to cart
        const newItem: CartItem = {
          id: `${product.id}-${Date.now()}`,
          product,
          quantity: 1,
          subtotal: product.price
        }
        return [...currentItems, newItem]
      }
    })
  }

  const handleUpdateQuantity = (itemId: string, quantity: number) => {
    setCartItems(currentItems =>
      currentItems.map(item =>
        item.id === itemId
          ? {
              ...item,
              quantity,
              subtotal: quantity * item.product.price
            }
          : item
      )
    )
  }

  const handleRemoveItem = (itemId: string) => {
    setCartItems(currentItems =>
      currentItems.filter(item => item.id !== itemId)
    )
  }

  const handlePayment = (amountPaid: number) => {
    const total = cartItems.reduce((sum, item) => sum + item.subtotal, 0)
    const change = amountPaid - total

    const transaction: Transaction = {
      id: `TRX-${Date.now()}`,
      items: [...cartItems],
      total,
      amountPaid,
      change,
      timestamp: new Date()
    }

    // Save transaction (in real app, save to database)
    setLastTransaction(transaction)
    
    // Clear cart
    setCartItems([])
    
    // Show success message
    alert(`Pembayaran berhasil!\nTotal: ${formatCurrency(total)}\nBayar: ${formatCurrency(amountPaid)}\nKembalian: ${formatCurrency(change)}`)
  }

  const handlePrint = () => {
    // Reset last transaction after printing
    setLastTransaction(null)
  }

  const totalAmount = cartItems.reduce((sum, item) => sum + item.subtotal, 0)

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="bg-primary rounded-lg p-2">
                <ShoppingCart className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">BitPOS</h1>
                <p className="text-sm text-muted-foreground">Kasir Penjualan</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3 sm:gap-6">
              <div className="hidden md:flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span className="font-mono">{currentTime}</span>
              </div>
              
              <div className="flex items-center gap-4 text-sm">
                <div className="text-center">
                  <p className="text-muted-foreground text-xs sm:text-sm">Item</p>
                  <p className="font-semibold">{cartItems.length}</p>
                </div>
                <div className="text-center">
                  <p className="text-muted-foreground text-xs sm:text-sm">Total</p>
                  <p className="font-semibold text-primary text-sm sm:text-base">
                    {formatCurrency(totalAmount)}
                  </p>
                </div>
                <div className="flex items-center gap-2 ml-4">
                  <User className="h-4 w-4 text-muted-foreground" />
                  <span className="text-xs sm:text-sm font-medium">
                    {user?.full_name || user?.email || "Kasir"}
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={signOut}
                    className="text-muted-foreground hover:text-foreground p-1"
                  >
                    <LogOut className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Left Column - Product Input & Cart */}
          <div className="xl:col-span-2 space-y-6">
            <ProductInput onProductSelect={handleProductSelect} />
            <CartTable
              items={cartItems}
              onUpdateQuantity={handleUpdateQuantity}
              onRemoveItem={handleRemoveItem}
            />
          </div>

          {/* Right Column - Payment & Print */}
          <div className="space-y-6">
            <PaymentSummary
              items={cartItems}
              onPayment={handlePayment}
            />
            <PrintButton
              transaction={lastTransaction}
              onPrint={handlePrint}
            />
          </div>
        </div>
      </main>

      {/* Mobile Time Display */}
      <div className="md:hidden fixed bottom-4 left-4 bg-background border rounded-lg px-3 py-2 shadow-lg z-10">
        <div className="flex items-center gap-2 text-sm">
          <Clock className="h-4 w-4 text-muted-foreground" />
          <span className="font-mono text-xs">{currentTime}</span>
        </div>
      </div>
    </div>
  )
}