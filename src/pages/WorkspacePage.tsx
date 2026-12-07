import {useState} from 'react';
import {CheckSquare, Square} from 'lucide-react';
import {PageShell, SectionCard} from '../components/PageShell';
import {PLACEHOLDER_TASKS} from '../data/capstoneScreens';

type StageFilter = 'All' | 'In Review' | 'Planned';

export function WorkspacePage() {
  const [stageFilter, setStageFilter] = useState<StageFilter>('All');
  const [checkedIds, setCheckedIds] = useState<string[]>(['TSK-01']);

  const toggleTask = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const visibleTasks = PLACEHOLDER_TASKS.filter((task) =>
    stageFilter === 'All' ? true : task.stage === stageFilter
  );

  return (
    <PageShell
      sectionLabel="Workspace"
      title="Team Workspace"
      description="Placeholder workflow screen for sprint review items, task ownership, and delivery handoffs."
    >
      <div className="space-y-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="tablist"
            aria-label="Filter tasks by stage"
            className="inline-flex w-fit items-center gap-1 rounded-lg bg-slate-100 p-1"
          >
            {(['All', 'In Review', 'Planned'] as StageFilter[]).map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={stageFilter === tab}
                onClick={() => setStageFilter(tab)}
                className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap ${
                  stageFilter === tab
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <p className="font-mono text-xs text-slate-500 tabular-nums">
            {checkedIds.length} of {PLACEHOLDER_TASKS.length} marked verified
          </p>
        </div>

        <SectionCard className="divide-y divide-slate-200 p-0">
          {visibleTasks.map((task) => {
            const checked = checkedIds.includes(task.id);
            return (
              <div
                key={task.id}
                className="flex flex-col gap-3 px-6 py-4 transition-colors duration-150 hover:bg-slate-50 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex items-start gap-3">
                  <button
                    type="button"
                    onClick={() => toggleTask(task.id)}
                    aria-label={checked ? `Unmark ${task.title}` : `Mark ${task.title} verified`}
                    className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded text-slate-500 hover:text-blue-800 focus-visible:outline-2 focus-visible:outline-blue-800"
                  >
                    {checked ? (
                      <CheckSquare className="h-5 w-5 text-blue-800" />
                    ) : (
                      <Square className="h-5 w-5" />
                    )}
                  </button>
                  <div>
                    <p
                      className={`text-sm font-medium ${
                        checked ? 'text-slate-500 line-through' : 'text-slate-900'
                      }`}
                    >
                      {task.title}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {task.id} · {task.assignee} · {task.stage}
                    </p>
                  </div>
                </div>
                <span className="pl-9 font-mono text-xs text-slate-500 tabular-nums sm:pl-0">
                  Due {task.dueDate}
                </span>
              </div>
            );
          })}
        </SectionCard>
      </div>
    </PageShell>
  );
}
