import { createClient } from '@/lib/supabase/server'
import type { Task } from '@/types/task'
import TaskForm from '@/components/TaskForm'
import TaskItem from '@/components/TaskItem'

export const metadata = {
  title: 'Dashboard',
}

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>
}) {
  const { error: errorParam } = await searchParams
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('tasks')
    .select('*')
    .order('created_at', { ascending: false })

  const tasks = (data as Task[]) || []

  return (
    <div className="space-y-6 sm:space-y-8">
      <h1 className="text-xl font-bold text-white sm:text-2xl">Mis tareas</h1>

      {errorParam && (
        <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400 sm:p-4">
          {errorParam}
        </div>
      )}

      {error && (
        <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400 sm:p-4">
          <strong>Error:</strong> {error.message}
        </div>
      )}

      {/* Create form */}
      <TaskForm />

      {/* Task list */}
      {tasks.length === 0 ? (
        <div className="rounded-lg border border-dashed border-gray-700 bg-gray-900 p-8 text-center sm:p-12">
          <svg
            className="mx-auto h-10 w-10 text-gray-500 sm:h-12 sm:w-12"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <h3 className="mt-3 text-base font-semibold text-white sm:text-lg">
            No hay tareas
          </h3>
          <p className="mt-1 text-xs text-gray-400 sm:text-sm">
            ¡Crea tu primera tarea usando el formulario de arriba!
          </p>
        </div>
      ) : (
        <div className="overflow-hidden rounded-lg border border-gray-800 bg-gray-900">
          <ul>
            {tasks.map((task) => (
              <TaskItem key={task.id} task={task} />
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}