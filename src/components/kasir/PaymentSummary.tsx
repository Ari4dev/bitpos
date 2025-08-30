"use client"

import { useState, useEffect } from "react"
import { Calculator, CreditCard } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CartItem } from "@/lib/types"
import { formatCurrency } from "@/lib/utils"

interface PaymentSummaryProps {
  items: CartItem[]
  onPayment: (amountPaid: number) => void
}

export function PaymentSummary({ items, onPayment }: PaymentSummaryProps) {
  const [amountPaid, setAmountPaid] = useState<string>("")
  const [showCalculator, setShowCalculator] = useState(false)

  const total = items.reduce((sum, item) => sum + item.subtotal, 0)
  const amountPaidNumber = parseFloat(amountPaid) || 0
  const change = amountPaidNumber - total

  // Quick amount buttons
  const quickAmounts = [50000, 100000, 200000, 500000]

  const handleQuickAmount = (amount: number) => {
    setAmountPaid(amount.toString())
  }

  const handleExactAmount = () => {
    setAmountPaid(total.toString())
  }

  const handlePayment = () => {
    if (amountPaidNumber >= total) {
      onPayment(amountPaidNumber)
      setAmountPaid("")
    }
  }

  const isPaymentValid = amountPaidNumber >= total && items.length > 0

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle className="text-lg font-semibold flex items-center gap-2">
            <CreditCard className="h-5 w-5" />
            Pembayaran
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Total Section */}
          <div className="space-y-3">
            <div className="flex justify-between items-center py-2 border-b">
              <span className="text-sm text-muted-foreground">
                Total Item ({items.length})
              </span>
              <span className="font-medium">{formatCurrency(total)}</span>
            </div>
            
            <div className="flex justify-between items-center py-2">
              <span className="text-lg font-semibold">Total Bayar</span>
              <span className="text-2xl font-bold text-primary">
                {formatCurrency(total)}
              </span>
            </div>
          </div>

          {/* Payment Input Section */}
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground mb-2 block">
                Uang Diterima
              </label>
              <Input
                type="number"
                placeholder="0"
                value={amountPaid}
                onChange={(e) => setAmountPaid(e.target.value)}
                className="text-right text-lg font-semibold"
              />
            </div>

            {/* Quick Amount Buttons */}
            <div className="grid grid-cols-2 gap-2">
              {quickAmounts.map((amount) => (
                <Button
                  key={amount}
                  variant="outline"
                  onClick={() => handleQuickAmount(amount)}
                  className="text-sm"
                >
                  {formatCurrency(amount)}
                </Button>
              ))}
            </div>

            <Button
              variant="secondary"
              onClick={handleExactAmount}
              className="w-full"
              disabled={total === 0}
            >
              Pas ({formatCurrency(total)})
            </Button>
          </div>

          {/* Change Display */}
          {amountPaidNumber > 0 && (
            <div className="space-y-2">
              <div className="flex justify-between items-center py-2">
                <span className="text-sm text-muted-foreground">Kembalian</span>
                <span className={`font-semibold text-lg ${
                  change >= 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  {formatCurrency(Math.max(0, change))}
                </span>
              </div>
              {change < 0 && (
                <p className="text-sm text-red-600">
                  Uang kurang {formatCurrency(Math.abs(change))}
                </p>
              )}
            </div>
          )}

          {/* Payment Button */}
          <Button
            onClick={handlePayment}
            disabled={!isPaymentValid}
            variant="destructive"
            size="lg"
            className="w-full text-lg font-semibold"
          >
            {items.length === 0 
              ? "Tambahkan Produk Dulu" 
              : amountPaidNumber < total 
                ? "Uang Belum Cukup" 
                : "BAYAR"
            }
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}