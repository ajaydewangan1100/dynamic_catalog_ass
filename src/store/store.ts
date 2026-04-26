import { configureStore } from "@reduxjs/toolkit";
import {
  catalogPreferencesReducer,
  initialCatalogPreferencesState,
  type CatalogPreferencesState,
} from "./catalogPreferencesSlice";

const STORAGE_KEY = "dynamic-catalog-preferences";

interface PersistedPreferences {
  darkMode: boolean;
  favoriteIds: string[];
}

const loadPersistedPreferences = (): PersistedPreferences => {
  try {
    const storedValue = window.localStorage.getItem(STORAGE_KEY);

    if (!storedValue) {
      return {
        darkMode: initialCatalogPreferencesState.darkMode,
        favoriteIds: initialCatalogPreferencesState.favoriteIds,
      };
    }

    const parsedValue = JSON.parse(
      storedValue,
    ) as Partial<PersistedPreferences>;

    return {
      darkMode: Boolean(parsedValue.darkMode),
      favoriteIds: Array.isArray(parsedValue.favoriteIds)
        ? parsedValue.favoriteIds
        : [],
    };
  } catch {
    return {
      darkMode: initialCatalogPreferencesState.darkMode,
      favoriteIds: initialCatalogPreferencesState.favoriteIds,
    };
  }
};

const persistedPreferences = loadPersistedPreferences();

export const store = configureStore({
  reducer: {
    catalogPreferences: catalogPreferencesReducer,
  },
  preloadedState: {
    catalogPreferences: {
      ...initialCatalogPreferencesState,
      ...persistedPreferences,
    } satisfies CatalogPreferencesState,
  },
});

store.subscribe(() => {
  const { darkMode, favoriteIds } = store.getState().catalogPreferences;
  window.localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({ darkMode, favoriteIds }),
  );
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
