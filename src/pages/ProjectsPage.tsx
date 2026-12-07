import {useState} from 'react';
import {FolderKanban} from 'lucide-react';
import {PageShell, SectionCard} from '../components/PageShell';
import {PLACEHOLDER_PROJECTS} from '../data/capstoneScreens';
import {Link} from '../context/RouterContext';

type PhaseFilter = 'All' | 'Active' | 'Draft';

export function ProjectsPage() {
  const [filter, setFilter] = useState<PhaseFilter>('All');

  const visibleProjects = PLACEHOLDER_PROJECTS.filter((project) =>
    filter === 'All' ? true : project.phase === filter
  );

  return (
    <PageShell
      sectionLabel="Projects"
      title="Projects Directory"
      description="Placeholder module for tracking capstone initiatives, owners, and milestone progress. Full CRUD workflows will be wired in subsequent sprints."
      action={
        <Link
          to="/workspace"
          className="inline-flex min-h-[40px] items-center rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors duration-150 hover:border-slate-300 hover:bg-slate-50 whitespace-nowrap"
        >
          Open Workspace Queue
        </Link>
      }
    >
      <div className="space-y-6">
        {/* Interactive Filter Bar */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="tablist"
            aria-label="Filter projects by phase"
            className="inline-flex w-fit items-center gap-1 rounded-lg bg-slate-100 p-1"
          >
            {(['All', 'Active', 'Draft'] as PhaseFilter[]).map((tab) => {
              const selected = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setFilter(tab)}
                  className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap ${
                    selected
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
          <p className="font-mono text-xs text-slate-500 tabular-nums">
            Showing {visibleProjects.length} of {PLACEHOLDER_PROJECTS.length} initiatives
          </p>
        </div>

        {/* Desktop Table View */}
        <SectionCard className="hidden overflow-hidden p-0 md:block">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50/70 text-xs font-medium text-slate-500">
                <th className="px-6 py-3.5">Code</th>
                <th className="px-6 py-3.5">Initiative</th>
                <th className="px-6 py-3.5">Owner</th>
                <th className="px-6 py-3.5">Phase</th>
                <th className="px-6 py-3.5 text-right">Updated</th>
                <th className="px-6 py-3.5 text-right">Progress</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {visibleProjects.map((project) => (
                <tr
                  key={project.code}
                  className="transition-colors duration-150 hover:bg-slate-50"
                >
                  <td className="px-6 py-4 font-mono text-xs text-slate-500">
                    {project.code}
                  </td>
                  <td className="px-6 py-4 font-medium text-slate-900">
                    {project.name}
                  </td>
                  <td className="px-6 py-4 text-slate-600">{project.owner}</td>
                  <td className="px-6 py-4 text-slate-700">{project.phase}</td>
                  <td className="px-6 py-4 text-right font-mono text-xs text-slate-500 tabular-nums">
                    {project.updated}
                  </td>
                  <td className="px-6 py-4 text-right font-mono text-xs font-medium text-slate-900 tabular-nums">
                    {project.completion}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </SectionCard>

        {/* Mobile Card Stack (375px optimized) */}
        <div className="grid grid-cols-1 gap-4 md:hidden">
          {visibleProjects.map((project) => (
            <SectionCard key={project.code} className="p-5">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span className="font-mono">{project.code}</span>
                <span>{project.phase}</span>
              </div>
              <h2 className="mt-2 font-display text-base font-semibold text-slate-900">
                {project.name}
              </h2>
              <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-600">
                <span>{project.owner}</span>
                <span className="font-mono font-medium text-slate-900 tabular-nums">
                  {project.completion}
                </span>
              </div>
            </SectionCard>
          ))}
        </div>

        {/* Placeholder Scope Specification */}
        <SectionCard className="bg-slate-50/70">
          <div className="flex items-start gap-3">
            <FolderKanban className="mt-0.5 h-5 w-5 shrink-0 text-blue-800" />
            <div>
              <h2 className="font-display text-base font-semibold text-slate-900">
                Planned Screen Modules
              </h2>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                This skeleton screen reserves layout slots for initiative creation modals, milestone detail views, and team member assignment filters without implementing backend persistence yet.
              </p>
            </div>
          </div>
        </SectionCard>
      </div>
    </PageShell>
  );
}
