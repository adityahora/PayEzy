'use client'

import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { LogOut, ChevronDown, Copy } from 'lucide-react'
import Link from 'next/link'
import type { User } from '@supabase/supabase-js'

interface NavbarProps {
  user: User
}

export function Navbar({ user }: NavbarProps) {
  const router = useRouter()

  const handleLogout = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/auth/login')
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
  }

  const skyPayId = user.id
  const qpayKey = `qpk_${user.id.slice(0, 12)}`

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-card text-card-foreground">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 lg:px-6">
        <div className="flex items-center gap-4">
          <Link href="/" className="flex items-center gap-2 text-lg font-semibold hover:opacity-80 transition-opacity">
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary text-primary-foreground text-xs font-bold">
              Q
            </div>
            <span>Qpay</span>
          </Link>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="gap-1.5 text-xs">
                My IDs
                <ChevronDown className="h-3.5 w-3.5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-72">
              <DropdownMenuLabel className="text-xs text-muted-foreground font-normal">Your credentials</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="flex flex-col items-start gap-1 cursor-pointer" onClick={() => copyToClipboard(skyPayId)}>
                <span className="text-xs font-medium">SkyPay ID</span>
                <span className="font-mono text-xs text-muted-foreground break-all">{skyPayId}</span>
                <span className="text-xs text-primary flex items-center gap-1"><Copy className="h-3 w-3" /> Click to copy</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="flex flex-col items-start gap-1 cursor-pointer" onClick={() => copyToClipboard(qpayKey)}>
                <span className="text-xs font-medium">Qpay Key</span>
                <span className="font-mono text-xs text-muted-foreground">{qpayKey}</span>
                <span className="text-xs text-primary flex items-center gap-1"><Copy className="h-3 w-3" /> Click to copy</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="flex items-center gap-3">
          <span className="hidden text-sm text-muted-foreground sm:inline">
            {user.email}
          </span>
          <Button variant="ghost" size="sm" onClick={handleLogout} className="gap-2">
            <LogOut className="h-4 w-4" />
            <span className="hidden sm:inline">Logout</span>
          </Button>
        </div>
      </div>
    </header>
  )
}
