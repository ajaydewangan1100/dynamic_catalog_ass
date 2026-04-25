import catalogData from '../assets/data/catalog.json'
import type { CatalogItem, CatalogItemInput } from '../types/catalog'

const createItemId = (value: string, index: number): string =>
  `${value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')}-${index + 1}`

export const catalogItems: CatalogItem[] = (
  catalogData satisfies CatalogItemInput[]
).map((item, index) => ({
  ...item,
  id: createItemId(item.itemname, index),
}))

export const catalogCategories = Array.from(
  new Set(catalogItems.map((item) => item.category)),
).sort((a, b) => a.localeCompare(b))
