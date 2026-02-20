'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import type { TaskStatus } from '@/types/task'

export async function createTask(formData: FormData) {
    const title = formData.get('title') as string | null
    const description = formData.get('description') as string | null

    if (!title?.trim()) {
        redirect('/dashboard?error=' + encodeURIComponent('El título es requerido'))
    }

    const supabase = await createClient()
    const { error } = await supabase.from('tasks').insert({
        title: title.trim(),
        description: description?.trim() || '',
    })

    if (error) {
        redirect('/dashboard?error=' + encodeURIComponent(error.message))
    }

    revalidatePath('/dashboard')
    redirect('/dashboard')
}

export async function updateTask(formData: FormData) {
    const id = formData.get('id') as string | null
    const title = formData.get('title') as string | null
    const description = formData.get('description') as string | null
    const status = formData.get('status') as TaskStatus | null

    if (!id || !title?.trim()) {
        redirect('/dashboard?error=' + encodeURIComponent('Datos inválidos'))
    }

    const supabase = await createClient()
    const { error } = await supabase
        .from('tasks')
        .update({
            title: title.trim(),
            description: description?.trim() || '',
            ...(status && { status }),
        })
        .eq('id', id)

    if (error) {
        redirect('/dashboard?error=' + encodeURIComponent(error.message))
    }

    revalidatePath('/dashboard')
    redirect('/dashboard')
}

export async function deleteTask(formData: FormData) {
    const id = formData.get('id') as string | null

    if (!id) {
        redirect('/dashboard?error=' + encodeURIComponent('ID inválido'))
    }

    const supabase = await createClient()
    const { error } = await supabase.from('tasks').delete().eq('id', id)

    if (error) {
        redirect('/dashboard?error=' + encodeURIComponent(error.message))
    }

    revalidatePath('/dashboard')
    redirect('/dashboard')
}

export async function toggleTaskStatus(formData: FormData) {
    const id = formData.get('id') as string | null
    const currentStatus = formData.get('currentStatus') as TaskStatus | null

    if (!id || !currentStatus) {
        redirect('/dashboard?error=' + encodeURIComponent('Datos inválidos'))
    }

    const nextStatus: Record<TaskStatus, TaskStatus> = {
        pending: 'in_progress',
        in_progress: 'completed',
        completed: 'pending',
    }

    const supabase = await createClient()
    const { error } = await supabase
        .from('tasks')
        .update({ status: nextStatus[currentStatus] })
        .eq('id', id)

    if (error) {
        redirect('/dashboard?error=' + encodeURIComponent(error.message))
    }

    revalidatePath('/dashboard')
}
