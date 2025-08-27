import { useDispatch, useSelector } from 'react-redux'
import type { RootState } from '../store'
import { clearCompleted, setFilter } from '../features/todos/todosSlice'

export default function Filters() {
  const dispatch = useDispatch()
  const filter = useSelector((s: RootState) => s.todos.filter)
  const counts = useSelector((s: RootState) => ({
    total: s.todos.items.length,
    active: s.todos.items.filter((t) => !t.completed).length,
    completed: s.todos.items.filter((t) => t.completed).length,
  }))

  const button = (key: 'all' | 'active' | 'completed', label: string) => (
    <button
      onClick={() => dispatch(setFilter(key))}
      style={{ fontWeight: filter === key ? 'bold' : 'normal' }}
    >
      {label}
    </button>
  )

  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      {button('all', `All (${counts.total})`)}
      {button('active', `Active (${counts.active})`)}
      {button('completed', `Completed (${counts.completed})`)}
      <span style={{ flex: 1 }} />
      <button onClick={() => dispatch(clearCompleted())}>Clear Completed</button>
    </div>
  )
}


