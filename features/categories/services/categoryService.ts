import { createClient } from '@/shared/lib/supabase/client'
import type { Category } from '@/shared/types/database.types'
import type { CreateCategoryInput, UpdateCategoryInput } from '@/shared/lib/validators'

export const categoryService = {
  /**
   * Get all categories for the current user
   */
  async getAll(): Promise<Category[]> {
    const supabase = createClient()

    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .order('order_index', { ascending: true })

    if (error) throw error
    return data || []
  },

  /**
   * Get a single category by ID
   */
  async getById(id: string): Promise<Category> {
    const supabase = createClient()

    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .eq('id', id)
      .single()

    if (error) throw error
    return data
  },

  /**
   * Create a new category
   */
  async create(input: CreateCategoryInput): Promise<Category> {
    const supabase = createClient()

    // Get the current max order_index
    const { data: maxOrderData } = await supabase
      .from('categories')
      .select('order_index')
      .order('order_index', { ascending: false })
      .limit(1)
      .single()

    const nextOrderIndex = (maxOrderData?.order_index ?? -1) + 1

    const { data, error } = await supabase
      .from('categories')
      .insert({
        name: input.name,
        color: input.color,
        order_index: nextOrderIndex,
      })
      .select()
      .single()

    if (error) throw error
    return data
  },

  /**
   * Update an existing category
   */
  async update(id: string, input: UpdateCategoryInput): Promise<Category> {
    const supabase = createClient()

    const { data, error } = await supabase
      .from('categories')
      .update(input)
      .eq('id', id)
      .select()
      .single()

    if (error) throw error
    return data
  },

  /**
   * Delete a category
   */
  async delete(id: string): Promise<void> {
    const supabase = createClient()

    const { error } = await supabase
      .from('categories')
      .delete()
      .eq('id', id)

    if (error) throw error
  },

  /**
   * Reorder categories
   */
  async reorder(categoryIds: string[]): Promise<void> {
    const supabase = createClient()

    const updates = categoryIds.map((id, index) => ({
      id,
      order_index: index,
    }))

    for (const update of updates) {
      const { error } = await supabase
        .from('categories')
        .update({ order_index: update.order_index })
        .eq('id', update.id)

      if (error) throw error
    }
  },
}
