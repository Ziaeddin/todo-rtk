import { createSlice, nanoid, type PayloadAction } from '@reduxjs/toolkit'

export type TodoItem = {
  id: string
  text: string
  completed: boolean
}

export type TodosState = {
  items: TodoItem[]
  filter: 'all' | 'active' | 'completed'
}

const initialState: TodosState = {
  items: [],
  filter: 'all',
}

const todosSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTodo: {
      reducer(state, action: PayloadAction<TodoItem>) {
        state.items.unshift(action.payload)
      },
      prepare(text: string) {
        return { payload: { id: nanoid(), text, completed: false } }
      },
    },
    toggleTodo(state, action: PayloadAction<string>) {
      const todo = state.items.find((t) => t.id === action.payload)
      if (todo) {
        todo.completed = !todo.completed
      }
    },
    removeTodo(state, action: PayloadAction<string>) {
      state.items = state.items.filter((t) => t.id !== action.payload)
    },
    clearCompleted(state) {
      state.items = state.items.filter((t) => !t.completed)
    },
    setFilter(state, action: PayloadAction<TodosState['filter']>) {
      state.filter = action.payload
    },
  },
})

export const { addTodo, toggleTodo, removeTodo, clearCompleted, setFilter } =
  todosSlice.actions

export default todosSlice.reducer


