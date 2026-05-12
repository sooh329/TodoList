import { Search } from 'lucide-react'
import { CATEGORY_META, type Category, type Filter } from '../types'

interface Props {
  filter: Filter
  onFilterChange: (f: Filter) => void
  categoryFilter: Category | 'any'
  onCategoryChange: (c: Category | 'any') => void
  query: string
  onQueryChange: (q: string) => void
}

const FILTERS: { value: Filter; label: string }[] = [
  { value: 'all', label: '전체' },
  { value: 'active', label: '진행 중' },
  { value: 'completed', label: '완료' },
]

export default function FilterBar({
  filter,
  onFilterChange,
  categoryFilter,
  onCategoryChange,
  query,
  onQueryChange,
}: Props) {
  return (
    <div className="filter-bar">
      <div className="search-wrap">
        <Search size={16} />
        <input
          type="text"
          placeholder="검색어를 입력해보세요…"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
        />
      </div>

      <div className="segmented">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            className={`seg-btn ${filter === f.value ? 'seg-active' : ''}`}
            onClick={() => onFilterChange(f.value)}
          >
            {f.label}
          </button>
        ))}
      </div>

      <select
        className="category-select"
        value={categoryFilter}
        onChange={(e) =>
          onCategoryChange(e.target.value as Category | 'any')
        }
      >
        <option value="any">🌈 모든 카테고리</option>
        {(Object.keys(CATEGORY_META) as Category[]).map((c) => (
          <option key={c} value={c}>
            {CATEGORY_META[c].emoji} {CATEGORY_META[c].label}
          </option>
        ))}
      </select>
    </div>
  )
}
