import { createClient } from '@/shared/lib/supabase/client'
import type { DashboardStats } from '@/shared/types/database.types'

export const statsService = {
  /**
   * Get dashboard statistics for the current user
   */
  async getStats(): Promise<DashboardStats> {
    const supabase = createClient()

    // Get all tasks
    const { data: tasks, error } = await supabase
      .from('tasks')
      .select('*')

    if (error) throw error

    const now = new Date()
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    const startOfWeek = new Date(today)
    startOfWeek.setDate(today.getDate() - today.getDay())

    // Calculate stats
    const totalActive = tasks.filter((t) => !t.completed).length

    const completedToday = tasks.filter((t) => {
      if (!t.completed_at) return false
      const completedDate = new Date(t.completed_at)
      return completedDate >= today
    }).length

    const overdue = tasks.filter((t) => {
      if (t.completed || !t.due_date) return false
      return new Date(t.due_date) < now
    }).length

    const thisWeek = tasks.filter((t) => {
      if (!t.due_date || t.completed) return false
      const dueDate = new Date(t.due_date)
      return dueDate >= startOfWeek && dueDate < new Date(startOfWeek.getTime() + 7 * 24 * 60 * 60 * 1000)
    }).length

    return {
      totalActive,
      completedToday,
      overdue,
      thisWeek,
    }
  },
}
