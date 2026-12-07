import {Link} from '../context/RouterContext';
import {PageShell, SectionCard} from '../components/PageShell';

export function NotFoundPage({path}: {path: string}) {
  return (
    <PageShell
      sectionLabel="Not Found"
      title="Route Not Mapped"
      description={`No screen is registered for "${path}". Return to the homepage to browse available routes.`}
    >
      <SectionCard className="max-w-lg">
        <p className="text-sm text-slate-600">
          Use the navigation bar above or return directly to the capstone overview.
        </p>
        <div className="mt-5">
          <Link
            to="/"
            className="inline-flex min-h-[40px] items-center rounded-lg bg-blue-800 px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-blue-900 whitespace-nowrap"
          >
            Back to Home
          </Link>
        </div>
      </SectionCard>
    </PageShell>
  );
}
