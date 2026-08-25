import { useState } from 'react'
import { EmptyState } from './components/EmptyState'
import { TodoFilter } from './components/TodoFilter'
import { TodoForm } from './components/TodoForm'
import { TodoList } from './components/TodoList'
import { useTodos } from './hooks/useTodos'
import { filterTodos } from './utils/todoUtils'
import type { TodoFilter as Filter } from './types/todo'

function App() {
  const { todos, addTodo, updateTodo, toggleTodo, deleteTodo } = useTodos()
  const [filter, setFilter] = useState<Filter>('all')
  const visibleTodos = filterTodos(todos, filter)
  const activeCount = todos.filter((todo) => !todo.completed).length
  const completedCount = todos.length - activeCount

  return (
    <main className="app-shell">
      <div className="app-frame">
        <header className="app-header">
          <div className="brand-lockup"><span className="brand-dot" aria-hidden="true" /><span>DAYMARK</span></div>
          <p className="date-note">A clear mind starts with one next thing.</p>
        </header>
        <section className="intro" aria-labelledby="page-title">
          <p className="eyebrow">Your daily list</p>
          <h1 id="page-title">Make room for<br /><em>what matters.</em></h1>
          <p className="intro-copy">Capture the loose ends, then give your attention somewhere to land.</p>
        </section>
        <section className="workspace" aria-label="Todo list">
          <TodoForm onAdd={addTodo} />
          <div className="list-heading"><div><span className="section-label">Tasks</span><span className="task-count">{activeCount} open</span></div><TodoFilter filter={filter} onChange={setFilter} activeCount={activeCount} completedCount={completedCount} /></div>
          {visibleTodos.length > 0 ? <TodoList todos={visibleTodos} onToggle={toggleTodo} onUpdate={updateTodo} onDelete={deleteTodo} /> : <EmptyState filter={filter} />}
        </section>
        <footer><span>DAYMARK / 2026</span><span>{completedCount} completed</span></footer>
      </div>
    </main>
  )
}

export default App
