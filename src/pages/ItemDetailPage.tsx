import { ArrowLeft, Heart } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Badge } from '../components/ui/Badge'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { ErrorState } from '../components/shared/ErrorState'
import { catalogItems } from '../constants/catalog'
import { toggleFavorite } from '../store/catalogPreferencesSlice'
import type { AppDispatch, RootState } from '../store/store'

export default function ItemDetailPage() {
  const { id } = useParams()
  const dispatch = useDispatch<AppDispatch>()
  const favoriteIds = useSelector(
    (state: RootState) => state.catalogPreferences.favoriteIds,
  )
  const item = catalogItems.find((catalogItem) => catalogItem.id === id)
  const navigate = useNavigate();

  if (!item) {
    return (
      <ErrorState
        message="The requested catalog item does not exist in the local JSON data."
      />
    )
  }

  const isFavorite = favoriteIds.includes(item.id)

  return (
    <motion.div
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
      initial={{ opacity: 0, y: 8 }}
      transition={{ duration: 0.25 }}
    >
      <button
        className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-cyan-700 dark:text-slate-300 dark:hover:text-cyan-300"
        onClick={() => navigate(-1)}
      >
        <ArrowLeft className="h-4 w-4" />
        Back to catalog
      </button>

      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <Card className="overflow-hidden">
          <div className="aspect-[16/11] bg-slate-100 dark:bg-slate-800">
            <img
              alt={item.itemname}
              className="h-full w-full object-cover"
              decoding="async"
              fetchPriority="high"
              src={item.image}
            />
          </div>
        </Card>

        <div className="space-y-5">
          <Card className="p-5">
            <div className="flex items-start justify-between gap-4">
              <div className="space-y-3">
                <Badge tone="success">{item.category}</Badge>
                <div>
                  <h2 className="text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
                    {item.itemname}
                  </h2>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                    Details are generated dynamically from itemprops.
                  </p>
                </div>
              </div>
              <Button
                aria-label={isFavorite ? 'Remove favorite' : 'Add favorite'}
                className="w-10 shrink-0 px-0"
                onClick={() => dispatch(toggleFavorite(item.id))}
                type="button"
              >
                <Heart
                  className="h-4 w-4"
                  fill={isFavorite ? 'currentColor' : 'none'}
                />
              </Button>
            </div>
          </Card>

          <Card className="p-5">
            <h3 className="text-lg font-bold text-slate-950 dark:text-white">
              Attributes
            </h3>
            <dl className="mt-4 grid gap-3 sm:grid-cols-2">
              {item.itemprops.map((property) => (
                <div
                  className="rounded-md border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950"
                  key={`${property.label}-${property.value}`}
                >
                  <dt className="text-xs font-semibold uppercase text-slate-500 dark:text-slate-400">
                    {property.label}
                  </dt>
                  <dd className="mt-1 text-sm font-bold text-slate-950 dark:text-white">
                    {property.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Card>
        </div>
      </section>
    </motion.div>
  )
}
