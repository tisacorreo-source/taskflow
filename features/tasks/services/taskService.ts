import { createClient } from '@/shared/lib/supabase/client'
import type { Task } from '@/shared/types/database.types'
import type { CreateTaskInput, UpdateTaskInput } from '@/shared/lib/validators'
import type { TaskWithCategory } from '../types/task.types'

export const taskService = {
  /**
   * Get all tasks for the current user with optional category join
   */
  async getAll(includeCategory = false): Promise<TaskWithCategory[]> {
    const supabase = createClient()

    const { data, error } = await supabase
      .from('tasks')
      .select(includeCategory ? '*, category:categories(id, name, color)' : '*')
      .order('order_index', { ascending: true })
      .order('created_at', { ascending: false })

    if (error) throw error
    // @ts-ignore - Supabase type inference issue with joins
    return (data || []) as TaskWithCategory[]
  },

  /**
   * Get a single task by ID
   */
  async getById(id: string): Promise<Task> {
    const supabase = createClient()

    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .eq('id', id)
      .single()

    if (error) throw error
    return data
  },

  /**
   * Create a new task
   */
  async create(input: CreateTaskInput): Promise<Task> {
    const supabase = createClient()

    // Get the current max order_index
    const { data: maxOrderData } = await supabase
      .from('tasks')
      .select('order_index')
      .order('order_index', { ascending: false })
      .limit(1)
      .single()

    const nextOrderIndex = (maxOrderData?.order_index ?? -1) + 1

    const { data, error } = await supabase
      .from('tasks')
      .insert({
        title: input.title,
        description: input.description || null,
        category_id: input.category_id || null,
        priority: input.priority || 'media',
        due_date: input.due_date || null,
        order_index: nextOrderIndex,
        completed: false,
      })
      .select()
      .single()

    if (error) throw error
    return data
  },

  /**
   * Update an existing task
   */
  async update(id: string, input: UpdateTaskInput): Promise<Task> {
    const supabase = createClient()

    const { data, error } = await supabase
      .from('tasks')
      .update({
        ...input,
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    return data
  },

  /**
   * Toggle task completion status
   */
  async toggleComplete(id: string): Promise<Task> {
    const supabase = createClient()

    // Get current task
    const { data: currentTask, error: fetchError } = await supabase
      .from('tasks')
      .select('completed')
      .eq('id', id)
      .single()

    if (fetchError) throw fetchError

    const newCompleted = !currentTask.completed

    const { data, error } = await supabase
      .from('tasks')
      .update({
        completed: newCompleted,
        completed_at: newCompleted ? new Date().toISOString() : null,
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    return data
  },

  /**
   * Delete a task
   */
  async delete(id: string): Promise<void> {
    const supabase = createClient()

    const { error } = await supabase
      .from('tasks')
      .delete()
      .eq('id', id)

    if (error) throw error
  },

  /**
   * Get tasks by category
   */
  async getByCategory(categoryId: string): Promise<Task[]> {
    const supabase = createClient()

    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .eq('category_id', categoryId)
      .order('order_index', { ascending: true })

    if (error) throw error
    return data || []
  },

  /**
   * Get tasks by priority
   */
  async getByPriority(priority: 'baja' | 'media' | 'alta'): Promise<Task[]> {
    const supabase = createClient()

    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .eq('priority', priority)
      .order('order_index', { ascending: true })

    if (error) throw error
    return data || []
  },

  /**
   * Get active tasks (not completed)
   */
  async getActive(): Promise<Task[]> {
    const supabase = createClient()

    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .eq('completed', false)
      .order('order_index', { ascending: true })

    if (error) throw error
    return data || []
  },

  /**
   * Get completed tasks
   */
  async getCompleted(): Promise<Task[]> {
    const supabase = createClient()

    const { data, error } = await supabase
      .from('tasks')
      .select('*')
      .eq('completed', true)
      .order('completed_at', { ascending: false })

    if (error) throw error
    return data || []
  },
}
