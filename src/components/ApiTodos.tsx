import { useGetTodosQuery } from '../services/todosApi'

export default function ApiTodos() {
  const { data, isLoading, isError, refetch } = useGetTodosQuery()

  if (isLoading) return <p>Loading API todos...</p>
  if (isError) return <p>Failed to load API todos.</p>

  return (
    <div>
      <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
        <h3 style={{ margin: 0 }}>API Todos (jsonplaceholder)</h3>
        <button onClick={() => refetch()}>Refetch</button>
      </div>
      <ul style={{ paddingLeft: 16 }}>
        {data?.map((t) => (
          <li key={t.id}>
            <label style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <input type="checkbox" checked={t.completed} readOnly />
              <span>{t.title}</span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  )
}


