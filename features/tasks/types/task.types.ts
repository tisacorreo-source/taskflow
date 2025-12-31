export type { Task } from '@/shared/types/database.types'

export interface TaskWithCategory {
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
  category?: {
    id: string
    name: string
    color: string
  } | null
}

export type TaskFilters = {
  category?: string
  priority?: 'baja' | 'media' | 'alta'
  status?: 'all' | 'active' | 'completed'
}
