'use client'

import { useState, useEffect, useCallback } from 'react'
import { taskService } from '../services/taskService'
import type { TaskWithCategory, TaskFilters } from '../types/task.types'

export function useTasks() {
  const [tasks, setTasks] = useState<TaskWithCategory[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [filters, setFilters] = useState<TaskFilters>({
    status: 'all',
  })

  const loadTasks = useCallback(async () => {
    try {
      setIsLoading(true)
      setError(null)
      const data = await taskService.getAll(true)
      setTasks(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al cargar tareas')
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    loadTasks()
  }, [loadTasks])

  const filteredTasks = tasks.filter((task) => {
    // Filter by status
    if (filters.status === 'active' && task.completed) return false
    if (filters.status === 'completed' && !task.completed) return false

    // Filter by category
    if (filters.category && task.category_id !== filters.category) return false

    // Filter by priority
    if (filters.priority && task.priority !== filters.priority) return false

    return true
  })

  const toggleComplete = async (id: string) => {
    try {
      await taskService.toggleComplete(id)
      await loadTasks()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al actualizar tarea')
    }
  }

  const deleteTask = async (id: string) => {
    try {
      await taskService.delete(id)
      await loadTasks()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al eliminar tarea')
    }
  }

  return {
    tasks: filteredTasks,
    allTasks: tasks,
    isLoading,
    error,
    filters,
    setFilters,
    loadTasks,
    toggleComplete,
    deleteTask,
  }
}
