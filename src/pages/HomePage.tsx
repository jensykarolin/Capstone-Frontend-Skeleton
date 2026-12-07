import {useState} from 'react';
import {ArrowRight, Layers} from 'lucide-react';
import {Link} from '../context/RouterContext';
import {CAPSTONE_SCREENS} from '../data/capstoneScreens';
import {SectionCard} from '../components/PageShell';

const HERO_IMAGE_SRC = '/src/assets/images/capstone_studio_workspace_1796659913753.jpg';

const ARCHITECTURE_METRICS = [
  {label: 'Application Routes', value: '6', detail: 'Active & placeholder screens'},
  {label: 'Viewport Targets', value: '375–1280px', detail: 'Mobile & desktop breakpoints'},
  {label: 'Component Surface', value: 'Modular', detail: 'Shared layout & card primitives'},
  {label: 'Health Endpoint', value: '/api/health', detail: 'Live JSON fetch & retry states'},
];

export function HomePage() {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="mx-auto w-full max-w-[1200px] px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      {/* Hero Split */}
      <section className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="flex flex-col justify-center lg:col-span-6">
          <p className="text-xs font-medium text-slate-500">
            Meridian Capstone · Interface Skeleton
          </p>
          <h1
            className="mt-3 font-display font-bold tracking-tight text-slate-900"
            style={{
              fontSize: 'clamp(2.125rem, 3.8vw, 3.25rem)',
              lineHeight: 1.12,
              textWrap: 'balance',
            }}
          >
            A structured frontend foundation for every capstone screen.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600">
            Built with a restrained color system, reusable layout primitives, responsive navigation across mobile and desktop viewports, and a live diagnostic endpoint ready for incremental feature delivery.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <Link
              to="/projects"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-800 px-5 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-blue-900 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
            >
              <span>Explore Projects</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/health"
              className="inline-flex min-h-[44px] items-center text-sm font-medium text-slate-700 underline decoration-slate-300 underline-offset-4 transition-colors duration-150 hover:text-slate-900 hover:decoration-slate-500 whitespace-nowrap"
            >
              Inspect API Health
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="relative h-64 w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100 sm:h-80 lg:h-full lg:min-h-[360px]">
            {!imageError ? (
              <img
                src={HERO_IMAGE_SRC}
                alt="Minimalist architectural studio workspace with oak desk and natural daylight"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 via-slate-50 to-slate-200 p-6 text-center">
                <Layers className="h-8 w-8 text-slate-400" />
                <p className="mt-3 font-display text-sm font-semibold text-slate-700">
                  Meridian Workspace Shell
                </p>
                <p className="mt-1 text-xs text-slate-500">
                  Responsive 12-column grid architecture
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Full-Width 4-Column Structural Strip */}
      <section aria-label="Architecture summary" className="mt-12">
        <div className="grid grid-cols-1 divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
          {ARCHITECTURE_METRICS.map((item, idx) => (
            <div
              key={item.label}
              className={`p-5 ${
                idx === 1 ? 'sm:border-l sm:border-slate-200 lg:border-l-0' : ''
              } ${idx >= 2 ? 'sm:border-t sm:border-slate-200 lg:border-t-0' : ''}`}
            >
              <p className="text-xs font-medium text-slate-500">{item.label}</p>
              <p className="mt-1.5 font-mono text-xl font-semibold tracking-tight text-slate-900 tabular-nums">
                {item.value}
              </p>
              <p className="mt-1 text-xs text-slate-600">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Capstone Screen Directory */}
      <section className="mt-14">
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
              Screen Directory
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Every route defined in the capstone skeleton, ready for incremental feature build-out.
            </p>
          </div>
          <span className="font-mono text-xs text-slate-500 tabular-nums">
            {CAPSTONE_SCREENS.length} routes mapped
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CAPSTONE_SCREENS.map((screen) => (
            <Link
              key={screen.id}
              to={screen.route}
              className="group block rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-800"
            >
              <SectionCard className="flex h-full flex-col justify-between group-hover:border-slate-300 group-hover:bg-slate-50/40">
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-slate-700">{screen.route}</span>
                      <span aria-hidden="true">·</span>
                      <span>{screen.scope}</span>
                    </div>
                    <span>{screen.status}</span>
                  </div>

                  <h3 className="mt-3 font-display text-lg font-semibold text-slate-900">
                    {screen.number}. {screen.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {screen.summary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-xs text-slate-500">
                  <span>{screen.deliverables.length} skeleton modules</span>
                  <span className="inline-flex items-center gap-1 font-medium text-blue-800">
                    Open screen
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </span>
                </div>
              </SectionCard>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
