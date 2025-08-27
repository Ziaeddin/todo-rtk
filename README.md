# Todo App with Redux Toolkit + RTK Query

A modern React TypeScript todo application demonstrating Redux Toolkit for state management and RTK Query for server state management.

## 🚀 Features

- **Local Todo Management**: Add, toggle, remove, and filter todos
- **Server Data Integration**: Fetch todos from JSONPlaceholder API using RTK Query
- **Modern React Patterns**: Functional components with hooks
- **TypeScript**: Full type safety throughout the application
- **Redux Toolkit**: Simplified Redux with Immer for immutable updates
- **RTK Query**: Automatic caching, loading states, and data synchronization

## 🛠️ Tech Stack

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Redux Toolkit** - State management
- **RTK Query** - Data fetching and caching
- **React Redux** - React bindings for Redux

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── AddTodo.tsx     # Todo input form
│   ├── Filters.tsx     # Filter controls
│   ├── TodoList.tsx    # Todo list display
│   └── ApiTodos.tsx    # API data display
├── features/           # Redux slices
│   └── todos/
│       └── todosSlice.ts
├── services/           # RTK Query APIs
│   └── todosApi.ts
├── store.ts           # Redux store configuration
├── App.tsx            # Main app component
└── main.tsx           # App entry point
```

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd todo-rtk
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📚 Learning Resources

- **[Complete Learning Guide](./docs/LEARNING.md)** - Comprehensive tutorial covering React, Redux, and RTK Query fundamentals
- **[Redux Toolkit Documentation](https://redux-toolkit.js.org/)** - Official RTK docs
- **[RTK Query Documentation](https://redux-toolkit.js.org/rtk-query/overview)** - Data fetching guide

## 🎯 Key Concepts Demonstrated

### Local State Management
- Redux Toolkit slices with Immer
- Action creators and reducers
- Selectors for derived state
- Dispatching actions from components

### Server State Management
- RTK Query API definitions
- Automatic caching and invalidation
- Loading and error states
- Optimistic updates (can be added)

### React Patterns
- Functional components with hooks
- Event handling and form submission
- Conditional rendering
- List rendering with keys

## 🔧 Customization

### Adding New Features
1. Create new Redux slices in `src/features/`
2. Add RTK Query endpoints in `src/services/`
3. Create components in `src/components/`
4. Wire everything together in `App.tsx`

### Styling
- Global styles in `src/index.css`
- Component-specific styles can be added inline or as separate CSS files
- Consider adding a CSS-in-JS library for larger applications

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [Redux Toolkit](https://redux-toolkit.js.org/) for simplifying Redux
- [JSONPlaceholder](https://jsonplaceholder.typicode.com/) for the demo API
- [Vite](https://vitejs.dev/) for the fast build tool
