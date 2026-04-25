import { useDispatch, useSelector } from 'react-redux'
import { ALL_CATEGORIES } from '../../constants/filters'
import { setSelectedCategory } from '../../store/catalogPreferencesSlice'
import type { AppDispatch, RootState } from '../../store/store'
import { Button } from '../ui/Button'

interface CategoryFilterProps {
  categories: string[]
}

export function CategoryFilter({ categories }: CategoryFilterProps) {
  const dispatch = useDispatch<AppDispatch>()
  const selectedCategory = useSelector(
    (state: RootState) => state.catalogPreferences.selectedCategory,
  )
  const options = [ALL_CATEGORIES, ...categories]

  return (
    <div className="flex gap-2 overflow-x-auto py-2 pl-1">
      {options.map((category) => (
        <Button
          className="shrink-0"
          key={category}
          onClick={() => dispatch(setSelectedCategory(category))}
          type="button"
          variant={selectedCategory === category ? 'primary' : 'secondary'}
        >
          {category}
        </Button>
      ))}
    </div>
  )
}
