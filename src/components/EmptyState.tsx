import type { TodoFilter } from '../types/todo'

export function EmptyState({ filter }: { filter: TodoFilter }) {
  const message = filter === 'completed' ? 'Completed tasks will gather here.' : filter === 'active' ? 'You are all caught up.' : 'Add one small thing to get started.'
  return <div className="empty-state"><span className="empty-mark" aria-hidden="true">+</span><p>{message}</p></div>
}
