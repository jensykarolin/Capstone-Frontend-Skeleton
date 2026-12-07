import {Link} from '../context/RouterContext';

const FOOTER_LINKS = [
  {label: 'Home', to: '/'},
  {label: 'Projects', to: '/projects'},
  {label: 'Analytics', to: '/analytics'},
  {label: 'Workspace', to: '/workspace'},
  {label: 'Settings', to: '/settings'},
  {label: 'Health', to: '/health'},
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-4 py-8 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div className="flex flex-col gap-1">
          <span className="font-display text-base font-semibold tracking-tight text-slate-900">
            Meridian
          </span>
          <p className="text-xs text-slate-500">
            FE-04 Capstone Frontend Skeleton · Responsive Layout & Route Architecture
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-6 gap-y-2"
        >
          {FOOTER_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="text-sm text-slate-600 transition-colors duration-150 hover:text-slate-900 whitespace-nowrap"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <p className="text-xs text-slate-500 whitespace-nowrap">
          © 2026 Meridian Capstone
        </p>
      </div>
    </footer>
  );
}
