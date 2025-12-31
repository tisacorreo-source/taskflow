import { NextResponse } from 'next/server'
import { createClient } from '@/shared/lib/supabase/server'

export async function GET() {
  try {
    const supabase = await createClient()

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

    return NextResponse.json({
      totalActive,
      completedToday,
      overdue,
      thisWeek,
    })
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Error al obtener estadísticas' },
      { status: 500 }
    )
  }
}
