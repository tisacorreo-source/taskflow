'use client'

import React from 'react'
import { TaskCard } from './TaskCard'
import type { TaskWithCategory } from '../types/task.types'
import { LoadingSpinner } from '@/shared/components/ui/LoadingSpinner'
import { EmptyState } from './EmptyState'

interface TaskListProps {
  tasks: TaskWithCategory[]
  isLoading?: boolean
  error?: string | null
  onToggleComplete: (id: string) => void
  onEdit: (task: TaskWithCategory) => void
  onDelete: (id: string) => void
  onCreateTask?: () => void
}

export function TaskList({
  tasks,
  isLoading,
  error,
  onToggleComplete,
  onEdit,
  onDelete,
  onCreateTask,
}: TaskListProps) {
  if (isLoading) {
    return (
      <div className="py-12">
        <LoadingSpinner size="lg" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="p-4 bg-red-50 text-red-600 rounded-lg">
        {error}
      </div>
    )
  }

  if (tasks.length === 0) {
    return <EmptyState onCreateTask={onCreateTask} />
  }

  // Group tasks by category
  const grouped = tasks.reduce((acc, task) => {
    const categoryName = task.category?.name || 'Sin categoría'
    if (!acc[categoryName]) {
      acc[categoryName] = []
    }
    acc[categoryName].push(task)
    return acc
  }, {} as Record<string, TaskWithCategory[]>)

  return (
    <div className="space-y-8">
      {Object.entries(grouped).map(([categoryName, categoryTasks]) => (
        <div key={categoryName}>
          <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            {categoryName}
            <span className="text-sm font-normal text-gray-500">
              ({categoryTasks.length})
            </span>
          </h2>

          <div className="space-y-3">
            {categoryTasks.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onToggleComplete={onToggleComplete}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
