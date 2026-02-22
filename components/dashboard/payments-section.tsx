'use client'

import { Card, CardContent } from '@/components/ui/card'
import { CreditCard } from 'lucide-react'

export function PaymentsSection({ refreshKey }: { refreshKey: number }) {
  void refreshKey

  return (
    <section>
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-foreground">Payments</h2>
        <p className="text-sm text-muted-foreground">Track payment records</p>
      </div>

      <Card className="border-dashed">
        <CardContent className="flex flex-col items-center justify-center py-12">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
            <CreditCard className="h-6 w-6 text-muted-foreground" />
          </div>
          <h3 className="mt-4 text-sm font-medium text-foreground">Coming soon</h3>
          <p className="mt-1 text-sm text-muted-foreground">Payment tracking will be available here</p>
        </CardContent>
      </Card>
    </section>
  )
}
