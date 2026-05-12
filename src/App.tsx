import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  CheckCircle2,
  ListTodo,
  Moon,
  Sparkles,
  Sun,
  Trash2,
} from 'lucide-react'
import type { Category, Filter, Priority, Todo } from './types'
import { useLocalStorage } from './hooks/useLocalStorage'
import { uid } from './utils'
import TodoInput from './components/TodoInput'
import FilterBar from './components/FilterBar'
import TodoList from './components/TodoList'
import StatsPanel from './components/StatsPanel'

type Theme = 'light' | 'dark'

export default function App() {
  const [todos, setTodos] = useLocalStorage<Todo[]>('todos-v1', [])
  const [filter, setFilter] = useLocalStorage<Filter>('todos-filter', 'all')
  const [categoryFilter, setCategoryFilter] = useLocalStorage<Category | 'any'>(
    'todos-category',
    'any',
  )
  const [query, setQuery] = useState('')
  const [theme, setTheme] = useLocalStorage<Theme>('todos-theme', 'light')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  const addTodo = (
    text: string,
    priority: Priority,
    category: Category,
    dueDate: string | null,
  ) => {
    const trimmed = text.trim()
    if (!trimmed) return
    const newTodo: Todo = {
      id: uid(),
      text: trimmed,
      completed: false,
      priority,
      category,
      dueDate,
      createdAt: Date.now(),
      completedAt: null,
    }
    setTodos([newTodo, ...todos])
  }

  const toggleTodo = (id: string) => {
    setTodos(
      todos.map((t) =>
        t.id === id
          ? {
              ...t,
              completed: !t.completed,
              completedAt: !t.completed ? Date.now() : null,
            }
          : t,
      ),
    )
  }

  const editTodo = (id: string, patch: Partial<Todo>) => {
    setTodos(todos.map((t) => (t.id === id ? { ...t, ...patch } : t)))
  }

  const removeTodo = (id: string) => {
    setTodos(todos.filter((t) => t.id !== id))
  }

  const clearCompleted = () => {
    setTodos(todos.filter((t) => !t.completed))
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return todos.filter((t) => {
      if (filter === 'active' && t.completed) return false
      if (filter === 'completed' && !t.completed) return false
      if (categoryFilter !== 'any' && t.category !== categoryFilter)
        return false
      if (q && !t.text.toLowerCase().includes(q)) return false
      return true
    })
  }, [todos, filter, categoryFilter, query])

  const stats = useMemo(() => {
    const total = todos.length
    const completed = todos.filter((t) => t.completed).length
    const active = total - completed
    const today = todos.filter((t) => {
      if (!t.dueDate) return false
      const d = new Date(t.dueDate)
      const now = new Date()
      return (
        d.getFullYear() === now.getFullYear() &&
        d.getMonth() === now.getMonth() &&
        d.getDate() === now.getDate()
      )
    }).length
    return { total, completed, active, today }
  }, [todos])

  return (
    <div className="app-shell">
      <div className="background-orbs">
        <div className="orb orb-1" />
        <div className="orb orb-2" />
        <div className="orb orb-3" />
      </div>

      <main className="container">
        <header className="header">
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="title-block"
          >
            <div className="brand">
              <span className="brand-icon" aria-hidden>
                <Sparkles size={22} strokeWidth={2.5} />
              </span>
              <div>
                <h1>오늘 할 일</h1>
                <p>작은 한 걸음이 모여 멋진 하루가 됩니다 ✨</p>
              </div>
            </div>

            <button
              className="icon-btn theme-btn"
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
              aria-label="테마 전환"
              title={theme === 'light' ? '다크 모드' : '라이트 모드'}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={theme}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  style={{ display: 'inline-flex' }}
                >
                  {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
                </motion.span>
              </AnimatePresence>
            </button>
          </motion.div>

          <StatsPanel stats={stats} />
        </header>

        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="card"
        >
          <TodoInput onAdd={addTodo} />
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="card"
        >
          <FilterBar
            filter={filter}
            onFilterChange={setFilter}
            categoryFilter={categoryFilter}
            onCategoryChange={setCategoryFilter}
            query={query}
            onQueryChange={setQuery}
          />

          <div className="list-area">
            {filtered.length === 0 ? (
              <EmptyState hasTodos={todos.length > 0} />
            ) : (
              <TodoList
                todos={filtered}
                onToggle={toggleTodo}
                onEdit={editTodo}
                onRemove={removeTodo}
              />
            )}
          </div>

          <footer className="list-footer">
            <span className="left">
              <ListTodo size={14} />
              {stats.active}개 남음
            </span>
            <button
              className="ghost-btn"
              onClick={clearCompleted}
              disabled={stats.completed === 0}
              title="완료된 항목 삭제"
            >
              <Trash2 size={14} />
              완료 항목 비우기
            </button>
          </footer>
        </motion.section>

        <p className="footnote">
          <CheckCircle2 size={14} /> 데이터는 브라우저에 자동 저장돼요
        </p>
      </main>
    </div>
  )
}

function EmptyState({ hasTodos }: { hasTodos: boolean }) {
  return (
    <motion.div
      key="empty"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="empty-state"
    >
      <div className="empty-emoji">{hasTodos ? '🔍' : '🌱'}</div>
      <h3>{hasTodos ? '찾는 결과가 없어요' : '아직 할 일이 없어요'}</h3>
      <p>
        {hasTodos
          ? '검색어나 필터를 바꿔보세요.'
          : '위 입력창에 첫 번째 할 일을 적어볼까요?'}
      </p>
    </motion.div>
  )
}
