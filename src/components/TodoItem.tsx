import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Check, Pencil, Trash2, X } from 'lucide-react'
import {
  CATEGORY_META,
  PRIORITY_META,
  type Todo,
} from '../types'
import { formatDate, isOverdue, isToday } from '../utils'

interface Props {
  todo: Todo
  onToggle: (id: string) => void
  onEdit: (id: string, patch: Partial<Todo>) => void
  onRemove: (id: string) => void
}

export default function TodoItem({ todo, onToggle, onEdit, onRemove }: Props) {
  const [isEditing, setIsEditing] = useState(false)
  const [draft, setDraft] = useState(todo.text)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus()
      inputRef.current?.select()
    }
  }, [isEditing])

  const cat = CATEGORY_META[todo.category]
  const pri = PRIORITY_META[todo.priority]

  const overdue = isOverdue(todo.dueDate, todo.completed)
  const today = isToday(todo.dueDate)

  const saveEdit = () => {
    const trimmed = draft.trim()
    if (trimmed && trimmed !== todo.text) {
      onEdit(todo.id, { text: trimmed })
    } else {
      setDraft(todo.text)
    }
    setIsEditing(false)
  }

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 12, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, x: -40, scale: 0.95 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      className={`todo-item ${todo.completed ? 'is-completed' : ''}`}
      style={{ ['--accent' as string]: cat.color }}
    >
      <button
        className={`check ${todo.completed ? 'checked' : ''}`}
        onClick={() => onToggle(todo.id)}
        aria-label="완료 표시"
      >
        {todo.completed && <Check size={14} strokeWidth={3} />}
      </button>

      <div className="todo-body">
        {isEditing ? (
          <input
            ref={inputRef}
            className="edit-input"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={saveEdit}
            onKeyDown={(e) => {
              if (e.key === 'Enter') saveEdit()
              else if (e.key === 'Escape') {
                setDraft(todo.text)
                setIsEditing(false)
              }
            }}
          />
        ) : (
          <p className="todo-text" onDoubleClick={() => setIsEditing(true)}>
            {todo.text}
          </p>
        )}

        <div className="todo-meta">
          <span
            className="tag"
            style={{ background: `${cat.color}1a`, color: cat.color }}
          >
            {cat.emoji} {cat.label}
          </span>

          <span
            className="tag"
            style={{ background: `${pri.color}1a`, color: pri.color }}
          >
            {pri.dot} {pri.label}
          </span>

          {todo.dueDate && (
            <span
              className={`tag date-tag ${overdue ? 'overdue' : ''} ${
                today ? 'today' : ''
              }`}
            >
              <Calendar size={12} />
              {formatDate(todo.dueDate)}
              {today && ' · 오늘'}
              {overdue && ' · 지남'}
            </span>
          )}
        </div>
      </div>

      <div className="todo-actions">
        {isEditing ? (
          <button
            className="icon-btn"
            onClick={() => {
              setDraft(todo.text)
              setIsEditing(false)
            }}
            aria-label="편집 취소"
          >
            <X size={16} />
          </button>
        ) : (
          <button
            className="icon-btn"
            onClick={() => setIsEditing(true)}
            aria-label="편집"
          >
            <Pencil size={15} />
          </button>
        )}
        <button
          className="icon-btn danger"
          onClick={() => onRemove(todo.id)}
          aria-label="삭제"
        >
          <Trash2 size={15} />
        </button>
      </div>
    </motion.li>
  )
}
