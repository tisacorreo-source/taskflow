import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/shared/lib/supabase/server'
import { CreateTaskSchema, UpdateTaskSchema } from '@/shared/lib/validators'

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { searchParams } = new URL(request.url)

    // Get filter parameters
    const category = searchParams.get('category')
    const priority = searchParams.get('priority')
    const status = searchParams.get('status')
    const includeCategory = searchParams.get('includeCategory') === 'true'

    // Build query
    let query = supabase
      .from('tasks')
      .select(includeCategory ? '*, category:categories(id, name, color)' : '*')

    // Apply filters
    if (category) {
      query = query.eq('category_id', category)
    }

    if (priority) {
      query = query.eq('priority', priority)
    }

    if (status === 'active') {
      query = query.eq('completed', false)
    } else if (status === 'completed') {
      query = query.eq('completed', true)
    }

    // Order by
    query = query
      .order('order_index', { ascending: true })
      .order('created_at', { ascending: false })

    const { data: tasks, error } = await query

    if (error) throw error

    return NextResponse.json(tasks)
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Error al obtener tareas' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    const body = await request.json()

    // Validate input
    const validatedData = CreateTaskSchema.parse(body)

    // Get the current max order_index
    const { data: maxOrderData } = await supabase
      .from('tasks')
      .select('order_index')
      .order('order_index', { ascending: false })
      .limit(1)
      .single()

    const nextOrderIndex = (maxOrderData?.order_index ?? -1) + 1

    const { data: task, error } = await supabase
      .from('tasks')
      .insert({
        title: validatedData.title,
        description: validatedData.description || null,
        category_id: validatedData.category_id || null,
        priority: validatedData.priority || 'media',
        due_date: validatedData.due_date || null,
        order_index: nextOrderIndex,
        completed: false,
      })
      .select()
      .single()

    if (error) throw error

    return NextResponse.json(task, { status: 201 })
  } catch (error) {
    if (error instanceof Error && error.name === 'ZodError') {
      return NextResponse.json(
        { error: 'Datos inválidos', details: error.message },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Error al crear tarea' },
      { status: 500 }
    )
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const supabase = await createClient()
    const body = await request.json()
    const { id, ...updateData } = body

    if (!id) {
      return NextResponse.json({ error: 'ID requerido' }, { status: 400 })
    }

    // Validate input
    const validatedData = UpdateTaskSchema.parse(updateData)

    // Handle toggle complete action
    if ('completed' in validatedData) {
      const { data: task, error } = await supabase
        .from('tasks')
        .update({
          ...validatedData,
          completed_at: validatedData.completed ? new Date().toISOString() : null,
          updated_at: new Date().toISOString(),
        })
        .eq('id', id)
        .select()
        .single()

      if (error) throw error
      return NextResponse.json(task)
    }

    // Regular update
    const { data: task, error } = await supabase
      .from('tasks')
      .update({
        ...validatedData,
        updated_at: new Date().toISOString(),
      })
      .eq('id', id)
      .select()
      .single()

    if (error) throw error

    return NextResponse.json(task)
  } catch (error) {
    if (error instanceof Error && error.name === 'ZodError') {
      return NextResponse.json(
        { error: 'Datos inválidos', details: error.message },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Error al actualizar tarea' },
      { status: 500 }
    )
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const supabase = await createClient()
    const { searchParams } = new URL(request.url)
    const id = searchParams.get('id')

    if (!id) {
      return NextResponse.json({ error: 'ID requerido' }, { status: 400 })
    }

    const { error } = await supabase
      .from('tasks')
      .delete()
      .eq('id', id)

    if (error) throw error

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Error al eliminar tarea' },
      { status: 500 }
    )
  }
}
