import { useEffect, useState } from 'react'
import type { Todo } from '../types/todo'
import { createTodo } from '../utils/todoUtils'
import { loadTodos, saveTodos } from '../utils/storage'

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>(loadTodos)

  useEffect(() => {
    saveTodos(todos)
  }, [todos])

  function addTodo(text: string) {
    const trimmedText = text.trim()
    if (!trimmedText) return false
    setTodos((currentTodos) => [createTodo(trimmedText), ...currentTodos])
    return true
  }

  function updateTodo(id: string, text: string) {
    const trimmedText = text.trim()
    if (!trimmedText) return false
    setTodos((currentTodos) => currentTodos.map((todo) => todo.id === id ? { ...todo, text: trimmedText } : todo))
    return true
  }

  function toggleTodo(id: string) {
    setTodos((currentTodos) => currentTodos.map((todo) => todo.id === id ? { ...todo, completed: !todo.completed } : todo))
  }

  function deleteTodo(id: string) {
    setTodos((currentTodos) => currentTodos.filter((todo) => todo.id !== id))
  }

  return { todos, addTodo, updateTodo, toggleTodo, deleteTodo }
}
