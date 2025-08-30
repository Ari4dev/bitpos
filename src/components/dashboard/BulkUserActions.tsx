'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Badge } from '@/components/ui/badge'
import { UserProfile } from '@/lib/types'
import { 
  MoreHorizontal, 
  Trash2, 
  UserX, 
  Shield, 
  User,
  AlertTriangle,
  CheckCircle
} from 'lucide-react'
import { toast } from '@/hooks/use-toast'

interface BulkUserActionsProps {
  selectedUsers: UserProfile[]
  onClearSelection: () => void
  onUsersUpdated: () => void
}

export function BulkUserActions({ 
  selectedUsers, 
  onClearSelection, 
  onUsersUpdated 
}: BulkUserActionsProps) {
  const [isLoading, setIsLoading] = useState(false)

  if (selectedUsers.length === 0) {
    return null
  }

  const handleBulkDelete = async () => {
    if (!confirm(`Apakah Anda yakin ingin menghapus ${selectedUsers.length} user yang dipilih?`)) {
      return
    }

    setIsLoading(true)
    try {
      // In a real app, you'd call an API to delete multiple users
      // For demo, we'll just simulate the action
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      toast({
        title: 'Berhasil!',
        description: `${selectedUsers.length} user berhasil dihapus`,
      })
      
      onUsersUpdated()
      onClearSelection()
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Gagal menghapus user',
        description: 'Terjadi kesalahan saat menghapus user',
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleBulkRoleChange = async (newRole: 'admin' | 'kasir') => {
    if (!confirm(`Apakah Anda yakin ingin mengubah role ${selectedUsers.length} user menjadi ${newRole}?`)) {
      return
    }

    setIsLoading(true)
    try {
      // In a real app, you'd call an API to update user roles
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      toast({
        title: 'Berhasil!',
        description: `Role ${selectedUsers.length} user berhasil diubah menjadi ${newRole}`,
      })
      
      onUsersUpdated()
      onClearSelection()
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Gagal mengubah role',
        description: 'Terjadi kesalahan saat mengubah role user',
      })
    } finally {
      setIsLoading(false)
    }
  }

  const adminCount = selectedUsers.filter(u => u.role === 'admin').length
  const kasirCount = selectedUsers.filter(u => u.role === 'kasir').length

  return (
    <div className="flex items-center gap-4 p-4 bg-muted/50 rounded-lg border">
      <div className="flex items-center gap-2">
        <CheckCircle className="h-4 w-4 text-primary" />
        <span className="text-sm font-medium">
          {selectedUsers.length} user dipilih
        </span>
      </div>
      
      <div className="flex items-center gap-2">
        {adminCount > 0 && (
          <Badge variant="destructive" className="text-xs">
            <Shield className="h-3 w-3 mr-1" />
            {adminCount} Admin
          </Badge>
        )}
        {kasirCount > 0 && (
          <Badge variant="secondary" className="text-xs">
            <User className="h-3 w-3 mr-1" />
            {kasirCount} Kasir
          </Badge>
        )}
      </div>

      <div className="flex items-center gap-2 ml-auto">
        <Button
          variant="outline"
          size="sm"
          onClick={onClearSelection}
          disabled={isLoading}
        >
          Batal
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button 
              variant="outline" 
              size="sm" 
              disabled={isLoading}
              className="gap-2"
            >
              <MoreHorizontal className="h-4 w-4" />
              Aksi Bulk
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuLabel>Aksi Bulk</DropdownMenuLabel>
            <DropdownMenuSeparator />
            
            <DropdownMenuItem 
              onClick={() => handleBulkRoleChange('admin')}
              disabled={isLoading}
              className="gap-2"
            >
              <Shield className="h-4 w-4" />
              Jadikan Admin
            </DropdownMenuItem>
            
            <DropdownMenuItem 
              onClick={() => handleBulkRoleChange('kasir')}
              disabled={isLoading}
              className="gap-2"
            >
              <User className="h-4 w-4" />
              Jadikan Kasir
            </DropdownMenuItem>
            
            <DropdownMenuSeparator />
            
            <DropdownMenuItem 
              onClick={handleBulkDelete}
              disabled={isLoading}
              className="gap-2 text-destructive focus:text-destructive"
            >
              <Trash2 className="h-4 w-4" />
              Hapus Semua
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  )
}