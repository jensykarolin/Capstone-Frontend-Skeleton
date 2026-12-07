import {useState} from 'react';
import {BarChart3} from 'lucide-react';
import {PageShell, SectionCard} from '../components/PageShell';

type Timeframe = '7d' | '30d' | '90d';

const METRICS_BY_RANGE: Record<
  Timeframe,
  {label: string; value: string; note: string}[]
> = {
  '7d': [
    {label: 'Active Modules', value: '6', note: 'Across frontend shell'},
    {label: 'Sample Requests', value: '142', note: 'Last 7 days'},
    {label: 'Median Response', value: '18 ms', note: 'Local API baseline'},
    {label: 'Route Coverage', value: '100%', note: '6 of 6 paths active'},
  ],
  '30d': [
    {label: 'Active Modules', value: '6', note: 'Across frontend shell'},
    {label: 'Sample Requests', value: '618', note: 'Last 30 days'},
    {label: 'Median Response', value: '21 ms', note: 'Local API baseline'},
    {label: 'Route Coverage', value: '100%', note: '6 of 6 paths active'},
  ],
  '90d': [
    {label: 'Active Modules', value: '6', note: 'Across frontend shell'},
    {label: 'Sample Requests', value: '1,840', note: 'Last quarter'},
    {label: 'Median Response', value: '19 ms', note: 'Local API baseline'},
    {label: 'Route Coverage', value: '100%', note: '6 of 6 paths active'},
  ],
};

const BAR_HEIGHTS: Record<Timeframe, number[]> = {
  '7d': [42, 58, 51, 74, 68, 86, 79],
  '30d': [38, 49, 62, 55, 71, 80, 74],
  '90d': [30, 44, 52, 67, 63, 78, 88],
};

const REPORT_SLOTS = [
  {
    code: 'RPT-01',
    title: 'Engagement Cohort Breakdown',
    cadence: 'Weekly export',
    description: 'Reserved container for user cohort retention tables and CSV download actions.',
  },
  {
    code: 'RPT-02',
    title: 'Milestone Velocity Summary',
    cadence: 'Sprint review',
    description: 'Reserved container for comparing planned versus completed capstone deliverables.',
  },
  {
    code: 'RPT-03',
    title: 'Endpoint Reliability Log',
    cadence: 'Daily digest',
    description: 'Reserved container for latency percentiles and HTTP status distribution.',
  },
];

export function AnalyticsPage() {
  const [range, setRange] = useState<Timeframe>('7d');
  const metrics = METRICS_BY_RANGE[range];
  const bars = BAR_HEIGHTS[range];

  return (
    <PageShell
      sectionLabel="Analytics"
      title="Analytics & Reports"
      description="Placeholder reporting layout with tabular metric slots and timeframe controls prepared for future data integration."
      action={
        <div
          role="tablist"
          aria-label="Select reporting timeframe"
          className="inline-flex items-center gap-1 rounded-lg bg-slate-100 p-1"
        >
          {(
            [
              {id: '7d', label: '7 Days'},
              {id: '30d', label: '30 Days'},
              {id: '90d', label: 'Quarter'},
            ] as {id: Timeframe; label: string}[]
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={range === item.id}
              onClick={() => setRange(item.id)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap ${
                range === item.id
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      }
    >
      <div className="space-y-8">
        {/* Metric Strip */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {metrics.map((metric) => (
            <SectionCard key={metric.label} className="p-5">
              <p className="text-xs font-medium text-slate-500">{metric.label}</p>
              <p className="mt-2 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
                {metric.value}
              </p>
              <p className="mt-1 text-xs text-slate-500">{metric.note}</p>
            </SectionCard>
          ))}
        </div>

        {/* Chart Slot Container */}
        <SectionCard>
          <div className="flex flex-col gap-2 border-b border-slate-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2.5">
              <BarChart3 className="h-5 w-5 text-blue-800" />
              <h2 className="font-display text-base font-semibold text-slate-900">
                Primary Chart Viewport (Skeleton Slot)
              </h2>
            </div>
            <span className="font-mono text-xs text-slate-500">
              Range: {range.toUpperCase()}
            </span>
          </div>

          <div className="mt-6 flex h-52 items-end gap-3 border-b border-slate-200 px-2 pb-2 sm:gap-6">
            {bars.map((height, idx) => (
              <div key={idx} className="flex flex-1 flex-col items-center gap-2">
                <div
                  className="w-full max-w-[48px] rounded-t-md bg-slate-200 transition-colors duration-150 hover:bg-blue-800"
                  style={{height: `${height}%`}}
                  aria-label={`Period ${idx + 1}: ${height}% placeholder index`}
                />
                <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                  P{idx + 1}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-slate-500">
            Placeholder bar layout demonstrating container spacing and responsive column scaling between 375px and 1280px viewports.
          </p>
        </SectionCard>

        {/* Report Module Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {REPORT_SLOTS.map((slot) => (
            <SectionCard key={slot.code}>
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span className="font-mono">{slot.code}</span>
                <span>{slot.cadence}</span>
              </div>
              <h3 className="mt-3 font-display text-base font-semibold text-slate-900">
                {slot.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {slot.description}
              </p>
            </SectionCard>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
