import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import { DashboardClient } from './dashboard-client'

export default async function DashboardPage() {
  let user = null

  try {
    const supabase = await createClient()
    const { data } = await supabase.auth.getUser()
    user = data.user
  } catch (error) {
    console.log('[v0] Dashboard getUser error:', error)
  }

  if (!user) {
    redirect('/auth/login')
  }

  return <DashboardClient user={user} />
}
