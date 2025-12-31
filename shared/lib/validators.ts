import { z } from 'zod'

// Auth Schemas
export const LoginSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
})

export const SignupSchema = z.object({
  fullName: z.string().min(1, 'El nombre es requerido'),
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres'),
})

// Task Schemas
export const CreateTaskSchema = z.object({
  title: z.string().min(1, 'El título es requerido').max(200),
  priority: z.enum(['baja', 'media', 'alta']),
  description: z.string().max(1000).optional(),
  category_id: z.string().uuid().optional().nullable(),
  due_date: z.string().datetime().optional().nullable(),
})

export const UpdateTaskSchema = CreateTaskSchema.partial()

// Category Schemas
export const CreateCategorySchema = z.object({
  name: z.string().min(1, 'El nombre es requerido').max(50),
  color: z.string().regex(/^#([A-Fa-f0-9]{6})$/, 'Color inválido'),
})

export const UpdateCategorySchema = CreateCategorySchema.partial()

// Types
export type LoginInput = z.infer<typeof LoginSchema>
export type SignupInput = z.infer<typeof SignupSchema>
export type CreateTaskInput = z.infer<typeof CreateTaskSchema>
export type UpdateTaskInput = z.infer<typeof UpdateTaskSchema>
export type CreateCategoryInput = z.infer<typeof CreateCategorySchema>
export type UpdateCategoryInput = z.infer<typeof UpdateCategorySchema>
