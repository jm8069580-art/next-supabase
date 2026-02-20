export type TaskStatus = 'pending' | 'in_progress' | 'completed'

export interface Task {
    id: string
    title: string
    description: string
    status: TaskStatus
    user_id: string
    created_at: string
    updated_at: string
}
