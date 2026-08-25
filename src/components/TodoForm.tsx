import { FormEvent, useState } from 'react'

interface TodoFormProps {
  onAdd: (text: string) => boolean
}

export function TodoForm({ onAdd }: TodoFormProps) {
  const [text, setText] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    if (!onAdd(text)) {
      setError('Write a task before adding it.')
      return
    }
    setText('')
    setError('')
  }

  return (
    <form className="todo-form" onSubmit={handleSubmit} noValidate>
      <label htmlFor="new-task">What needs your attention?</label>
      <div className="form-row">
        <input
          id="new-task"
          value={text}
          onChange={(event) => { setText(event.target.value); if (error) setError('') }}
          placeholder="e.g. Send the project update"
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'task-error' : undefined}
        />
        <button type="submit" className="add-button">Add task</button>
      </div>
      {error && <p className="field-error" id="task-error" role="alert">{error}</p>}
    </form>
  )
}
