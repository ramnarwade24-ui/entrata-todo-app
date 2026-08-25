import type { Todo } from '../types/todo'

const STORAGE_KEY = 'daymark.todos'

export function loadTodos(): Todo[] {
  try {
    const rawTodos = window.localStorage.getItem(STORAGE_KEY)
    if (!rawTodos) return []

    const parsed: unknown = JSON.parse(rawTodos)
    if (!Array.isArray(parsed)) return []

    return parsed.filter(isTodo)
  } catch {
    return []
  }
}

export function saveTodos(todos: Todo[]): boolean {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
    return true
  } catch {
    return false
  }
}

function isTodo(value: unknown): value is Todo {
  if (!value || typeof value !== 'object') return false
  const todo = value as Record<string, unknown>
  return (
    typeof todo.id === 'string' &&
    typeof todo.text === 'string' &&
    typeof todo.completed === 'boolean' &&
    typeof todo.createdAt === 'number'
  )
}

export { STORAGE_KEY }
