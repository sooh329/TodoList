import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Plus } from 'lucide-react'
import {
  CATEGORY_META,
  PRIORITY_META,
  type Category,
  type Priority,
} from '../types'

interface Props {
  onAdd: (
    text: string,
    priority: Priority,
    category: Category,
    dueDate: string | null,
  ) => void
}

const CATEGORIES = Object.keys(CATEGORY_META) as Category[]
const PRIORITIES = Object.keys(PRIORITY_META) as Priority[]

export default function TodoInput({ onAdd }: Props) {
  const [text, setText] = useState('')
  const [priority, setPriority] = useState<Priority>('medium')
  const [category, setCategory] = useState<Category>('personal')
  const [dueDate, setDueDate] = useState<string>('')

  const submit = () => {
    if (!text.trim()) return
    onAdd(text, priority, category, dueDate || null)
    setText('')
    setDueDate('')
  }

  return (
    <div className="todo-input">
      <div className="input-row">
        <input
          type="text"
          className="text-input"
          placeholder="할 일을 입력하고 Enter를 눌러보세요…"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') submit()
          }}
        />
        <motion.button
          whileTap={{ scale: 0.95 }}
          whileHover={{ scale: 1.03 }}
          className="primary-btn"
          onClick={submit}
          disabled={!text.trim()}
        >
          <Plus size={18} strokeWidth={2.5} />
          <span>추가</span>
        </motion.button>
      </div>

      <div className="meta-row">
        <div className="chip-group">
          <span className="chip-label">카테고리</span>
          <div className="chips">
            {CATEGORIES.map((c) => {
              const meta = CATEGORY_META[c]
              const active = category === c
              return (
                <button
                  key={c}
                  className={`chip ${active ? 'chip-active' : ''}`}
                  onClick={() => setCategory(c)}
                  style={
                    active
                      ? ({
                          background: meta.color,
                          borderColor: meta.color,
                          color: '#fff',
                        } as React.CSSProperties)
                      : undefined
                  }
                >
                  <span>{meta.emoji}</span>
                  <span>{meta.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="chip-group">
          <span className="chip-label">우선순위</span>
          <div className="chips">
            {PRIORITIES.map((p) => {
              const meta = PRIORITY_META[p]
              const active = priority === p
              return (
                <button
                  key={p}
                  className={`chip ${active ? 'chip-active' : ''}`}
                  onClick={() => setPriority(p)}
                  style={
                    active
                      ? ({
                          background: meta.color,
                          borderColor: meta.color,
                          color: '#fff',
                        } as React.CSSProperties)
                      : undefined
                  }
                >
                  <span>{meta.dot}</span>
                  <span>{meta.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="chip-group">
          <span className="chip-label">
            <Calendar size={13} /> 마감일
          </span>
          <input
            type="date"
            className="date-input"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
          />
        </div>
      </div>
    </div>
  )
}
