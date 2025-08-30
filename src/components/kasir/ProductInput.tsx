"use client"

import { useState, useCallback } from "react"
import { Search, Scan } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Product } from "@/lib/types"

interface ProductInputProps {
  onProductSelect: (product: Product) => void
}

// Sample products data - in real app this would come from database
const sampleProducts: Product[] = [
  { id: "1", name: "Coca Cola 330ml", price: 5000, barcode: "1234567890123", stock: 50 },
  { id: "2", name: "Indomie Goreng", price: 3500, barcode: "2345678901234", stock: 100 },
  { id: "3", name: "Teh Botol Sosro", price: 4000, barcode: "3456789012345", stock: 30 },
  { id: "4", name: "Aqua 600ml", price: 3000, barcode: "4567890123456", stock: 75 },
  { id: "5", name: "Chitato Sapi Panggang", price: 8500, barcode: "5678901234567", stock: 25 },
]

export function ProductInput({ onProductSelect }: ProductInputProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [searchResults, setSearchResults] = useState<Product[]>([])
  const [isSearching, setIsSearching] = useState(false)

  const handleSearch = useCallback((term: string) => {
    setSearchTerm(term)
    setIsSearching(term.length > 0)
    
    if (term.length === 0) {
      setSearchResults([])
      return
    }

    // Simulate search - filter by name or barcode
    const results = sampleProducts.filter(product => 
      product.name.toLowerCase().includes(term.toLowerCase()) ||
      product.barcode?.includes(term) ||
      product.id === term
    )
    
    setSearchResults(results)
  }, [])

  const handleProductClick = (product: Product) => {
    onProductSelect(product)
    setSearchTerm("")
    setSearchResults([])
    setIsSearching(false)
  }

  const handleScanClick = () => {
    // Simulate barcode scan - in real app this would open camera/scanner
    const randomProduct = sampleProducts[Math.floor(Math.random() * sampleProducts.length)]
    onProductSelect(randomProduct)
    setSearchTerm("")
    setSearchResults([])
    setIsSearching(false)
  }

  return (
    <Card className="w-full">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold">Scan atau Cari Produk</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              type="text"
              placeholder="Ketik nama produk atau scan barcode..."
              value={searchTerm}
              onChange={(e) => handleSearch(e.target.value)}
              className="pl-10"
            />
          </div>
          <Button 
            onClick={handleScanClick}
            variant="outline"
            size="default"
            className="px-3"
          >
            <Scan className="h-4 w-4" />
          </Button>
        </div>

        {isSearching && (
          <div className="border rounded-md bg-background max-h-60 overflow-y-auto">
            {searchResults.length > 0 ? (
              <div className="p-2">
                {searchResults.map((product) => (
                  <div
                    key={product.id}
                    onClick={() => handleProductClick(product)}
                    className="p-3 hover:bg-accent rounded-md cursor-pointer transition-colors"
                  >
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-medium">{product.name}</p>
                        <p className="text-sm text-muted-foreground">
                          Stock: {product.stock} | {product.barcode}
                        </p>
                      </div>
                      <p className="font-semibold text-primary">
                        Rp {product.price.toLocaleString('id-ID')}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-4 text-center text-muted-foreground">
                Produk tidak ditemukan
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  )
}