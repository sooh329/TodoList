import { motion } from 'framer-motion'
import { CalendarDays, CheckCheck, Flame, ListChecks } from 'lucide-react'

interface Stats {
  total: number
  completed: number
  active: number
  today: number
}

interface Props {
  stats: Stats
}

export default function StatsPanel({ stats }: Props) {
  const rate = stats.total === 0 ? 0 : Math.round((stats.completed / stats.total) * 100)

  const cards = [
    {
      label: '전체',
      value: stats.total,
      icon: <ListChecks size={16} />,
      tone: 'tone-indigo',
    },
    {
      label: '진행 중',
      value: stats.active,
      icon: <Flame size={16} />,
      tone: 'tone-amber',
    },
    {
      label: '완료',
      value: stats.completed,
      icon: <CheckCheck size={16} />,
      tone: 'tone-green',
    },
    {
      label: '오늘 마감',
      value: stats.today,
      icon: <CalendarDays size={16} />,
      tone: 'tone-pink',
    },
  ]

  return (
    <div className="stats-panel">
      <div className="stats-cards">
        {cards.map((c, i) => (
          <motion.div
            key={c.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.05 * i }}
            className={`stat-card ${c.tone}`}
          >
            <span className="stat-icon">{c.icon}</span>
            <div>
              <div className="stat-value">{c.value}</div>
              <div className="stat-label">{c.label}</div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="progress-block">
        <div className="progress-head">
          <span>달성률</span>
          <strong>{rate}%</strong>
        </div>
        <div className="progress-track">
          <motion.div
            className="progress-fill"
            initial={{ width: 0 }}
            animate={{ width: `${rate}%` }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          />
        </div>
      </div>
    </div>
  )
}
