"use client"

import { useState } from "react"
import { Minus, Plus, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { CartItem } from "@/lib/types"
import { formatCurrency } from "@/lib/utils"

interface CartTableProps {
  items: CartItem[]
  onUpdateQuantity: (itemId: string, quantity: number) => void
  onRemoveItem: (itemId: string) => void
}

export function CartTable({ items, onUpdateQuantity, onRemoveItem }: CartTableProps) {
  const [editingQuantity, setEditingQuantity] = useState<string | null>(null)
  const [tempQuantity, setTempQuantity] = useState<string>("")

  const handleQuantityEdit = (itemId: string, currentQuantity: number) => {
    setEditingQuantity(itemId)
    setTempQuantity(currentQuantity.toString())
  }

  const handleQuantitySubmit = (itemId: string) => {
    const quantity = parseInt(tempQuantity)
    if (quantity > 0) {
      onUpdateQuantity(itemId, quantity)
    }
    setEditingQuantity(null)
    setTempQuantity("")
  }

  const handleQuantityCancel = () => {
    setEditingQuantity(null)
    setTempQuantity("")
  }

  const handleIncrement = (itemId: string, currentQuantity: number) => {
    onUpdateQuantity(itemId, currentQuantity + 1)
  }

  const handleDecrement = (itemId: string, currentQuantity: number) => {
    if (currentQuantity > 1) {
      onUpdateQuantity(itemId, currentQuantity - 1)
    }
  }

  if (items.length === 0) {
    return (
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="text-lg font-semibold">Keranjang Belanja</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            <p>Keranjang masih kosong</p>
            <p className="text-sm">Scan atau cari produk untuk menambahkan ke keranjang</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-lg font-semibold">
          Keranjang Belanja ({items.length} item)
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[40%]">Produk</TableHead>
                <TableHead className="text-right w-[20%]">Harga</TableHead>
                <TableHead className="text-center w-[25%]">Qty</TableHead>
                <TableHead className="text-right w-[20%]">Subtotal</TableHead>
                <TableHead className="w-[5%]"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium">{item.product.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {item.product.barcode}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    {formatCurrency(item.product.price)}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center justify-center gap-1">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => handleDecrement(item.id, item.quantity)}
                        disabled={item.quantity <= 1}
                      >
                        <Minus className="h-4 w-4" />
                      </Button>
                      
                      {editingQuantity === item.id ? (
                        <Input
                          type="number"
                          value={tempQuantity}
                          onChange={(e) => setTempQuantity(e.target.value)}
                          onBlur={() => handleQuantitySubmit(item.id)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              handleQuantitySubmit(item.id)
                            } else if (e.key === 'Escape') {
                              handleQuantityCancel()
                            }
                          }}
                          className="w-16 h-8 text-center"
                          autoFocus
                        />
                      ) : (
                        <Button
                          variant="ghost"
                          className="h-8 w-16 text-center p-0"
                          onClick={() => handleQuantityEdit(item.id, item.quantity)}
                        >
                          {item.quantity}
                        </Button>
                      )}
                      
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8"
                        onClick={() => handleIncrement(item.id, item.quantity)}
                      >
                        <Plus className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                  <TableCell className="text-right font-medium">
                    {formatCurrency(item.subtotal)}
                  </TableCell>
                  <TableCell>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 text-destructive hover:text-destructive"
                      onClick={() => onRemoveItem(item.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}