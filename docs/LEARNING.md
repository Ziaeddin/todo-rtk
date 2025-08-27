## React + Redux Toolkit + RTK Query: A Practical Guide (Based on This Project)

This document uses your project to teach core concepts you’ll use in modern React apps: components, hooks, state, routing (how to add it), Redux state management, and data fetching with RTK Query.

---

### 1) Project tour: where everything lives

- `index.html`: Static HTML with a `div#root` that React mounts into.
- `src/main.tsx`: App entry. Creates the React root and wraps the app in the Redux `Provider` with the configured `store`.
- `src/App.tsx`: Top-level component rendering the Todo UI and an API-driven list.
- `src/store.ts`: Configures Redux Toolkit store; wires RTK Query reducer and middleware.
- `src/features/todos/todosSlice.ts`: A Redux slice holding local todos and filter state.
- `src/services/todosApi.ts`: RTK Query API definition for server data.
- `src/components/*`: Presentational and container components:
  - `AddTodo.tsx` (local state + dispatch action),
  - `Filters.tsx` (selectors + dispatch),
  - `TodoList.tsx` (selectors + dispatch),
  - `ApiTodos.tsx` (RTK Query hook for remote data).

---

### 2) React fundamentals by example

#### Components and JSX
React components are functions that return JSX. In `src/App.tsx`, JSX composes child components and DOM elements.

```tsx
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
```

#### Local state and events (useState)
`AddTodo.tsx` shows how to hold local UI state and handle events.

```tsx
const [text, setText] = useState('')

const onSubmit = (e: FormEvent) => {
  e.preventDefault()
  const trimmed = text.trim()
  if (!trimmed) return
  dispatch(addTodo(trimmed))
  setText('')
}
```

Use local state for transient UI data (form inputs, toggles) that doesn’t need to be shared across screens.

#### Rendering lists and keys
`TodoList.tsx` maps todos to list items with a stable `key`.

```tsx
{visible.map((t) => (
  <li key={t.id}>...</li>
))}
```

#### Conditional rendering
```tsx
if (visible.length === 0) {
  return <p style={{ opacity: 0.7 }}>No todos</p>
}
```

#### Side effects (useEffect)
This project doesn’t need manual effects because RTK Query manages fetching. In general, use `useEffect` to respond to state/prop changes (e.g., subscribe, set up timers, or imperatively call an API). Prefer RTK Query for data fetching instead of ad‑hoc `useEffect + fetch`.

---

### 3) State management with Redux Toolkit (RTK)

RTK simplifies Redux with good defaults, immutability via Immer, and concise APIs.

#### Store setup (`src/store.ts`)
```ts
export const store = configureStore({
  reducer: {
    todos: todosReducer,
    [todosApi.reducerPath]: todosApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(todosApi.middleware),
})
```

- Combine app slices (here, `todos`) with RTK Query’s reducer.
- Add RTK Query middleware for caching, invalidation, polling, etc.

Export types to use in components:
```ts
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
```

Tip: Import types with `import type { RootState } from '../store'` so they don’t become runtime imports.

#### Slices and reducers (`src/features/todos/todosSlice.ts`)
```ts
const todosSlice = createSlice({
  name: 'todos',
  initialState: { items: [], filter: 'all' },
  reducers: {
    addTodo: {
      reducer(state, action: PayloadAction<TodoItem>) {
        state.items.unshift(action.payload)
      },
      prepare(text: string) {
        return { payload: { id: nanoid(), text, completed: false } }
      },
    },
    toggleTodo(state, action: PayloadAction<string>) { ... },
    removeTodo(state, action: PayloadAction<string>) { ... },
    clearCompleted(state) { ... },
    setFilter(state, action: PayloadAction<TodosState['filter']>) { ... },
  },
})
```

Key ideas:
- Reducers are pure functions updating state; Immer lets you “mutate” safely.
- `prepare` creates a fully-formed action payload, great for IDs.

#### Using Redux in components
```tsx
const dispatch = useDispatch()
const items = useSelector((s: RootState) => s.todos.items)
dispatch(toggleTodo(id))
```

When to put state in Redux:
- Shared across multiple components/screens
- Needed beyond the lifetime of a single component (e.g., persisted)
- Derived from multiple sources and used widely (filters, auth, feature flags)

Use local `useState` for purely local UI state.

---

### 4) Server state with RTK Query

Define endpoints once; consume via generated hooks. See `src/services/todosApi.ts`.

```ts
export const todosApi = createApi({
  reducerPath: 'todosApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://jsonplaceholder.typicode.com' }),
  endpoints: (builder) => ({
    getTodos: builder.query<JsonPlaceholderTodo[], void>({
      query: () => '/todos?_limit=5',
    }),
  }),
})

export const { useGetTodosQuery } = todosApi
```

Use in components (`ApiTodos.tsx`):
```tsx
const { data, isLoading, isError, refetch } = useGetTodosQuery()
```

RTK Query handles:
- Caching and de‑duplication
- Loading and error flags
- Auto re-fetching on focus/reconnect (via `setupListeners`)
- Invalidation and refetch cascades if you add mutations and tags

When to use RTK Query vs. Redux slice:
- RTK Query for server state (lives on the backend; cacheable; tied to queries)
- Redux slice for client state (UI state, ephemeral selections, local entities)

---

### 5) Adding routing (React Router) to this project

This project doesn’t yet include routes. Here’s how to add basic routing with React Router DOM v6:

1) Install:
```bash
npm i react-router-dom
```

2) Create simple pages, e.g. `src/pages/Home.tsx` and `src/pages/About.tsx`:
```tsx
export default function Home() {
  return <h2>Home</h2>
}
```

3) Wire routes in `App.tsx`:
```tsx
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'

export default function App() {
  return (
    <BrowserRouter>
      <nav style={{ display: 'flex', gap: 8 }}>
        <Link to="/">Home</Link>
        <Link to="/todos">Todos</Link>
        <Link to="/api">API Todos</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/todos" element={<TodosPage />} />
        <Route path="/api" element={<ApiTodos />} />
      </Routes>
    </BrowserRouter>
  )
}

function TodosPage() {
  return (
    <div>
      <AddTodo />
      <Filters />
      <TodoList />
    </div>
  )
}
```

4) Optional: Code-split pages with `React.lazy` and `Suspense` to optimize initial load.

---

### 6) TypeScript tips in React/Redux

- Prefer `import type { ... } from '...'` for types to avoid runtime import errors with ESM and Vite.
- Derive `RootState` and `AppDispatch` from the store and use them in selectors/dispatchers.
- Type RTK Query endpoints and responses (`builder.query<TData, TArg>`).
- Define domain types (`TodoItem`, `TodosState`) near the slice for clarity.

---

### 7) Styling and UI

- Global styles: `src/index.css` defines base typography and layout. Use the `:root` selector for theme variables.
- Component inline styles are fine for demos; consider CSS Modules or a CSS-in-JS library for larger apps.

---

### 8) Debugging and common pitfalls

- Blank screen with Vite often means a runtime import error in the console. Fix by:
  - Using type-only imports for TypeScript types (e.g., `PayloadAction`, `RootState`).
  - Checking for invalid selectors (`:root` vs `::root`).
- If RTK Query data “doesn’t load”, confirm the endpoint URL and network tab. Use `refetch` to retry.
- Ensure the API reducer and middleware are registered in the store.

---

### 9) Suggested exercises (build skill by coding)

1) Add persistence: Save `todos.items` to `localStorage` and rehydrate on app start.
2) Add completion stats: Show percentage completed and time of last change.
3) Add RTK Query mutation: POST a new todo to a demo API and invalidate the `getTodos` cache.
4) Add routing: Create routes for All/Active/Completed and sync the current filter to the URL.
5) Add optimistic updates: Toggle a remote todo completion status with a rollback on error.

---

### 10) Quick reference

- Local UI state: `useState`, `useEffect`
- App/global state: Redux Toolkit slices, `useSelector`, `useDispatch`
- Server state: RTK Query `createApi`, `useXxxQuery`, `useXxxMutation`
- Routing: `react-router-dom` with `BrowserRouter`, `Routes`, `Route`, `Link`

Keep components focused, colocate related code, and lean on RTK/RTK Query to remove boilerplate.


