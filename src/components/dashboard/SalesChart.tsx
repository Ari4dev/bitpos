"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SalesData } from "@/lib/types"
import { formatCurrency } from "@/lib/utils"

interface SalesChartProps {
  data: SalesData[]
  title?: string
}

export function SalesChart({ data, title = "Penjualan 7 Hari Terakhir" }: SalesChartProps) {
  // Find the maximum value for scaling
  const maxSales = Math.max(...data.map(d => d.sales))
  const maxTransactions = Math.max(...data.map(d => d.transactions))

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg font-semibold">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Simple Bar Chart */}
          <div className="space-y-3">
            {data.map((item, index) => (
              <div key={index} className="space-y-1">
                <div className="flex justify-between items-center text-sm">
                  <span className="font-medium">{item.date}</span>
                  <div className="flex gap-4 text-xs text-muted-foreground">
                    <span>{item.transactions} transaksi</span>
                    <span className="font-medium">{formatCurrency(item.sales)}</span>
                  </div>
                </div>
                
                {/* Sales Bar */}
                <div className="space-y-1">
                  <div className="w-full bg-muted rounded-full h-2">
                    <div 
                      className="bg-primary h-2 rounded-full transition-all duration-500"
                      style={{ 
                        width: `${maxSales > 0 ? (item.sales / maxSales) * 100 : 0}%` 
                      }}
                    />
                  </div>
                  
                  {/* Transaction count indicator */}
                  <div className="w-full bg-muted rounded-full h-1">
                    <div 
                      className="bg-secondary h-1 rounded-full transition-all duration-500"
                      style={{ 
                        width: `${maxTransactions > 0 ? (item.transactions / maxTransactions) * 100 : 0}%` 
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Legend */}
          <div className="flex justify-center gap-6 text-xs">
            <div className="flex items-center gap-2">
              <div className="w-3 h-2 bg-primary rounded-full" />
              <span>Penjualan</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-1 bg-secondary rounded-full" />
              <span>Transaksi</span>
            </div>
          </div>

          {/* Summary Stats */}
          <div className="grid grid-cols-2 gap-4 pt-4 border-t">
            <div className="text-center">
              <p className="text-2xl font-bold text-primary">
                {formatCurrency(data.reduce((sum, item) => sum + item.sales, 0))}
              </p>
              <p className="text-xs text-muted-foreground">Total Penjualan</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-secondary-foreground">
                {data.reduce((sum, item) => sum + item.transactions, 0)}
              </p>
              <p className="text-xs text-muted-foreground">Total Transaksi</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}