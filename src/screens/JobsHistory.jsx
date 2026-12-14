import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { formatINR } from '../utils/voiceParser';
import BottomNav from '../components/BottomNav';

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'completed', label: 'Completed' },
  { id: 'pending', label: 'Pending' },
  { id: 'draft', label: 'Draft' },
];

export default function JobsHistory() {
  const { jobs, setScreen, openJobDetails, openJobReview } = useApp();
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');

  const filtered = jobs.filter((job) => {
    const matchesTab = filter === 'all' || job.status === filter;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      (job.customerName || '').toLowerCase().includes(q) ||
      (job.shortSummary || '').toLowerCase().includes(q) ||
      (job.category || '').toLowerCase().includes(q) ||
      (job.appliance || '').toLowerCase().includes(q);
    return matchesTab && matchesQuery;
  });

  return (
    <div className="w-full max-w-md mx-auto min-h-screen flex flex-col pb-24">
      <header className="px-page-margin pt-gutter-lg pb-gutter-md flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between">
          <h1 className="font-headline text-headline-lg text-deep-navy">Your Jobs</h1>
          <button
            type="button"
            onClick={() => setScreen('voice')}
            className="min-h-[48px] px-gutter-md bg-primary text-on-primary rounded-full font-label text-label-lg inline-flex items-center gap-gutter-xs shadow-sm"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">mic</span>
            <span>Record</span>
          </button>
        </div>

        <label className="w-full">
          <span className="sr-only">Search jobs</span>
          <div className="relative flex items-center">
            <span
              className="material-symbols-outlined text-[20px] text-on-surface-variant absolute left-4 pointer-events-none"
              aria-hidden="true"
            >
              search
            </span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search customer, AC, plumbing..."
              className="w-full min-h-[48px] pl-11 pr-gutter-md py-gutter-12 bg-surface-card border border-outline rounded-full font-body text-body-md text-on-surface placeholder:text-muted-text focus:border-primary focus:ring-2 focus:ring-primary-container focus:outline-none"
            />
          </div>
        </label>

        <div className="flex items-center gap-gutter-sm overflow-x-auto" role="tablist" aria-label="Filter jobs by status">
          {FILTERS.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(f.id)}
                className={`min-h-[48px] px-gutter-md rounded-full font-label text-label-md inline-flex items-center justify-center shrink-0 transition-colors duration-state-change ${
                  active
                    ? 'bg-deep-navy text-on-deep-navy'
                    : 'bg-surface-card border border-outline-subtle text-on-surface-variant'
                }`}
              >
                <span>{f.label}</span>
              </button>
            );
          })}
        </div>
      </header>

      <main className="px-page-margin">
        <div className="bg-surface-card border border-outline-subtle rounded-card-lg shadow-sm divide-y divide-outline-subtle">
          {filtered.length === 0 ? (
            <div className="p-gutter-xl text-center font-body text-body-md text-on-surface-variant">
              No matching jobs found.
            </div>
          ) : (
            filtered.map((job) => {
              const due = Math.max(0, (Number(job.totalAmount) || 0) - (Number(job.advancePaid) || 0));
              return (
                <button
                  key={job.id}
                  type="button"
                  onClick={() => (job.status === 'draft' ? openJobReview(job) : openJobDetails(job.id))}
                  className="w-full text-left min-h-[76px] p-gutter-md flex items-center justify-between gap-gutter-12 hover:bg-pale-blue transition-colors duration-state-change"
                >
                  <div className="flex items-center gap-gutter-12 min-w-0">
                    <span className="w-11 h-11 rounded-full bg-primary-container text-primary inline-flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                        {job.icon || 'build'}
                      </span>
                    </span>
                    <div className="min-w-0">
                      <h2 className="font-title text-title-md text-deep-navy truncate">{job.customerName}</h2>
                      <p className="font-body text-body-md text-on-surface-variant truncate">
                        {job.shortSummary} • {job.dateLabel}
                      </p>
                    </div>
                  </div>
                  <div className="text-right shrink-0 flex flex-col items-end gap-gutter-xs">
                    <span className="font-title text-title-md text-deep-navy tabular-nums">{formatINR(job.totalAmount)}</span>
                    {job.status === 'draft' ? (
                      <span className="px-gutter-sm py-0.5 rounded-full bg-primary-container text-on-primary-container font-label text-label-md">
                        Draft
                      </span>
                    ) : due > 0 ? (
                      <span className="px-gutter-sm py-0.5 rounded-full bg-warning-bg text-on-warning-bg font-label text-label-md">
                        Due {formatINR(due)}
                      </span>
                    ) : (
                      <span className="px-gutter-sm py-0.5 rounded-full bg-success-bg text-on-success-bg font-label text-label-md">
                        Paid
                      </span>
                    )}
                  </div>
                </button>
              );
            })
          )}
        </div>
      </main>

      <BottomNav current="jobs" />
    </div>
  );
}
