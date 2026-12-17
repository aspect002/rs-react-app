/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Character Catalog here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */

import { Navigate, Route, Routes } from 'react-router';
import { AboutPage, CatalogPage, CharacterDetailPage, Layout, NotFoundPage } from './pages';

export function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Navigate to="/characters?page=1" replace />} />
        <Route path="characters" element={<CatalogPage />}>
          <Route path=":id" element={<CharacterDetailPage />} />
        </Route>
        <Route path="about" element={<AboutPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
