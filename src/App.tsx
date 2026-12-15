/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { AppProvider } from './context/AppContext';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/HomePage';
import { TopicsMapPage } from './pages/TopicsMapPage';
import { TopicWorkspacePage } from './pages/TopicWorkspacePage';
import { GamesArenaPage } from './pages/GamesArenaPage';
import { TeacherRoomPage } from './pages/TeacherRoomPage';
import { ResultsPage } from './pages/ResultsPage';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AppProvider>
        <HashRouter>
          <Layout>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/map" element={<TopicsMapPage />} />
              <Route path="/topic/:id" element={<TopicWorkspacePage />} />
              <Route path="/games" element={<GamesArenaPage />} />
              <Route path="/teacher" element={<TeacherRoomPage />} />
              <Route path="/results" element={<ResultsPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Layout>
        </HashRouter>
      </AppProvider>
    </MotionConfig>
  );
}
