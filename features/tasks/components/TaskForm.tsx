'use client'

import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { CreateTaskSchema, type CreateTaskInput } from '@/shared/lib/validators'
import { taskService } from '../services/taskService'
import { categoryService } from '@/features/categories/services/categoryService'
import type { Task, Category } from '@/shared/types/database.types'
import { Modal } from '@/shared/components/ui/Modal'
import { Input } from '@/shared/components/ui/Input'
import { Select } from '@/shared/components/ui/Select'
import { Textarea } from '@/shared/components/ui/Textarea'
import { Button } from '@/shared/components/ui/Button'

interface TaskFormProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
  task?: Task | null
}

export function TaskForm({ isOpen, onClose, onSuccess, task }: TaskFormProps) {
  const [categories, setCategories] = useState<Category[]>([])

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<CreateTaskInput>({
    resolver: zodResolver(CreateTaskSchema),
    defaultValues: {
      title: '',
      description: '',
      category_id: null,
      priority: 'media',
      due_date: null,
    },
  })

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const data = await categoryService.getAll()
        setCategories(data)
      } catch (err) {
        console.error('Error loading categories:', err)
      }
    }

    if (isOpen) {
      loadCategories()
    }
  }, [isOpen])

  useEffect(() => {
    if (task) {
      reset({
        title: task.title,
        description: task.description || '',
        category_id: task.category_id,
        priority: task.priority,
        due_date: task.due_date ? task.due_date.split('T')[0] : null,
      })
    } else {
      reset({
        title: '',
        description: '',
        category_id: null,
        priority: 'media',
        due_date: null,
      })
    }
  }, [task, reset])

  const onSubmit = async (data: CreateTaskInput) => {
    try {
      // Convert empty strings to null
      const processedData = {
        ...data,
        description: data.description || undefined,
        category_id: data.category_id || undefined,
        due_date: data.due_date ? new Date(data.due_date).toISOString() : undefined,
      }

      if (task) {
        await taskService.update(task.id, processedData)
      } else {
        await taskService.create(processedData)
      }

      onSuccess()
      onClose()
      reset()
    } catch (error) {
      alert(error instanceof Error ? error.message : 'Error al guardar tarea')
    }
  }

  const handleClose = () => {
    reset()
    onClose()
  }

  const categoryOptions = [
    { value: '', label: 'Sin categoría' },
    ...categories.map((cat) => ({
      value: cat.id,
      label: cat.name,
    })),
  ]

  const priorityOptions = [
    { value: 'baja', label: 'Baja' },
    { value: 'media', label: 'Media' },
    { value: 'alta', label: 'Alta' },
  ]

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={task ? 'Editar Tarea' : 'Nueva Tarea'}
      size="lg"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <Input
          label="Título"
          placeholder="¿Qué necesitas hacer?"
          error={errors.title?.message}
          {...register('title')}
        />

        <Textarea
          label="Descripción (opcional)"
          placeholder="Añade detalles sobre esta tarea..."
          rows={4}
          error={errors.description?.message}
          {...register('description')}
        />

        <div className="grid grid-cols-2 gap-4">
          <Select
            label="Categoría"
            options={categoryOptions}
            error={errors.category_id?.message}
            {...register('category_id')}
          />

          <Select
            label="Prioridad"
            options={priorityOptions}
            error={errors.priority?.message}
            {...register('priority')}
          />
        </div>

        <Input
          label="Fecha límite (opcional)"
          type="date"
          error={errors.due_date?.message}
          {...register('due_date')}
        />

        <div className="flex justify-end gap-3 pt-4">
          <Button
            type="button"
            variant="ghost"
            onClick={handleClose}
            disabled={isSubmitting}
          >
            Cancelar
          </Button>
          <Button type="submit" isLoading={isSubmitting}>
            {task ? 'Actualizar' : 'Crear'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}
