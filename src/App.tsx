import './App.css'
import AddTodo from './components/AddTodo'
import TodoList from './components/TodoList'
import Filters from './components/Filters'
import ApiTodos from './components/ApiTodos'

export default function App() {
  return (
    <div style={{ maxWidth: 640, margin: '0 auto', padding: 16 }}>
      <h1>Todo App (Redux Toolkit + RTK Query)</h1>
      <AddTodo />
      <div style={{ marginTop: 12 }}>
        <Filters />
      </div>
      <div style={{ marginTop: 12 }}>
        <TodoList />
      </div>
      <hr style={{ margin: '24px 0' }} />
      <ApiTodos />
    </div>
  )
}
