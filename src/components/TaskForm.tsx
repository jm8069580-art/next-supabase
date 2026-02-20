'use client'

import { useTransition } from 'react'
import { createTask } from '../app/dashboard/actions'

export default function TaskForm() {
    const [isPending, startTransition] = useTransition()

    return (
        <form
            className="rounded-lg border border-gray-800 bg-gray-900 p-4 sm:p-6"
            action={(formData) => startTransition(() => createTask(formData))}
        >
            <h2 className="mb-4 text-base font-semibold text-white sm:text-lg">Nueva tarea</h2>
            <div className="space-y-3 sm:space-y-4">
                <div>
                    <input
                        name="title"
                        type="text"
                        required
                        placeholder="Título de la tarea"
                        className="block w-full rounded-lg border border-gray-700 bg-gray-950 px-3 py-2.5 text-sm text-white placeholder-gray-500 transition focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                    />
                </div>
                <div>
                    <textarea
                        name="description"
                        rows={2}
                        placeholder="Descripción (opcional)"
                        className="block w-full resize-none rounded-lg border border-gray-700 bg-gray-950 px-3 py-2.5 text-sm text-white placeholder-gray-500 transition focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20"
                    />
                </div>
                <button
                    type="submit"
                    disabled={isPending}
                    className="w-full rounded-lg bg-purple-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-purple-500 active:scale-[0.98] disabled:opacity-50 sm:w-auto"
                >
                    {isPending ? 'Creando...' : 'Crear tarea'}
                </button>
            </div>
        </form>
    )
}
