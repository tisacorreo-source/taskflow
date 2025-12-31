'use client'

import React from 'react'
import { Card } from '@/shared/components/ui/Card'
import { Checkbox } from '@/shared/components/ui/Checkbox'
import { Badge } from '@/shared/components/ui/Badge'
import { Button } from '@/shared/components/ui/Button'
import { CategoryBadge } from '@/features/categories/components/CategoryBadge'
import type { TaskWithCategory } from '../types/task.types'
import { cn } from '@/shared/lib/utils'

interface TaskCardProps {
  task: TaskWithCategory
  onToggleComplete: (id: string) => void
  onEdit: (task: TaskWithCategory) => void
  onDelete: (id: string) => void
}

const priorityConfig = {
  baja: { label: 'Baja', variant: 'default' as const },
  media: { label: 'Media', variant: 'warning' as const },
  alta: { label: 'Alta', variant: 'danger' as const },
}

export function TaskCard({ task, onToggleComplete, onEdit, onDelete }: TaskCardProps) {
  const priorityInfo = priorityConfig[task.priority]

  const handleDelete = () => {
    if (window.confirm('¿Estás seguro de eliminar esta tarea?')) {
      onDelete(task.id)
    }
  }

  const formatDate = (dateString: string | null) => {
    if (!dateString) return null
    const date = new Date(dateString)
    return date.toLocaleDateString('es-ES', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    })
  }

  const isOverdue = task.due_date && !task.completed && new Date(task.due_date) < new Date()

  return (
    <Card className={cn(
      'transition-all duration-200',
      task.completed && 'opacity-60'
    )}>
      <div className="flex items-start gap-4">
        <div className="pt-1">
          <Checkbox
            checked={task.completed}
            onChange={() => onToggleComplete(task.id)}
          />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-4 mb-2">
            <h3
              className={cn(
                'text-lg font-medium text-gray-900',
                task.completed && 'line-through text-gray-500'
              )}
            >
              {task.title}
            </h3>

            <div className="flex gap-2 shrink-0">
              <Button
                size="sm"
                variant="ghost"
                onClick={() => onEdit(task)}
              >
                Editar
              </Button>
              <Button
                size="sm"
                variant="danger"
                onClick={handleDelete}
              >
                Eliminar
              </Button>
            </div>
          </div>

          {task.description && (
            <p className="text-gray-600 mb-3 text-sm">
              {task.description}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-2">
            <Badge variant={priorityInfo.variant}>
              {priorityInfo.label}
            </Badge>

            {task.category && (
              <CategoryBadge
                name={task.category.name}
                color={task.category.color}
              />
            )}

            {task.due_date && (
              <Badge variant={isOverdue ? 'danger' : 'default'}>
                {isOverdue && '⚠️ '}
                {formatDate(task.due_date)}
              </Badge>
            )}

            {task.completed && task.completed_at && (
              <Badge variant="success">
                Completada {formatDate(task.completed_at)}
              </Badge>
            )}
          </div>
        </div>
      </div>
    </Card>
  )
}
