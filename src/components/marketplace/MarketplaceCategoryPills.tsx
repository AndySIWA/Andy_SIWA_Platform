'use client'

import type { MarketplaceCategory } from '@/sanity/lib/data'

interface MarketplaceCategoryPillsProps {
  categories: MarketplaceCategory[]
  selected: string
  counts: Record<string, number>
  totalCount: number
  onSelect: (category: string) => void
}

export const ALL_CATEGORIES = 'Tous'

export default function MarketplaceCategoryPills({
  categories,
  selected,
  counts,
  totalCount,
  onSelect,
}: MarketplaceCategoryPillsProps) {
  const pills = [
    { value: ALL_CATEGORIES, label: ALL_CATEGORIES, icon: '✦', count: totalCount },
    ...categories.map((category) => ({
      value: category.title,
      label: category.title,
      icon: category.icon,
      count: counts[category.title] ?? 0,
    })),
  ]

  return (
    <div
      role="group"
      aria-label="Filtrer par catégorie"
      className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden"
    >
      {pills.map((pill) => {
        const isActive = selected === pill.value
        return (
          <button
            key={pill.value}
            type="button"
            aria-pressed={isActive}
            onClick={() => onSelect(pill.value)}
            className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors ${
              isActive
                ? 'border-slate-900 bg-slate-900 text-white shadow-sm'
                : 'border-slate-200 bg-white text-slate-600 hover:border-cyan-300 hover:text-cyan-700'
            }`}
          >
            {pill.icon && (
              <span aria-hidden="true" className="text-sm leading-none">
                {pill.icon}
              </span>
            )}
            <span>{pill.label}</span>
            <span
              className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                isActive ? 'bg-white/15 text-white' : 'bg-slate-100 text-slate-500'
              }`}
            >
              {pill.count}
            </span>
          </button>
        )
      })}
    </div>
  )
}
