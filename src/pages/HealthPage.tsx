import {useCallback, useEffect, useState} from 'react';
import {AlertTriangle, CheckCircle2, RefreshCw} from 'lucide-react';
import {PageShell, SectionCard} from '../components/PageShell';

interface HealthCheckItem {
  id: string;
  name: string;
  status: string;
  latencyMs: number;
  detail: string;
}

interface HealthPayload {
  status: string;
  service: string;
  environment: string;
  timestamp: string;
  uptimeSeconds: number;
  responseTimeMs: number;
  routes: string[];
  checks: HealthCheckItem[];
}

export function HealthPage() {
  const [data, setData] = useState<HealthPayload | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchHealth = useCallback(async (simulateError = false) => {
    setLoading(true);
    setError(null);

    try {
      const endpoint = simulateError
        ? '/api/health?simulate=error'
        : '/api/health';
      const response = await fetch(endpoint, {
        headers: {Accept: 'application/json'},
      });

      const body = await response.json().catch(() => null);

      if (!response.ok) {
        const message =
          body && typeof body.message === 'string'
            ? body.message
            : `Health endpoint returned HTTP ${response.status}.`;
        throw new Error(message);
      }

      setData(body as HealthPayload);
    } catch (err) {
      setData(null);
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to reach /api/health endpoint.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchHealth(false);
  }, [fetchHealth]);

  return (
    <PageShell
      sectionLabel="Health"
      title="API Health Check"
      description="Fetches live sample diagnostic data from /api/health, demonstrating skeleton loading states, structured payload rendering, and error recovery."
      action={
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={loading}
            onClick={() => fetchHealth(true)}
            className="inline-flex min-h-[40px] items-center rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors duration-150 hover:border-slate-300 hover:bg-slate-50 disabled:opacity-50 whitespace-nowrap"
          >
            Simulate Error
          </button>
          <button
            type="button"
            disabled={loading}
            onClick={() => fetchHealth(false)}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-blue-800 px-4 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-blue-900 disabled:opacity-50 whitespace-nowrap"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh Check</span>
          </button>
        </div>
      }
    >
      {/* Loading State */}
      {loading && (
        <div aria-busy="true" aria-label="Loading health diagnostics" className="space-y-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[0, 1, 2, 3].map((slot) => (
              <SectionCard key={slot} className="p-5">
                <div className="h-3 w-24 animate-pulse rounded bg-slate-200" />
                <div className="mt-3 h-7 w-28 animate-pulse rounded bg-slate-200" />
                <div className="mt-2 h-3 w-32 animate-pulse rounded bg-slate-100" />
              </SectionCard>
            ))}
          </div>
          <SectionCard>
            <div className="space-y-3">
              <div className="h-4 w-48 animate-pulse rounded bg-slate-200" />
              <div className="h-10 w-full animate-pulse rounded bg-slate-100" />
              <div className="h-10 w-full animate-pulse rounded bg-slate-100" />
              <div className="h-10 w-full animate-pulse rounded bg-slate-100" />
            </div>
          </SectionCard>
        </div>
      )}

      {/* Error State */}
      {!loading && error && (
        <SectionCard className="border-red-200 bg-red-50/60">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-3">
              <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-red-700" />
              <div>
                <h2 className="font-display text-base font-semibold text-red-900">
                  Error: Health Endpoint Unavailable
                </h2>
                <p className="mt-1 text-sm text-red-800">{error}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => fetchHealth(false)}
              className="inline-flex min-h-[40px] shrink-0 items-center gap-2 rounded-lg bg-red-700 px-4 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-red-800 whitespace-nowrap"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Retry Request</span>
            </button>
          </div>
        </SectionCard>
      )}

      {/* Success State */}
      {!loading && !error && data && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <SectionCard className="p-5">
              <p className="text-xs font-medium text-slate-500">Service Status</p>
              <div className="mt-2 flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-emerald-700" />
                <span className="font-display text-xl font-semibold capitalize text-emerald-800">
                  {data.status}
                </span>
              </div>
              <p className="mt-1 font-mono text-xs text-slate-500">{data.service}</p>
            </SectionCard>

            <SectionCard className="p-5">
              <p className="text-xs font-medium text-slate-500">Response Latency</p>
              <p className="mt-2 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
                {data.responseTimeMs} ms
              </p>
              <p className="mt-1 text-xs text-slate-500">GET /api/health</p>
            </SectionCard>

            <SectionCard className="p-5">
              <p className="text-xs font-medium text-slate-500">Server Uptime</p>
              <p className="mt-2 font-mono text-2xl font-semibold text-slate-900 tabular-nums">
                {data.uptimeSeconds}s
              </p>
              <p className="mt-1 text-xs capitalize text-slate-500">
                Env: {data.environment}
              </p>
            </SectionCard>

            <SectionCard className="p-5">
              <p className="text-xs font-medium text-slate-500">Verified Timestamp</p>
              <p className="mt-2 font-mono text-sm font-medium text-slate-900 tabular-nums">
                {new Date(data.timestamp).toLocaleTimeString()}
              </p>
              <p className="mt-1 font-mono text-xs text-slate-500 tabular-nums">
                {new Date(data.timestamp).toLocaleDateString()}
              </p>
            </SectionCard>
          </div>

          <SectionCard className="overflow-hidden p-0">
            <div className="border-b border-slate-200 px-6 py-4">
              <h2 className="font-display text-base font-semibold text-slate-900">
                Subsystem Diagnostic Checks
              </h2>
            </div>

            <div className="divide-y divide-slate-200">
              {data.checks.map((check) => (
                <div
                  key={check.id}
                  className="flex flex-col gap-2 px-6 py-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <p className="text-sm font-medium text-slate-900">{check.name}</p>
                    <p className="mt-0.5 text-xs text-slate-500">{check.detail}</p>
                  </div>
                  <div className="flex items-center gap-4 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-medium capitalize text-emerald-700">
                      <CheckCircle2 className="h-4 w-4" />
                      {check.status}
                    </span>
                    <span className="font-mono text-slate-500 tabular-nums">
                      {check.latencyMs} ms
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
      )}
    </PageShell>
  );
}
