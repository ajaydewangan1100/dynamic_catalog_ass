import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { ALL_CATEGORIES } from '../constants/filters'

export interface CatalogPreferencesState {
  darkMode: boolean
  favoriteIds: string[]
  searchTerm: string
  selectedCategory: string
}

export const initialCatalogPreferencesState: CatalogPreferencesState = {
  darkMode: false,
  favoriteIds: [],
  searchTerm: '',
  selectedCategory: ALL_CATEGORIES,
}

export const catalogPreferencesSlice = createSlice({
  name: 'catalogPreferences',
  initialState: initialCatalogPreferencesState,
  reducers: {
    setSearchTerm: (state, action: PayloadAction<string>) => {
      state.searchTerm = action.payload
    },
    setSelectedCategory: (state, action: PayloadAction<string>) => {
      state.selectedCategory = action.payload
    },
    toggleDarkMode: (state) => {
      state.darkMode = !state.darkMode
    },
    toggleFavorite: (state, action: PayloadAction<string>) => {
      const favoriteId = action.payload
      state.favoriteIds = state.favoriteIds.includes(favoriteId)
        ? state.favoriteIds.filter((id) => id !== favoriteId)
        : [...state.favoriteIds, favoriteId]
    },
  },
})

export const {
  setSearchTerm,
  setSelectedCategory,
  toggleDarkMode,
  toggleFavorite,
} = catalogPreferencesSlice.actions

export const catalogPreferencesReducer = catalogPreferencesSlice.reducer
