import {RouterProvider, useRouter} from './context/RouterContext';
import {Navbar} from './components/Navbar';
import {Footer} from './components/Footer';
import {HomePage} from './pages/HomePage';
import {ProjectsPage} from './pages/ProjectsPage';
import {AnalyticsPage} from './pages/AnalyticsPage';
import {WorkspacePage} from './pages/WorkspacePage';
import {SettingsPage} from './pages/SettingsPage';
import {HealthPage} from './pages/HealthPage';
import {NotFoundPage} from './pages/NotFoundPage';

function RouteView() {
  const {currentPath} = useRouter();

  switch (currentPath) {
    case '/':
      return <HomePage />;
    case '/projects':
      return <ProjectsPage />;
    case '/analytics':
      return <AnalyticsPage />;
    case '/workspace':
      return <WorkspacePage />;
    case '/settings':
      return <SettingsPage />;
    case '/health':
      return <HealthPage />;
    default:
      return <NotFoundPage path={currentPath} />;
  }
}

export default function App() {
  return (
    <RouterProvider>
      <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
        <Navbar />
        <main className="flex-1">
          <RouteView />
        </main>
        <Footer />
      </div>
    </RouterProvider>
  );
}
