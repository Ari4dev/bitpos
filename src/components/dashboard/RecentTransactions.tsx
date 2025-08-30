"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { RecentTransaction } from "@/lib/types"
import { formatCurrency } from "@/lib/utils"

interface RecentTransactionsProps {
  transactions: RecentTransaction[]
}

export function RecentTransactions({ transactions }: RecentTransactionsProps) {
  const getStatusBadge = (status: RecentTransaction['status']) => {
    const variants = {
      completed: 'default',
      pending: 'secondary',
      cancelled: 'destructive'
    } as const

    const labels = {
      completed: 'Selesai',
      pending: 'Pending',
      cancelled: 'Batal'
    }

    return (
      <Badge variant={variants[status]}>
        {labels[status]}
      </Badge>
    )
  }

  const formatItems = (items: string[]) => {
    if (items.length <= 2) {
      return items.join(', ')
    }
    return `${items.slice(0, 2).join(', ')} +${items.length - 2} lainnya`
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">Transaksi Terakhir</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[120px]">Waktu</TableHead>
                <TableHead className="hidden sm:table-cell">ID Transaksi</TableHead>
                <TableHead>Item</TableHead>
                <TableHead className="text-right">Total</TableHead>
                <TableHead className="hidden md:table-cell">Kasir</TableHead>
                <TableHead className="w-[80px]">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                    Belum ada transaksi hari ini
                  </TableCell>
                </TableRow>
              ) : (
                transactions.map((transaction) => (
                  <TableRow key={transaction.id} className="hover:bg-muted/50">
                    <TableCell className="font-mono text-sm">
                      {transaction.timestamp.toLocaleTimeString('id-ID', {
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </TableCell>
                    <TableCell className="font-mono text-sm hidden sm:table-cell">
                      {transaction.id}
                    </TableCell>
                    <TableCell>
                      <div className="max-w-[150px] sm:max-w-[200px]">
                        <span className="text-sm">
                          {formatItems(transaction.items)}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right font-medium">
                      {formatCurrency(transaction.total)}
                    </TableCell>
                    <TableCell className="hidden md:table-cell">
                      <span className="text-sm">{transaction.cashier}</span>
                    </TableCell>
                    <TableCell>
                      {getStatusBadge(transaction.status)}
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
        
        {transactions.length > 0 && (
          <div className="mt-4 text-center">
            <button className="text-sm text-primary hover:underline">
              Lihat semua transaksi
            </button>
          </div>
        )}
      </CardContent>
    </Card>
  )
}