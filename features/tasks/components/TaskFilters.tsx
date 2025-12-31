'use client'

import React, { useEffect, useState } from 'react'
import { Select } from '@/shared/components/ui/Select'
import { categoryService } from '@/features/categories/services/categoryService'
import type { Category } from '@/shared/types/database.types'
import type { TaskFilters } from '../types/task.types'

interface TaskFiltersProps {
  filters: TaskFilters
  onFiltersChange: (filters: TaskFilters) => void
}

export function TaskFilters({ filters, onFiltersChange }: TaskFiltersProps) {
  const [categories, setCategories] = useState<Category[]>([])

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const data = await categoryService.getAll()
        setCategories(data)
      } catch (err) {
        console.error('Error loading categories:', err)
      }
    }

    loadCategories()
  }, [])

  const statusOptions = [
    { value: 'all', label: 'Todas' },
    { value: 'active', label: 'Activas' },
    { value: 'completed', label: 'Completadas' },
  ]

  const categoryOptions = [
    { value: '', label: 'Todas las categorías' },
    ...categories.map((cat) => ({
      value: cat.id,
      label: cat.name,
    })),
  ]

  const priorityOptions = [
    { value: '', label: 'Todas las prioridades' },
    { value: 'baja', label: 'Baja' },
    { value: 'media', label: 'Media' },
    { value: 'alta', label: 'Alta' },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-gray-50 rounded-lg">
      <Select
        label="Estado"
        options={statusOptions}
        value={filters.status || 'all'}
        onChange={(e) =>
          onFiltersChange({
            ...filters,
            status: e.target.value as 'all' | 'active' | 'completed',
          })
        }
      />

      <Select
        label="Categoría"
        options={categoryOptions}
        value={filters.category || ''}
        onChange={(e) =>
          onFiltersChange({
            ...filters,
            category: e.target.value || undefined,
          })
        }
      />

      <Select
        label="Prioridad"
        options={priorityOptions}
        value={filters.priority || ''}
        onChange={(e) =>
          onFiltersChange({
            ...filters,
            priority: (e.target.value as 'baja' | 'media' | 'alta') || undefined,
          })
        }
      />
    </div>
  )
}
