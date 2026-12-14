import { useApp } from '../context/AppContext';
import { AVATAR_IMAGE } from '../data/initialData';
import { formatINR } from '../utils/voiceParser';
import BottomNav from '../components/BottomNav';

export default function HomeDashboard() {
  const { profile, jobs, todayStats, setScreen, openJobDetails, openJobReview } = useApp();
  const firstName = (profile.name || 'Ramesh').split(' ')[0];
  const recentJobs = jobs.slice(0, 4);

  return (
    <div className="w-full max-w-md mx-auto min-h-screen flex flex-col pb-24">
      <header className="bg-surface-card px-page-margin pt-gutter-lg pb-gutter-md flex items-center justify-between gap-gutter-12">
        <div className="flex flex-col gap-gutter-xs">
          <div className="flex items-center gap-gutter-sm">
            <span className="font-label text-label-md text-on-surface-variant">Good morning</span>
            <span
              role="status"
              className="inline-flex items-center gap-1.5 px-gutter-sm py-0.5 rounded-full bg-success-bg text-on-success-bg font-label text-label-md"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-success" aria-hidden="true" />
              <span>{profile.autoSync ? 'Synced' : 'Local'}</span>
            </span>
          </div>
          <h1 className="font-headline text-headline-lg text-deep-navy">Namaste, {firstName}</h1>
        </div>

        <button
          type="button"
          onClick={() => setScreen('profile')}
          aria-label={`Open ${firstName} profile`}
          className="w-12 h-12 rounded-full border-2 border-primary-container shadow-sm overflow-hidden shrink-0"
        >
          <img src={AVATAR_IMAGE} alt={profile.name} className="w-full h-full object-cover" />
        </button>
      </header>

      <section
        aria-label="Voice Job Recording"
        className="bg-deep-navy text-on-deep-navy px-page-margin py-gutter-xl flex flex-col items-center text-center gap-gutter-md"
      >
        <div className="flex flex-col gap-gutter-xs">
          <h2 className="font-headline text-title-lg text-on-deep-navy">What&apos;s the work today?</h2>
          <p className="font-body text-body-md text-primary-container">Just tell BolKaam what happened.</p>
        </div>

        <button
          type="button"
          onClick={() => setScreen('voice')}
          aria-label="Record a Job"
          className="relative w-32 h-32 rounded-full bg-primary/35 flex items-center justify-center group focus-visible:outline focus-visible:outline-2 focus-visible:outline-on-primary my-gutter-xs"
        >
          <span
            className="absolute inset-2.5 rounded-full border border-accent-blue/40 transition-transform duration-voice-pulse group-hover:scale-105"
            aria-hidden="true"
          />
          <span className="relative w-[88px] h-[88px] rounded-full bg-primary text-on-primary border-2 border-accent-blue flex items-center justify-center shadow-lg group-hover:bg-secondary-blue transition-colors duration-state-change">
            <span
              className="material-symbols-outlined text-[40px]"
              style={{ fontVariationSettings: "'FILL' 1" }}
              aria-hidden="true"
            >
              mic
            </span>
          </span>
        </button>

        <button
          type="button"
          onClick={() => setScreen('voice')}
          className="min-h-[48px] px-gutter-xl bg-surface-card text-deep-navy rounded-full font-label text-label-lg inline-flex items-center justify-center gap-gutter-sm shadow-sm hover:bg-primary-container transition-colors duration-state-change"
        >
          <span
            className="material-symbols-outlined text-[20px] text-primary"
            style={{ fontVariationSettings: "'FILL' 1" }}
            aria-hidden="true"
          >
            mic
          </span>
          <span>Record a Job</span>
        </button>
      </section>

      <section aria-label="Today's Overview" className="bg-surface-card border-b border-outline-subtle py-gutter-md px-page-margin">
        <div className="grid grid-cols-3 divide-x divide-outline-subtle text-center">
          <div className="px-gutter-xs flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-on-surface-variant">Jobs Done</span>
            <p className="font-metric text-metric-lg text-deep-navy tabular-nums">{todayStats.done}</p>
          </div>
          <div className="px-gutter-xs flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-on-surface-variant">Pending</span>
            <p className="font-metric text-metric-lg text-warning tabular-nums">{formatINR(todayStats.pending)}</p>
          </div>
          <div className="px-gutter-xs flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-on-surface-variant">Earnings</span>
            <p className="font-metric text-metric-lg text-deep-navy tabular-nums">{formatINR(todayStats.earnings)}</p>
          </div>
        </div>
      </section>

      <main className="px-page-margin pt-gutter-lg flex flex-col gap-gutter-sm">
        <div className="flex items-center justify-between">
          <h2 className="font-title text-title-lg text-deep-navy">Recent Jobs</h2>
          <button
            type="button"
            onClick={() => setScreen('jobs')}
            className="min-h-[48px] px-gutter-sm inline-flex items-center font-label text-label-lg text-primary hover:underline"
          >
            View All
          </button>
        </div>

        <div className="bg-surface-card border border-outline-subtle rounded-card divide-y divide-outline-subtle">
          {recentJobs.map((job) => {
            const due = Math.max(0, (Number(job.totalAmount) || 0) - (Number(job.advancePaid) || 0));
            return (
              <button
                key={job.id}
                type="button"
                onClick={() => (job.status === 'draft' ? openJobReview(job) : openJobDetails(job.id))}
                className="w-full text-left min-h-[72px] p-gutter-md flex items-center justify-between gap-gutter-12 hover:bg-pale-blue transition-colors duration-state-change"
              >
                <div className="flex items-center gap-gutter-12 min-w-0">
                  <span className="w-11 h-11 rounded-full bg-primary-container text-primary inline-flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
                      {job.icon || 'build'}
                    </span>
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-title text-title-md text-deep-navy truncate">{job.customerName || 'Walk-in Customer'}</h3>
                    <p className="font-body text-body-md text-on-surface-variant truncate">
                      {job.shortSummary} • {job.dateLabel}
                    </p>
                  </div>
                </div>
                <div className="text-right shrink-0 flex flex-col items-end gap-gutter-xs">
                  <span className="font-title text-title-md text-deep-navy tabular-nums">{formatINR(job.totalAmount)}</span>
                  {job.status === 'draft' ? (
                    <span className="inline-flex items-center px-gutter-sm py-0.5 rounded-full bg-primary-container text-on-primary-container font-label text-label-md">
                      Draft
                    </span>
                  ) : due > 0 ? (
                    <span className="inline-flex items-center px-gutter-sm py-0.5 rounded-full bg-warning-bg text-on-warning-bg font-label text-label-md">
                      Due {formatINR(due)}
                    </span>
                  ) : (
                    <span className="inline-flex items-center px-gutter-sm py-0.5 rounded-full bg-success-bg text-on-success-bg font-label text-label-md">
                      Paid {job.paymentMode}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </main>

      <BottomNav current="home" />
    </div>
  );
}
