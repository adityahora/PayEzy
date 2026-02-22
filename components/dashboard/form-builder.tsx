'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Save, X } from 'lucide-react'
import type { User } from '@supabase/supabase-js'

interface FormBuilderProps {
  user: User
  onFormCreated: () => void
  onCancel: () => void
}

export function FormBuilder({ user, onFormCreated, onCancel }: FormBuilderProps) {
  const [formId, setFormId] = useState('')
  const [paymentAmount, setPaymentAmount] = useState('')
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSave = async () => {
    if (!formId.trim()) {
      setError('Form ID is required')
      return
    }

    setIsSaving(true)
    setError(null)

    const supabase = createClient()

    try {
      const { error: formError } = await supabase
        .from('forms')
        .insert({
          user_id: user.id,
          title: formId.trim(),
          fields: [],
        })

      if (formError) throw formError

      onFormCreated()
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to create form')
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="rounded-lg border border-border bg-card p-6">
      <div className="mb-6 flex items-center justify-between">
        <h3 className="font-semibold text-foreground">New Form</h3>
        <button onClick={onCancel} className="text-muted-foreground hover:text-foreground">
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="flex flex-col gap-4">
        <div className="grid gap-1.5">
          <Label htmlFor="form-id">Form ID</Label>
          <Input
            id="form-id"
            value={formId}
            onChange={(e) => setFormId(e.target.value)}
            placeholder="e.g. registration-form-2024"
          />
        </div>

        <div className="grid gap-1.5">
          <Label htmlFor="payment-amount">Payment Amount</Label>
          <Input
            id="payment-amount"
            type="number"
            step="0.01"
            min="0"
            value={paymentAmount}
            onChange={(e) => setPaymentAmount(e.target.value)}
            placeholder="0.00"
          />
        </div>

        {error && <p className="text-sm text-destructive">{error}</p>}

        <div className="flex justify-end gap-2 pt-2">
          <Button variant="outline" size="sm" onClick={onCancel}>Cancel</Button>
          <Button size="sm" onClick={handleSave} disabled={isSaving} className="gap-2">
            <Save className="h-4 w-4" />
            {isSaving ? 'Saving...' : 'Create Form'}
          </Button>
        </div>
      </div>
    </div>
  )
}
