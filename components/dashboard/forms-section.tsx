'use client'

import { useState } from 'react'
import { createClient } from '@/lib/supabase/client'
import useSWR from 'swr'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Plus, FileText } from 'lucide-react'
import { FormBuilder } from './form-builder'
import type { User } from '@supabase/supabase-js'

interface Form {
  id: string
  title: string
  description: string | null
  fields: unknown[]
  created_at: string
}

interface FormsSectionProps {
  user: User
  onFormsChange: () => void
}

async function fetchForms(): Promise<Form[]> {
  const supabase = createClient()
  const { data, error } = await supabase
    .from('forms')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw error
  return data || []
}

export function FormsSection({ user, onFormsChange }: FormsSectionProps) {
  const [isCreating, setIsCreating] = useState(false)
  const { data: forms, mutate } = useSWR('forms', fetchForms)

  const handleFormCreated = () => {
    setIsCreating(false)
    mutate()
    onFormsChange()
  }

  return (
    <section>
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-foreground">Forms</h2>
          <p className="text-sm text-muted-foreground">
            Create and manage your payment forms
          </p>
        </div>
        {!isCreating && (
          <Button onClick={() => setIsCreating(true)} className="gap-2">
            <Plus className="h-4 w-4" />
            Create Form
          </Button>
        )}
      </div>

      <div className="flex gap-6">
        {/* Existing Forms */}
        {forms && forms.length > 0 && (
          <div className={`grid gap-3 ${isCreating ? 'w-64 shrink-0' : 'flex-1 sm:grid-cols-2 lg:grid-cols-3'}`}>
            {forms.map((form) => (
              <Card key={form.id} className="transition-colors hover:border-primary/30">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                      <FileText className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate font-medium text-foreground">
                        {form.title}
                      </h3>
                      {form.description && (
                        <p className="mt-0.5 truncate text-xs text-muted-foreground">
                          {form.description}
                        </p>
                      )}
                      <p className="mt-1 text-xs text-muted-foreground">
                        {Array.isArray(form.fields) ? form.fields.length : 0} fields
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Form Builder or Empty State */}
        {isCreating ? (
          <div className="flex-1">
            <FormBuilder
              user={user}
              onFormCreated={handleFormCreated}
              onCancel={() => setIsCreating(false)}
            />
          </div>
        ) : forms && forms.length === 0 ? (
          <Card className="flex-1 border-dashed">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                <FileText className="h-6 w-6 text-muted-foreground" />
              </div>
              <h3 className="mt-4 text-sm font-medium text-foreground">
                No forms yet
              </h3>
              <p className="mt-1 text-sm text-muted-foreground">
                Get started by creating your first form
              </p>
              <Button
                onClick={() => setIsCreating(true)}
                className="mt-4 gap-2"
                size="sm"
              >
                <Plus className="h-4 w-4" />
                Create Form
              </Button>
            </CardContent>
          </Card>
        ) : null}
      </div>
    </section>
  )
}
