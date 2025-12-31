export type Profile = {
  id: string
  full_name: string | null
  avatar_url: string | null
  created_at: string
}

export type Category = {
  id: string
  user_id: string
  name: string
  color: string
  order_index: number
  created_at: string
}

export type Task = {
  id: string
  user_id: string
  category_id: string | null
  title: string
  description: string | null
  priority: 'baja' | 'media' | 'alta'
  completed: boolean
  due_date: string | null
  order_index: number
  completed_at: string | null
  created_at: string
  updated_at: string
}

export type DashboardStats = {
  totalActive: number
  completedToday: number
  overdue: number
  thisWeek: number
}
