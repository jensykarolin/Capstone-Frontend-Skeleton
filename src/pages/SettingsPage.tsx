import React, {useState} from 'react';
import {CheckCircle2} from 'lucide-react';
import {PageShell, SectionCard} from '../components/PageShell';

export function SettingsPage() {
  const [workspaceName, setWorkspaceName] = useState('Meridian Capstone');
  const [defaultRoute, setDefaultRoute] = useState('/');
  const [emailDigest, setEmailDigest] = useState(true);
  const [compactTables, setCompactTables] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setSavedNotice(true);
  };

  return (
    <PageShell
      sectionLabel="Settings"
      title="System Settings"
      description="Placeholder preferences screen for workspace metadata, default views, and notification options."
    >
      <div className="max-w-2xl">
        <SectionCard>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label
                htmlFor="workspace-name"
                className="block text-sm font-medium text-slate-900"
              >
                Workspace Title
              </label>
              <input
                id="workspace-name"
                type="text"
                required
                value={workspaceName}
                onChange={(e) => {
                  setWorkspaceName(e.target.value);
                  setSavedNotice(false);
                }}
                className="mt-2 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-800 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="default-route"
                className="block text-sm font-medium text-slate-900"
              >
                Default Landing Screen
              </label>
              <select
                id="default-route"
                value={defaultRoute}
                onChange={(e) => {
                  setDefaultRoute(e.target.value);
                  setSavedNotice(false);
                }}
                className="mt-2 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-800 focus:outline-none"
              >
                <option value="/">Home Overview (/)</option>
                <option value="/projects">Projects Directory (/projects)</option>
                <option value="/analytics">Analytics & Reports (/analytics)</option>
                <option value="/workspace">Team Workspace (/workspace)</option>
              </select>
            </div>

            <div className="space-y-3 border-t border-slate-100 pt-5">
              <label className="flex cursor-pointer items-center justify-between gap-4">
                <div>
                  <span className="block text-sm font-medium text-slate-900">
                    Weekly Summary Digest
                  </span>
                  <span className="block text-xs text-slate-500">
                    Placeholder toggle for scheduled project milestone notifications.
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={emailDigest}
                  onChange={(e) => {
                    setEmailDigest(e.target.checked);
                    setSavedNotice(false);
                  }}
                  className="h-4 w-4 accent-blue-800"
                />
              </label>

              <label className="flex cursor-pointer items-center justify-between gap-4">
                <div>
                  <span className="block text-sm font-medium text-slate-900">
                    Compact Table Spacing
                  </span>
                  <span className="block text-xs text-slate-500">
                    Placeholder toggle for high-density data rows across screens.
                  </span>
                </div>
                <input
                  type="checkbox"
                  checked={compactTables}
                  onChange={(e) => {
                    setCompactTables(e.target.checked);
                    setSavedNotice(false);
                  }}
                  className="h-4 w-4 accent-blue-800"
                />
              </label>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
              <button
                type="submit"
                className="inline-flex min-h-[40px] items-center rounded-lg bg-blue-800 px-4 py-2 text-sm font-medium text-white transition-colors duration-150 hover:bg-blue-900 whitespace-nowrap"
              >
                Save Preferences
              </button>

              {savedNotice && (
                <p
                  role="status"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-700"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Preferences updated for this preview session.</span>
                </p>
              )}
            </div>
          </form>
        </SectionCard>
      </div>
    </PageShell>
  );
}
