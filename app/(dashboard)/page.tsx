'use client'

import { useState } from 'react'
import { StatsCards } from '@/features/dashboard/components/StatsCards'
import { TaskList } from '@/features/tasks/components/TaskList'
import { TaskForm } from '@/features/tasks/components/TaskForm'
import { TaskFilters } from '@/features/tasks/components/TaskFilters'
import { CategoryForm } from '@/features/categories/components/CategoryForm'
import { useTasks } from '@/features/tasks/hooks/useTasks'
import { Button } from '@/shared/components/ui/Button'
import type { TaskWithCategory } from '@/features/tasks/types/task.types'
import type { Category } from '@/shared/types/database.types'

export default function DashboardPage() {
  const {
    tasks,
    isLoading,
    error,
    filters,
    setFilters,
    loadTasks,
    toggleComplete,
    deleteTask,
  } = useTasks()

  const [isTaskFormOpen, setIsTaskFormOpen] = useState(false)
  const [isCategoryFormOpen, setIsCategoryFormOpen] = useState(false)
  const [editingTask, setEditingTask] = useState<TaskWithCategory | null>(null)
  const [editingCategory, setEditingCategory] = useState<Category | null>(null)

  const handleEditTask = (task: TaskWithCategory) => {
    setEditingTask(task)
    setIsTaskFormOpen(true)
  }

  const handleCreateTask = () => {
    setEditingTask(null)
    setIsTaskFormOpen(true)
  }

  const handleTaskFormSuccess = () => {
    loadTasks()
    setIsTaskFormOpen(false)
    setEditingTask(null)
  }

  const handleCategoryFormSuccess = () => {
    loadTasks()
    setIsCategoryFormOpen(false)
    setEditingCategory(null)
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-1">
            Gestiona tus tareas y mantente productivo
          </p>
        </div>
        <div className="flex gap-3">
          <Button
            variant="secondary"
            onClick={() => setIsCategoryFormOpen(true)}
          >
            Nueva Categoría
          </Button>
          <Button onClick={handleCreateTask}>
            Nueva Tarea
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <StatsCards />

      {/* Filters */}
      <TaskFilters filters={filters} onFiltersChange={setFilters} />

      {/* Task List */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Mis Tareas</h2>
        <TaskList
          tasks={tasks}
          isLoading={isLoading}
          error={error}
          onToggleComplete={toggleComplete}
          onEdit={handleEditTask}
          onDelete={deleteTask}
          onCreateTask={handleCreateTask}
        />
      </div>

      {/* Modals */}
      <TaskForm
        isOpen={isTaskFormOpen}
        onClose={() => {
          setIsTaskFormOpen(false)
          setEditingTask(null)
        }}
        onSuccess={handleTaskFormSuccess}
        task={editingTask}
      />

      <CategoryForm
        isOpen={isCategoryFormOpen}
        onClose={() => {
          setIsCategoryFormOpen(false)
          setEditingCategory(null)
        }}
        onSuccess={handleCategoryFormSuccess}
        category={editingCategory}
      />
    </div>
  )
}
