"use client"

import { useState } from "react"
import { Printer, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Transaction } from "@/lib/types"
import { formatCurrency } from "@/lib/utils"

interface PrintButtonProps {
  transaction: Transaction | null
  onPrint?: () => void
}

export function PrintButton({ transaction, onPrint }: PrintButtonProps) {
  const [isPrinting, setIsPrinting] = useState(false)
  const [showPreview, setShowPreview] = useState(false)

  const handlePrint = async () => {
    if (!transaction) return

    setIsPrinting(true)
    
    // Simulate print process
    setTimeout(() => {
      setIsPrinting(false)
      onPrint?.()
      // In real app, this would trigger Web Bluetooth printing
      console.log("Printing receipt for transaction:", transaction.id)
    }, 2000)
  }

  const receiptContent = transaction ? (
    <div className="font-mono text-sm space-y-2 bg-white p-4 max-w-sm mx-auto">
      <div className="text-center border-b pb-2">
        <h3 className="font-bold">TOKO BITPOS</h3>
        <p className="text-xs">Jl. Contoh No. 123</p>
        <p className="text-xs">Telp: 0812-3456-7890</p>
      </div>
      
      <div className="text-xs">
        <p>Tanggal: {transaction.timestamp.toLocaleDateString('id-ID')}</p>
        <p>Waktu: {transaction.timestamp.toLocaleTimeString('id-ID')}</p>
        <p>Kasir: Admin</p>
        <p>No. Transaksi: {transaction.id}</p>
      </div>

      <div className="border-t border-b py-2 space-y-1">
        {transaction.items.map((item, index) => (
          <div key={index}>
            <div className="flex justify-between">
              <span className="truncate">{item.product.name}</span>
              <span>{formatCurrency(item.product.price)}</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="ml-2">{item.quantity} x {formatCurrency(item.product.price)}</span>
              <span>{formatCurrency(item.subtotal)}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-1">
        <div className="flex justify-between font-bold">
          <span>TOTAL:</span>
          <span>{formatCurrency(transaction.total)}</span>
        </div>
        <div className="flex justify-between">
          <span>Bayar:</span>
          <span>{formatCurrency(transaction.amountPaid)}</span>
        </div>
        <div className="flex justify-between">
          <span>Kembalian:</span>
          <span>{formatCurrency(transaction.change)}</span>
        </div>
      </div>

      <div className="text-center text-xs pt-2 border-t">
        <p>Terima kasih atas kunjungan Anda!</p>
        <p>Barang yang sudah dibeli tidak dapat dikembalikan</p>
      </div>
    </div>
  ) : null

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold flex items-center gap-2">
          <Printer className="h-5 w-5" />
          Cetak Struk
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex gap-2">
          <Dialog>
            <DialogTrigger asChild>
              <Button 
                variant="outline" 
                className="flex-1"
                disabled={!transaction}
              >
                <FileText className="h-4 w-4 mr-2" />
                Preview
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Preview Struk</DialogTitle>
                <DialogDescription>
                  Preview struk sebelum dicetak
                </DialogDescription>
              </DialogHeader>
              {receiptContent}
            </DialogContent>
          </Dialog>

          <Button
            onClick={handlePrint}
            disabled={!transaction || isPrinting}
            className="flex-1"
          >
            <Printer className="h-4 w-4 mr-2" />
            {isPrinting ? "Mencetak..." : "Cetak"}
          </Button>
        </div>

        {!transaction && (
          <p className="text-sm text-muted-foreground text-center">
            Selesaikan transaksi untuk mencetak struk
          </p>
        )}

        {transaction && (
          <div className="text-xs text-muted-foreground space-y-1">
            <p>• Pastikan printer thermal sudah terhubung</p>
            <p>• Periksa kertas struk sebelum mencetak</p>
            <p>• Struk akan dicetak via Web Bluetooth</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}