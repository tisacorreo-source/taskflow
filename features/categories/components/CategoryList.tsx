'use client'

import React, { useEffect, useState } from 'react'
import { categoryService } from '../services/categoryService'
import type { Category } from '@/shared/types/database.types'
import { CategoryBadge } from './CategoryBadge'
import { Button } from '@/shared/components/ui/Button'
import { LoadingSpinner } from '@/shared/components/ui/LoadingSpinner'

interface CategoryListProps {
  onEdit?: (category: Category) => void
  onDelete?: (id: string) => void
}

export function CategoryList({ onEdit, onDelete }: CategoryListProps) {
  const [categories, setCategories] = useState<Category[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const loadCategories = async () => {
    try {
      setIsLoading(true)
      setError(null)
      const data = await categoryService.getAll()
      setCategories(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al cargar categorías')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadCategories()
  }, [])

  const handleDelete = async (id: string) => {
    if (!window.confirm('¿Estás seguro de eliminar esta categoría?')) return

    try {
      await categoryService.delete(id)
      await loadCategories()
      onDelete?.(id)
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Error al eliminar categoría')
    }
  }

  if (isLoading) {
    return (
      <div className="py-8">
        <LoadingSpinner />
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

  if (categories.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No hay categorías creadas
      </div>
    )
  }

  return (
    <div className="space-y-2">
      {categories.map((category) => (
        <div
          key={category.id}
          className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <CategoryBadge name={category.name} color={category.color} />

          <div className="flex gap-2">
            {onEdit && (
              <Button
                size="sm"
                variant="ghost"
                onClick={() => onEdit(category)}
              >
                Editar
              </Button>
            )}
            {onDelete && (
              <Button
                size="sm"
                variant="danger"
                onClick={() => handleDelete(category.id)}
              >
                Eliminar
              </Button>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}
