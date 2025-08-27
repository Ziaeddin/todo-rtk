import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

type JsonPlaceholderTodo = {
  userId: number
  id: number
  title: string
  completed: boolean
}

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


