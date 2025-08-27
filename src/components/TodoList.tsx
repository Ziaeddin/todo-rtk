import { useDispatch, useSelector } from 'react-redux'
import type { RootState } from '../store'
import { removeTodo, toggleTodo } from '../features/todos/todosSlice'

export default function TodoList() {
  const dispatch = useDispatch()
  const items = useSelector((s: RootState) => s.todos.items)
  const filter = useSelector((s: RootState) => s.todos.filter)

  const visible = items.filter((t) =>
    filter === 'active' ? !t.completed : filter === 'completed' ? t.completed : true,
  )

  if (visible.length === 0) {
    return <p style={{ opacity: 0.7 }}>No todos</p>
  }

  return (
    <ul style={{ paddingLeft: 16 }}>
      {visible.map((t) => (
        <li key={t.id} style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <label style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
            <input
              type="checkbox"
              checked={t.completed}
              onChange={() => dispatch(toggleTodo(t.id))}
            />
            <span style={{ textDecoration: t.completed ? 'line-through' : 'none' }}>{t.text}</span>
          </label>
          <button onClick={() => dispatch(removeTodo(t.id))}>Delete</button>
        </li>
      ))}
    </ul>
  )
}


