import { Heart } from 'lucide-react'
import { memo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import type { CatalogItem } from '../../types/catalog'
import { toggleFavorite } from '../../store/catalogPreferencesSlice'
import type { AppDispatch, RootState } from '../../store/store'
import { Badge } from '../ui/Badge'
import { Card } from '../ui/Card'

interface ProductCardProps {
  item: CatalogItem
}

function ProductCardComponent({ item }: ProductCardProps) {
  const dispatch = useDispatch<AppDispatch>()
  const favoriteIds = useSelector(
    (state: RootState) => state.catalogPreferences.favoriteIds,
  )
  const isFavorite = favoriteIds.includes(item.id)

  return (
    <motion.article whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
      <Card className="group h-full overflow-hidden transition hover:border-cyan-300 hover:shadow-lg hover:shadow-cyan-950/10 dark:hover:border-cyan-800">
        <Link aria-label={`View details for ${item.itemname}`} to={`/item/${item.id}`}>
          <div className="aspect-[4/3] overflow-hidden bg-slate-100 dark:bg-slate-800">
            <img
              alt={item.itemname}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              decoding="async"
              loading="lazy"
              src={item.image}
            />
          </div>
        </Link>
        <div className="space-y-4 p-4">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 space-y-2">
              <Badge tone="accent">{item.category}</Badge>
              <Link to={`/item/${item.id}`}>
                <h3 className="line-clamp-2 text-base font-bold text-slate-950 transition hover:text-cyan-700 dark:text-white dark:hover:text-cyan-300">
                  {item.itemname}
                </h3>
              </Link>
            </div>
            <button
              aria-label={isFavorite ? 'Remove favorite' : 'Add favorite'}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-500 transition hover:border-rose-200 hover:text-rose-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
              onClick={() => dispatch(toggleFavorite(item.id))}
              type="button"
            >
              <Heart
                className="h-4 w-4"
                fill={isFavorite ? 'currentColor' : 'none'}
              />
            </button>
          </div>
          <dl className="grid grid-cols-2 gap-2 text-xs">
            {item.itemprops.slice(0, 2).map((property) => (
              <div
                className="rounded-md bg-slate-50 p-2 dark:bg-slate-800"
                key={property.label}
              >
                <dt className="font-medium text-slate-500 dark:text-slate-400">
                  {property.label}
                </dt>
                <dd className="mt-1 truncate font-semibold text-slate-800 dark:text-slate-100">
                  {property.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Card>
    </motion.article>
  )
}

export const ProductCard = memo(ProductCardComponent)
