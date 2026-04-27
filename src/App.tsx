import { Suspense, lazy } from "react";
import { Provider } from "react-redux";
import { HashRouter, Navigate, Route, Routes } from "react-router-dom";
import { AppShell } from "./components/shared/AppShell";
import { Loader } from "./components/ui/Loader";
import { store } from "./store/store";

const HomePage = lazy(() => import("./pages/HomePage"));
const ItemDetailPage = lazy(() => import("./pages/ItemDetailPage"));

function App() {
  return (
    <Provider store={store}>
      <HashRouter>
        <Suspense fallback={<Loader />}>
          <Routes>
            <Route element={<AppShell />}>
              <Route element={<HomePage />} index />
              <Route element={<ItemDetailPage />} path="item/:id" />
              <Route element={<Navigate replace to="/" />} path="*" />
            </Route>
          </Routes>
        </Suspense>
      </HashRouter>
    </Provider>
  );
}

export default App;
