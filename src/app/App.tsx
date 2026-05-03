import { Suspense, lazy, type ReactNode, useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router';
import { AnimatePresence, motion } from 'motion/react';
import { Theme } from './utils/themeConfig';

const LandingPage = lazy(() => import('./pages/LandingPage'));
const EditorPage = lazy(() => import('./pages/EditorPage'));

interface RouteShellProps {
  children: ReactNode;
}

function RouteShell({ children }: RouteShellProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.28, ease: 'easeOut' }}
      className="h-full w-full"
    >
      {children}
    </motion.div>
  );
}

interface AppRoutesProps {
  theme: Theme;
  onThemeToggle: () => void;
}

const RouteLoader = ({ theme }: { theme: Theme }) => (
  <div
    className="flex h-screen w-screen items-center justify-center"
    style={{ background: theme === 'dark' ? '#0b1220' : '#eef5fb', color: theme === 'dark' ? '#d6e2f2' : '#1b2a3c' }}
  >
    <motion.div
      animate={{ opacity: [0.35, 1, 0.35], y: [0, -4, 0] }}
      transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
      className="rounded-xl border px-4 py-2 text-sm"
      style={{ borderColor: theme === 'dark' ? '#334155' : '#c6d7ea' }}
    >
      Loading CodePilot AI...
    </motion.div>
  </div>
);

function AppRoutes({ theme, onThemeToggle }: AppRoutesProps) {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  }, [location.pathname]);

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <RouteShell>
              <LandingPage theme={theme} onThemeToggle={onThemeToggle} />
            </RouteShell>
          }
        />
        <Route
          path="/editor"
          element={
            <RouteShell>
              <EditorPage theme={theme} onThemeToggle={onThemeToggle} />
            </RouteShell>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  const [theme, setTheme] = useState<Theme>('dark');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const handleThemeToggle = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  return (
    <BrowserRouter>
      <Suspense fallback={<RouteLoader theme={theme} />}>
        <AppRoutes theme={theme} onThemeToggle={handleThemeToggle} />
      </Suspense>
    </BrowserRouter>
  );
}
