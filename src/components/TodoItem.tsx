import { KeyboardEvent, useEffect, useRef, useState } from 'react'
import type { Todo } from '../types/todo'

interface TodoItemProps {
  todo: Todo
  onToggle: (id: string) => void
  onUpdate: (id: string, text: string) => boolean
  onDelete: (id: string) => void
}

export function TodoItem({ todo, onToggle, onUpdate, onDelete }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState(todo.text)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isEditing) inputRef.current?.focus()
  }, [isEditing])

  function saveEdit() {
    if (onUpdate(todo.id, draft)) setIsEditing(false)
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Enter') saveEdit()
    if (event.key === 'Escape') { setDraft(todo.text); setIsEditing(false) }
  }

  return (
    <li className={`todo-item ${todo.completed ? 'is-complete' : ''}`}>
      <input
        className="todo-check"
        type="checkbox"
        checked={todo.completed}
        onChange={() => onToggle(todo.id)}
        aria-label={`Mark ${todo.text} as ${todo.completed ? 'active' : 'completed'}`}
      />
      {isEditing ? (
        <input
          ref={inputRef}
          className="edit-input"
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          onKeyDown={handleKeyDown}
          aria-label={`Edit ${todo.text}`}
        />
      ) : (
        <span className="todo-text">{todo.text}</span>
      )}
      <div className="todo-actions">
        {isEditing ? (
          <>
            <button type="button" onClick={saveEdit} className="text-button">Save</button>
            <button type="button" onClick={() => { setDraft(todo.text); setIsEditing(false) }} className="text-button muted">Cancel</button>
          </>
        ) : (
          <button type="button" onClick={() => setIsEditing(true)} className="icon-button" aria-label={`Edit ${todo.text}`}>Edit</button>
        )}
        <button type="button" onClick={() => onDelete(todo.id)} className="icon-button delete" aria-label={`Delete ${todo.text}`}>Delete</button>
      </div>
    </li>
  )
}
