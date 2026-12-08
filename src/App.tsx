import { Suspense, lazy } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Landing from './pages/Landing';

// Landing is tiny and eager. Each business is its own lazy chunk, so a
// cleaning visitor never downloads photography code (and vice versa).
const CleaningHome = lazy(() => import('./pages/CleaningHome'));
const SuburbPage = lazy(() =>
  import('./features/suburb').then((m) => ({ default: m.SuburbPage })),
);
const PhotographyLayout = lazy(() => import('./features/photography/Layout'));
const PhotographyHome = lazy(() =>
  import('./features/photography/pages').then((m) => ({ default: m.PhotographyHome })),
);
const PhotographyPortfolio = lazy(() =>
  import('./features/photography/pages').then((m) => ({ default: m.PhotographyPortfolio })),
);
const PhotographyFilms = lazy(() =>
  import('./features/photography/pages').then((m) => ({ default: m.PhotographyFilms })),
);
const PhotographyContact = lazy(() =>
  import('./features/photography/pages').then((m) => ({ default: m.PhotographyContact })),
);
const NotFound = lazy(() => import('./pages/NotFound'));

const PageFallback = () => (
  <div className="min-h-screen bg-white" />
);

export default function App() {
  return (
    <Suspense fallback={<PageFallback />}>
      <Routes>
        <Route path="/" element={<Landing />} />

        {/* ── Cleaning ── (suburb URLs unchanged, so existing Google links keep working) */}
        <Route path="/cleaning" element={<CleaningHome />} />
        <Route path="/cleaning/:slug" element={<SuburbPage />} />

        {/* ── Photography ── */}
        <Route
          path="/photography"
          element={
            <Suspense fallback={<PageFallback />}>
              <PhotographyLayout />
            </Suspense>
          }
        >
          <Route index element={<PhotographyHome />} />
          <Route path="films" element={<PhotographyFilms />} />
          <Route path="portfolio" element={<PhotographyPortfolio />} />
          <Route path="contact" element={<PhotographyContact />} />
        </Route>

        {/* ── Friendly aliases (also 301'd by the host in public/_redirects) ── */}
        <Route path="/services/*" element={<Navigate to="/cleaning" replace />} />
        <Route path="/photos/*" element={<Navigate to="/photography" replace />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}
