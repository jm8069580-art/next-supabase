'use client'

import { useState, useTransition } from 'react'
import type { Task, TaskStatus } from '@/types/task'
import { updateTask, deleteTask, toggleTaskStatus } from '../app/dashboard/actions'

const STATUS_CONFIG: Record<TaskStatus, { label: string; color: string; bg: string }> = {
    pending: { label: 'Pendiente', color: 'text-gray-400', bg: 'bg-gray-400/10 border-gray-400/30' },
    in_progress: { label: 'En progreso', color: 'text-purple-400', bg: 'bg-purple-400/10 border-purple-400/30' },
    completed: { label: 'Completada', color: 'text-pink-400', bg: 'bg-pink-400/10 border-pink-400/30' },
}

export default function TaskItem({ task }: { task: Task }) {
    const [isEditing, setIsEditing] = useState(false)
    const [isPending, startTransition] = useTransition()
    const status = STATUS_CONFIG[task.status]

    if (isEditing) {
        return (
            <li className="border-b border-gray-800 p-4 sm:p-5">
                <form
                    action={(formData) =>
                        startTransition(() => {
                            updateTask(formData)
                            setIsEditing(false)
                        })
                    }
                    className="space-y-3"
                >
                    <input type="hidden" name="id" value={task.id} />
                    <input
                        name="title"
                        defaultValue={task.title}
                        required
                        className="block w-full rounded-lg border border-gray-700 bg-gray-950 px-3 py-2 text-sm text-white placeholder-gray-500 transition focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                    />
                    <textarea
                        name="description"
                        defaultValue={task.description}
                        rows={2}
                        className="block w-full resize-none rounded-lg border border-gray-700 bg-gray-950 px-3 py-2 text-sm text-white placeholder-gray-500 transition focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                    />
                    <select
                        name="status"
                        defaultValue={task.status}
                        className="block w-full rounded-lg border border-gray-700 bg-gray-950 px-3 py-2 text-sm text-white transition focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 sm:w-auto"
                    >
                        <option value="pending">Pendiente</option>
                        <option value="in_progress">En progreso</option>
                        <option value="completed">Completada</option>
                    </select>
                    <div className="flex gap-2">
                        <button
                            type="submit"
                            disabled={isPending}
                            className="rounded-lg bg-purple-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-purple-500 active:scale-[0.98] disabled:opacity-50"
                        >
                            {isPending ? 'Guardando...' : 'Guardar'}
                        </button>
                        <button
                            type="button"
                            onClick={() => setIsEditing(false)}
                            className="rounded-lg border border-gray-700 px-4 py-2 text-sm text-gray-400 transition hover:border-gray-500 hover:text-white"
                        >
                            Cancelar
                        </button>
                    </div>
                </form>
            </li>
        )
    }

    return (
        <li className="flex flex-col gap-3 border-b border-gray-800 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
            {/* Left: status + content */}
            <div className="flex items-start gap-3 sm:flex-1 sm:items-center">
                {/* Toggle status button */}
                <form action={(formData) => startTransition(() => toggleTaskStatus(formData))}>
                    <input type="hidden" name="id" value={task.id} />
                    <input type="hidden" name="currentStatus" value={task.status} />
                    <button
                        type="submit"
                        disabled={isPending}
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition sm:mt-0 ${task.status === 'completed'
                                ? 'border-pink-400 bg-pink-400 text-black'
                                : task.status === 'in_progress'
                                    ? 'border-purple-400 bg-purple-400/20'
                                    : 'border-gray-600 hover:border-gray-400'
                            } disabled:opacity-50`}
                        title="Cambiar estado"
                    >
                        {task.status === 'completed' && (
                            <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" strokeWidth="3" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                            </svg>
                        )}
                        {task.status === 'in_progress' && (
                            <div className="h-2 w-2 rounded-full bg-purple-400" />
                        )}
                    </button>
                </form>

                {/* Content */}
                <div className="min-w-0 flex-1">
                    <p className={`text-sm font-medium ${task.status === 'completed' ? 'text-gray-500 line-through' : 'text-white'}`}>
                        {task.title}
                    </p>
                    {task.description && (
                        <p className="mt-0.5 truncate text-xs text-gray-500">{task.description}</p>
                    )}
                </div>
            </div>

            {/* Right: badge + actions */}
            <div className="flex items-center gap-2 pl-8 sm:gap-3 sm:pl-0">
                <span className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${status.bg} ${status.color}`}>
                    {status.label}
                </span>
                <button
                    onClick={() => setIsEditing(true)}
                    className="rounded-md p-1.5 text-gray-500 transition hover:bg-gray-800 hover:text-white"
                    title="Editar"
                >
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931z" />
                    </svg>
                </button>
                <form action={(formData) => startTransition(() => deleteTask(formData))}>
                    <input type="hidden" name="id" value={task.id} />
                    <button
                        type="submit"
                        disabled={isPending}
                        className="rounded-md p-1.5 text-gray-500 transition hover:bg-red-500/10 hover:text-red-400 disabled:opacity-50"
                        title="Eliminar"
                    >
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                        </svg>
                    </button>
                </form>
            </div>
        </li>
    )
}
