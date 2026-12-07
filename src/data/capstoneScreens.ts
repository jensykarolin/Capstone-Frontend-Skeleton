export interface ScreenSpec {
  id: string;
  number: string;
  title: string;
  route: string;
  scope: string;
  status: string;
  summary: string;
  deliverables: string[];
}

export const CAPSTONE_SCREENS: ScreenSpec[] = [
  {
    id: 'home',
    number: '01',
    title: 'Home Overview',
    route: '/',
    scope: 'Core Entry',
    status: 'Active Shell',
    summary:
      'Primary entry point introducing the capstone architecture, core system navigation, and direct links to every application screen.',
    deliverables: ['Responsive hero layout', 'Screen directory cards', 'Navigation contract'],
  },
  {
    id: 'projects',
    number: '02',
    title: 'Projects Directory',
    route: '/projects',
    scope: 'Module Screen',
    status: 'Placeholder Ready',
    summary:
      'Structured index for capstone initiatives, milestone tracking, and owner assignments with interactive status filtering.',
    deliverables: ['Filterable project list', 'Milestone progress table', 'Detail drawer hooks'],
  },
  {
    id: 'analytics',
    number: '03',
    title: 'Analytics & Reports',
    route: '/analytics',
    scope: 'Reporting Screen',
    status: 'Placeholder Ready',
    summary:
      'Dedicated reporting layout prepared for time-series visualizations, cohort comparisons, and tabular export summaries.',
    deliverables: ['Timeframe selector bar', 'Tabular KPI strip', 'Report slot containers'],
  },
  {
    id: 'workspace',
    number: '04',
    title: 'Team Workspace',
    route: '/workspace',
    scope: 'Workflow Screen',
    status: 'Placeholder Ready',
    summary:
      'Collaborative task board and review queue layout designed for sprint deliverables, file handoffs, and review states.',
    deliverables: ['Review state filters', 'Task queue structure', 'Activity timeline slots'],
  },
  {
    id: 'settings',
    number: '05',
    title: 'System Settings',
    route: '/settings',
    scope: 'Configuration Screen',
    status: 'Placeholder Ready',
    summary:
      'Workspace configuration layout covering display preferences, notification rules, and profile defaults.',
    deliverables: ['Preference toggles', 'Validated form inputs', 'Save confirmation state'],
  },
  {
    id: 'health',
    number: '06',
    title: 'API Health Monitor',
    route: '/health',
    scope: 'Live Diagnostic',
    status: 'Live Endpoint',
    summary:
      'Fetches real sample diagnostics from the backend health endpoint, handling loading skeletons, success payloads, and retryable errors.',
    deliverables: ['Live fetch lifecycle', 'Skeleton loading states', 'Error & retry recovery'],
  },
];

export const PLACEHOLDER_PROJECTS = [
  {
    code: 'CAP-101',
    name: 'Frontend Architecture & Shell',
    owner: 'Elena Rostova',
    phase: 'Active',
    updated: '2026-12-06',
    completion: '100%',
  },
  {
    code: 'CAP-102',
    name: 'Core Data Schema & Validation',
    owner: 'Marcus Vance',
    phase: 'Active',
    updated: '2026-12-05',
    completion: '65%',
  },
  {
    code: 'CAP-103',
    name: 'Reporting & Export Pipeline',
    owner: 'Priya Nair',
    phase: 'Draft',
    updated: '2026-12-03',
    completion: '20%',
  },
  {
    code: 'CAP-104',
    name: 'Accessibility & Mobile Audit',
    owner: 'David Kim',
    phase: 'Active',
    updated: '2026-12-07',
    completion: '85%',
  },
];

export const PLACEHOLDER_TASKS = [
  {
    id: 'TSK-01',
    title: 'Verify 375px mobile navigation drawer behavior',
    assignee: 'Elena Rostova',
    stage: 'In Review',
    dueDate: 'Dec 08, 2026',
  },
  {
    id: 'TSK-02',
    title: 'Connect /api/health endpoint to diagnostic table',
    assignee: 'Marcus Vance',
    stage: 'In Review',
    dueDate: 'Dec 08, 2026',
  },
  {
    id: 'TSK-03',
    title: 'Define analytics dataset schema for Phase 2',
    assignee: 'Priya Nair',
    stage: 'Planned',
    dueDate: 'Dec 12, 2026',
  },
  {
    id: 'TSK-04',
    title: 'Prepare user testing script for workspace flows',
    assignee: 'David Kim',
    stage: 'Planned',
    dueDate: 'Dec 15, 2026',
  },
];
