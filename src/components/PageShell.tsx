import React from 'react';
import {Link} from '../context/RouterContext';

interface PageShellProps {
  sectionLabel: string;
  title: string;
  description: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}

export function PageShell({
  sectionLabel,
  title,
  description,
  action,
  children,
}: PageShellProps) {
  return (
    <div className="mx-auto w-full max-w-[1200px] px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 border-b border-slate-200 pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <nav aria-label="Breadcrumb" className="mb-3 flex items-center gap-2 text-xs text-slate-500">
            <Link to="/" className="hover:text-slate-900 transition-colors">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-slate-700 font-medium">{sectionLabel}</span>
          </nav>
          <h1
            className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
            style={{textWrap: 'balance'}}
          >
            {title}
          </h1>
          <p className="mt-2.5 text-base leading-relaxed text-slate-600">
            {description}
          </p>
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>

      {children}
    </div>
  );
}

interface SectionCardProps {
  children: React.ReactNode;
  className?: string;
}

export function SectionCard({children, className = ''}: SectionCardProps) {
  return (
    <div
      className={`rounded-xl border border-slate-200 bg-white p-6 transition-colors duration-150 hover:border-slate-300 ${className}`}
    >
      {children}
    </div>
  );
}
