import { Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import BottomNav from './components/layout/BottomNav';
import OfflineBanner from './components/layout/OfflineBanner';
import MapPage from './pages/MapPage';
import StagePage from './pages/StagePage';
import SharePage from './pages/SharePage';
import RoutesPage from './pages/RoutesPage';

export default function App() {
  return (
    <AppProvider>
      <div
        style={{
          position: 'relative',
          height: '100dvh',
          overflow: 'hidden',
          background: '#0E1628',
          color: '#F3F6FC',
        }}
      >
        <OfflineBanner />

        {/* Page area sits above the 72px bottom nav */}
        <main style={{ position: 'absolute', inset: '0 0 72px 0' }}>
          <Routes>
            <Route path="/" element={<MapPage />} />
            <Route path="/stages" element={<StagePage />} />
            <Route path="/share" element={<SharePage />} />
            <Route path="/routes" element={<RoutesPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <BottomNav />
      </div>
    </AppProvider>
  );
}