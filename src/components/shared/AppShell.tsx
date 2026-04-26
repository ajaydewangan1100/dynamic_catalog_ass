import { Moon, Search, Sun } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { Outlet, useLocation,useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "../ui/Button";
import {
  setSearchTerm,
  toggleDarkMode,
} from "../../store/catalogPreferencesSlice";
import type { AppDispatch, RootState } from "../../store/store";

export function AppShell() {
  const dispatch = useDispatch<AppDispatch>();
  const { darkMode, searchTerm } = useSelector(
    (state: RootState) => state.catalogPreferences,
  );

  const navigate= useNavigate();
  const location = useLocation();

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-600 dark:text-cyan-300">
              Dynamic Catalog
            </p>
            <h1 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
              Multi-category product explorer
            </h1>
          </div>
          <div className="flex w-full items-center gap-2 lg:w-auto">
            <label className="relative block min-w-0 flex-1 lg:w-80 lg:flex-none">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                className="h-10 w-full rounded-md border border-slate-200 bg-white pl-9 pr-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-cyan-500 focus:ring-2 focus:ring-cyan-100 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:focus:ring-cyan-950"
                onChange={(event) =>{
                  if(location.pathname !== "/") navigate(-1)
                  dispatch(setSearchTerm(event.target.value))}
                }
                placeholder="Search items, specs, categories"
                value={searchTerm}
              />
            </label>
            <Button
              aria-label="Toggle dark mode"
              className="w-10 shrink-0 px-0"
              onClick={() => dispatch(toggleDarkMode())}
              type="button">
              {darkMode ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </Button>
          </div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Outlet />
      </main>
    </div>
  );
}
