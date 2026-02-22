'use client'

import { useState } from 'react'
import { Navbar } from '@/components/dashboard/navbar'
import { FormsSection } from '@/components/dashboard/forms-section'
import { PaymentsSection } from '@/components/dashboard/payments-section'
import { Separator } from '@/components/ui/separator'
import type { User } from '@supabase/supabase-js'

interface DashboardClientProps {
  user: User
}

export function DashboardClient({ user }: DashboardClientProps) {
  const [paymentsRefreshKey, setPaymentsRefreshKey] = useState(0)

  const handleFormsChange = () => {
    setPaymentsRefreshKey((prev) => prev + 1)
  }

  return (
    <div className="min-h-svh bg-background">
      <Navbar user={user} />
      <main className="mx-auto max-w-7xl px-4 py-8 lg:px-6">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
          <p className="text-sm text-muted-foreground">
            Manage your forms and payment records
          </p>
        </div>

        <FormsSection user={user} onFormsChange={handleFormsChange} />

        <Separator className="my-8" />

        <PaymentsSection refreshKey={paymentsRefreshKey} />
      </main>
    </div>
  )
}
