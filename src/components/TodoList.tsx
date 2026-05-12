import { AnimatePresence } from 'framer-motion'
import type { Todo } from '../types'
import TodoItem from './TodoItem'

interface Props {
  todos: Todo[]
  onToggle: (id: string) => void
  onEdit: (id: string, patch: Partial<Todo>) => void
  onRemove: (id: string) => void
}

export default function TodoList({ todos, onToggle, onEdit, onRemove }: Props) {
  return (
    <ul className="todo-list">
      <AnimatePresence initial={false}>
        {todos.map((todo) => (
          <TodoItem
            key={todo.id}
            todo={todo}
            onToggle={onToggle}
            onEdit={onEdit}
            onRemove={onRemove}
          />
        ))}
      </AnimatePresence>
    </ul>
  )
}
