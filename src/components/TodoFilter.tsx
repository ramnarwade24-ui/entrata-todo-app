import type { TodoFilter } from '../types/todo'

interface TodoFilterProps {
  filter: TodoFilter
  onChange: (filter: TodoFilter) => void
  activeCount: number
  completedCount: number
}

export function TodoFilter({ filter, onChange, activeCount, completedCount }: TodoFilterProps) {
  const options: Array<{ value: TodoFilter; label: string; count?: number }> = [
    { value: 'all', label: 'All' },
    { value: 'active', label: 'Active', count: activeCount },
    { value: 'completed', label: 'Completed', count: completedCount },
  ]
  return (
    <nav className="filters" aria-label="Filter tasks">
      {options.map((option) => (
        <button key={option.value} type="button" className={filter === option.value ? 'selected' : ''} onClick={() => onChange(option.value)} aria-pressed={filter === option.value}>
          {option.label}{option.count !== undefined && <span className="filter-count">{option.count}</span>}
        </button>
      ))}
    </nav>
  )
}
