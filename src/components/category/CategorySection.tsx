import { memo } from 'react'
import type { CatalogItem } from '../../types/catalog'
import { ProductCard } from '../product/ProductCard'

interface CategorySectionProps {
  category: string
  items: CatalogItem[]
}

function CategorySectionComponent({ category, items }: CategorySectionProps) {
  return (
    <section className="space-y-4">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-950 dark:text-white">
            {category}
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            {items.length} curated {items.length === 1 ? 'item' : 'items'}
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item) => (
          <ProductCard item={item} key={item.id} />
        ))}
      </div>
    </section>
  )
}

export const CategorySection = memo(CategorySectionComponent)
