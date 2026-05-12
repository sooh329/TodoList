export type Priority = 'low' | 'medium' | 'high'

export type Category = 'work' | 'personal' | 'study' | 'shopping' | 'health' | 'other'

export type Filter = 'all' | 'active' | 'completed'

export interface Todo {
  id: string
  text: string
  completed: boolean
  priority: Priority
  category: Category
  dueDate: string | null
  createdAt: number
  completedAt: number | null
}

export const CATEGORY_META: Record<
  Category,
  { label: string; emoji: string; color: string }
> = {
  work: { label: '업무', emoji: '💼', color: '#6366f1' },
  personal: { label: '개인', emoji: '🌿', color: '#10b981' },
  study: { label: '공부', emoji: '📚', color: '#f59e0b' },
  shopping: { label: '쇼핑', emoji: '🛒', color: '#ec4899' },
  health: { label: '건강', emoji: '💪', color: '#ef4444' },
  other: { label: '기타', emoji: '✨', color: '#8b5cf6' },
}

export const PRIORITY_META: Record<
  Priority,
  { label: string; color: string; dot: string }
> = {
  low: { label: '낮음', color: '#22c55e', dot: '🟢' },
  medium: { label: '보통', color: '#f59e0b', dot: '🟡' },
  high: { label: '높음', color: '#ef4444', dot: '🔴' },
}
