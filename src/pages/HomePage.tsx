import { motion } from "framer-motion";
import { useSelector } from "react-redux";
import { CategoryFilter } from "../components/category/CategoryFilter";
import { CategorySection } from "../components/category/CategorySection";
import { EmptyState } from "../components/shared/EmptyState";
import { catalogCategories, catalogItems } from "../constants/catalog";
import { ALL_CATEGORIES } from "../constants/filters";
import type { RootState } from "../store/store";

export default function HomePage() {
  const { searchTerm, selectedCategory } = useSelector(
    (state: RootState) => state.catalogPreferences,
  );
  const normalizedSearch = searchTerm.trim().toLowerCase();
  const filteredItems = catalogItems.filter((item) => {
    const matchesCategory =
      selectedCategory === ALL_CATEGORIES || item.category === selectedCategory;
    const matchesSearch =
      normalizedSearch.length === 0 ||
      item.itemname.toLowerCase().includes(normalizedSearch) ||
      item.category.toLowerCase().includes(normalizedSearch) ||
      item.itemprops.some(
        (property) =>
          property.label.toLowerCase().includes(normalizedSearch) ||
          property.value.toLowerCase().includes(normalizedSearch),
      );

    return matchesCategory && matchesSearch;
  });
  const groupedItems = filteredItems.reduce<
    Record<string, typeof catalogItems>
  >(
    (groups, item) => ({
      ...groups,
      [item.category]: [...(groups[item.category] ?? []), item],
    }),
    {},
  );
  const categoryEntries = Object.entries(groupedItems);

  return (
    <div className="space-y-8">
      {/* <section className="grid gap-4 rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <p className="text-sm font-semibold text-cyan-700 dark:text-cyan-300">
            Browse everything in one typed data model
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
            {filteredItems.length} products across {catalogCategories.length} categories
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
            Category sections, cards, and details are rendered from the same JSON
            shape with no hardcoded attributes.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
          <div className="rounded-md bg-cyan-50 p-3 dark:bg-cyan-950">
            <p className="font-bold text-cyan-800 dark:text-cyan-100">
              {catalogCategories.length}
            </p>
            <p className="text-cyan-700 dark:text-cyan-300">Categories</p>
          </div>
          <div className="rounded-md bg-emerald-50 p-3 dark:bg-emerald-950">
            <p className="font-bold text-emerald-800 dark:text-emerald-100">
              {catalogItems.length}
            </p>
            <p className="text-emerald-700 dark:text-emerald-300">Items</p>
          </div>
          <div className="rounded-md bg-amber-50 p-3 dark:bg-amber-950">
            <p className="font-bold text-amber-800 dark:text-amber-100">
              JSON
            </p>
            <p className="text-amber-700 dark:text-amber-300">Local data</p>
          </div>
        </div>
      </section> */}

      <CategoryFilter categories={catalogCategories} />

      {categoryEntries.length > 0 ? (
        <motion.div
          animate={{ opacity: 1 }}
          className="space-y-10"
          initial={{ opacity: 0 }}
          transition={{ duration: 0.25 }}>
          {categoryEntries.map(([category, categoryItems]) => (
            <CategorySection
              category={category}
              items={categoryItems}
              key={category}
            />
          ))}
        </motion.div>
      ) : (
        <EmptyState
          description="Try a different search term or clear the selected category filter."
          title="No catalog items found"
        />
      )}
    </div>
  );
}
