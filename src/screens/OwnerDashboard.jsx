import { useApp } from '../context/AppContext';
import { formatINR } from '../utils/voiceParser';

export default function OwnerDashboard() {
  const { profile, jobs, team, setScreen, openJobDetails } = useApp();

  const collections = jobs.reduce((sum, j) => sum + (Number(j.advancePaid) || 0), 0);
  const outstanding = jobs.reduce(
    (sum, j) => sum + Math.max(0, (Number(j.totalAmount) || 0) - (Number(j.advancePaid) || 0)),
    0
  );
  const completedCount = jobs.filter((j) => j.status === 'completed').length;
  const pendingCount = jobs.filter((j) => j.status !== 'completed').length;

  return (
    <div className="w-full max-w-md mx-auto min-h-screen flex flex-col pb-gutter-xl">
      <header className="px-page-margin pt-gutter-lg pb-gutter-md flex items-center justify-between gap-gutter-sm">
        <div>
          <span className="font-label text-label-md text-primary block">Owner Dashboard</span>
          <h1 className="font-headline text-title-lg text-deep-navy">{profile.businessName}</h1>
        </div>
        <button
          type="button"
          onClick={() => setScreen('home')}
          className="min-h-[48px] px-gutter-12 bg-primary-container text-on-primary-container rounded-full font-label text-label-md inline-flex items-center gap-gutter-xs"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">swap_horiz</span>
          <span>Technician</span>
        </button>
      </header>

      <main className="px-page-margin flex flex-col gap-gutter-xl">
        <section
          aria-label="Business Collections"
          className="bg-deep-navy text-on-deep-navy rounded-card-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-md"
        >
          <div className="grid grid-cols-2 gap-gutter-md">
            <div>
              <span className="font-label text-label-md text-primary-container block">Total Collections</span>
              <p className="font-metric text-headline-lg text-on-deep-navy tabular-nums">{formatINR(collections)}</p>
              <span className="font-label text-label-md text-primary-container">Collected so far</span>
            </div>
            <div className="text-right">
              <span className="font-label text-label-md text-primary-container block">Outstanding</span>
              <p className="font-metric text-headline-lg text-on-deep-navy tabular-nums">{formatINR(outstanding)}</p>
              <span className="font-label text-label-md text-primary-container">{pendingCount} pending bills</span>
            </div>
          </div>

          <div className="border-t border-primary/50 pt-gutter-12 grid grid-cols-3 text-center">
            <div>
              <p className="font-metric text-metric-md text-on-deep-navy tabular-nums">{jobs.length}</p>
              <span className="font-label text-label-md text-primary-container">Total Jobs</span>
            </div>
            <div>
              <p className="font-metric text-metric-md text-on-deep-navy tabular-nums">{completedCount}</p>
              <span className="font-label text-label-md text-primary-container">Completed</span>
            </div>
            <div>
              <p className="font-metric text-metric-md text-on-deep-navy tabular-nums">{pendingCount}</p>
              <span className="font-label text-label-md text-primary-container">Pending</span>
            </div>
          </div>
        </section>

        <section aria-label="Technician Activity" className="flex flex-col gap-gutter-sm">
          <h2 className="font-title text-title-lg text-deep-navy">Team Activity</h2>
          <div className="bg-surface-card border border-outline-subtle rounded-card-lg shadow-sm divide-y divide-outline-subtle">
            {team.map((member) => (
              <div key={member.id} className="p-gutter-md flex items-center justify-between gap-gutter-12">
                <div className="flex items-center gap-gutter-12">
                  <span
                    className={`w-10 h-10 rounded-full font-label text-label-lg inline-flex items-center justify-center shrink-0 ${
                      member.primary ? 'bg-primary text-on-primary' : 'bg-primary-container text-primary'
                    }`}
                  >
                    {member.initials}
                  </span>
                  <div>
                    <h3 className="font-title text-title-md text-deep-navy">{member.name}</h3>
                    <p className="font-label text-label-md text-on-surface-variant">
                      {member.specialty} • {member.assigned} assigned
                    </p>
                  </div>
                </div>
                <div className="text-right tabular-nums">
                  <span className="px-gutter-sm py-0.5 rounded-full bg-success-bg text-on-success-bg font-label text-label-sm">
                    {member.done} Done
                  </span>
                  <span className="block font-label text-label-md text-on-surface-variant mt-gutter-xs">
                    {member.pending} pending
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section aria-label="Recent Team Activity" className="flex flex-col gap-gutter-sm">
          <h2 className="font-title text-title-lg text-deep-navy">Recent Activity</h2>
          <div className="bg-surface-card border border-outline-subtle rounded-card-lg shadow-sm divide-y divide-outline-subtle">
            {jobs.slice(0, 3).map((job) => (
              <button
                key={job.id}
                type="button"
                onClick={() => openJobDetails(job.id)}
                className="w-full text-left p-gutter-md flex items-center justify-between gap-gutter-sm hover:bg-pale-blue"
              >
                <div>
                  <p className="font-title text-title-md text-deep-navy">
                    {job.customerName} • {job.appliance}
                  </p>
                  <p className="font-label text-label-md text-on-surface-variant">
                    By {job.technician || profile.name} • {job.timeLabel}
                  </p>
                </div>
                <span className="font-title text-title-md text-deep-navy tabular-nums">{formatINR(job.totalAmount)}</span>
              </button>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
