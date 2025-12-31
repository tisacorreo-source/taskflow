'use client'

import React from 'react'
import { Button } from '@/shared/components/ui/Button'

interface EmptyStateProps {
  onCreateTask?: () => void
}

export function EmptyState({ onCreateTask }: EmptyStateProps) {
  return (
    <div className="text-center py-12">
      <svg
        className="mx-auto h-24 w-24 text-gray-400"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"
        />
      </svg>

      <h3 className="mt-4 text-lg font-medium text-gray-900">
        No hay tareas
      </h3>
      <p className="mt-2 text-sm text-gray-500">
        Comienza creando tu primera tarea y organiza tu trabajo.
      </p>

      {onCreateTask && (
        <div className="mt-6">
          <Button onClick={onCreateTask}>
            Crear primera tarea
          </Button>
        </div>
      )}
    </div>
  )
}
