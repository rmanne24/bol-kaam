import { useRef } from 'react';
import { useApp } from '../context/AppContext';
import { formatINR } from '../utils/voiceParser';

export default function JobDetails() {
  const { activeJob, saveJob, markJobPaid, openJobReview, openInvoice, setScreen, showToast } = useApp();
  const fileRef = useRef(null);

  if (!activeJob) return null;

  const due = Math.max(0, (Number(activeJob.totalAmount) || 0) - (Number(activeJob.advancePaid) || 0));

  function handleAddPhoto(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const time = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
      const label = activeJob.photos?.length ? 'After' : 'Before';
      saveJob({
        ...activeJob,
        photos: [...(activeJob.photos || []), { url: reader.result, label, time }],
      });
      showToast(`${label} photo added`);
    };
    reader.readAsDataURL(file);
  }

  async function handleShareUpdate() {
    const text = `BolKaam Service Update (${activeJob.id})\nCustomer: ${activeJob.customerName}\nWork: ${activeJob.workPerformed}\nTotal: ${formatINR(activeJob.totalAmount)} | Balance Due: ${formatINR(due)}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: `Job ${activeJob.id}`, text });
        return;
      } catch {
        // user cancelled or unsupported
      }
    }
    const waUrl = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  }

  return (
    <div className="w-full max-w-md mx-auto min-h-screen flex flex-col pb-28">
      <div className="bg-deep-navy text-on-deep-navy px-page-margin pt-gutter-lg pb-gutter-xl rounded-b-card-lg flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => setScreen('home')}
            aria-label="Back"
            className="w-12 h-12 bg-primary text-on-primary rounded-full inline-flex items-center justify-center hover:bg-secondary-blue transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">arrow_back</span>
          </button>

          <span className="font-label text-label-md text-primary-container tabular-nums">Job #{activeJob.id}</span>

          <button
            type="button"
            onClick={() => openJobReview(activeJob)}
            aria-label="Edit Job"
            className="w-12 h-12 bg-primary text-on-primary rounded-full inline-flex items-center justify-center hover:bg-secondary-blue transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">edit</span>
          </button>
        </div>

        <div className="flex items-end justify-between gap-gutter-sm">
          <div>
            <span
              className={`inline-flex items-center gap-gutter-xs px-gutter-sm py-0.5 rounded-full font-label text-label-sm mb-gutter-xs ${
                due === 0 ? 'bg-success-bg text-on-success-bg' : 'bg-warning-bg text-on-warning-bg'
              }`}
            >
              <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
                {due === 0 ? 'check_circle' : 'schedule'}
              </span>
              <span>{due === 0 ? 'Completed' : 'Payment Pending'}</span>
            </span>
            <h1 className="font-headline text-headline-lg text-on-deep-navy">{activeJob.customerName}</h1>
            <p className="font-label text-label-md text-primary-container tabular-nums">
              {activeJob.appliance} • {activeJob.fullDate}, {activeJob.timeLabel}
            </p>
          </div>
          <div className="text-right shrink-0">
            <span className="font-label text-label-md text-primary-container block">Total</span>
            <p className="font-metric text-metric-lg text-on-deep-navy tabular-nums">{formatINR(activeJob.totalAmount)}</p>
          </div>
        </div>
      </div>

      <main className="px-page-margin pt-gutter-lg flex flex-col gap-gutter-lg">
        <section aria-label="Before and after photographs" className="flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between">
            <h2 className="font-title text-title-md text-deep-navy">Before &amp; After Photos</h2>
            <input ref={fileRef} type="file" accept="image/*" onChange={handleAddPhoto} className="hidden" />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="min-h-[48px] px-gutter-sm inline-flex items-center gap-gutter-xs font-label text-label-md text-primary"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">photo_camera</span>
              <span>Add Photo</span>
            </button>
          </div>

          {activeJob.photos?.length > 0 ? (
            <div className="grid grid-cols-2 gap-gutter-12">
              {activeJob.photos.map((photo, idx) => (
                <figure key={idx} className="bg-surface-card border border-outline-subtle rounded-card overflow-hidden shadow-sm">
                  <img src={photo.url} alt={`${photo.label} work photo`} className="w-full h-32 object-cover" />
                  <figcaption className="px-gutter-12 py-gutter-sm flex items-center justify-between">
                    <span className={`font-label text-label-sm ${photo.label === 'After' ? 'text-success' : 'text-deep-navy'}`}>
                      {photo.label}
                    </span>
                    <span className="font-label text-label-md text-on-surface-variant">{photo.time}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <div className="bg-surface-card border border-dashed border-outline rounded-card p-gutter-md text-center font-body text-body-md text-on-surface-variant">
              No photos added yet. Tap &ldquo;Add Photo&rdquo; to attach site photos.
            </div>
          )}
        </section>

        <div className="bg-surface-card border border-outline-subtle rounded-card-lg shadow-sm divide-y divide-outline-subtle">
          <section className="p-gutter-md flex flex-col gap-gutter-xs">
            <h2 className="font-title text-title-md text-primary mb-gutter-xs">Customer Details</h2>
            <div className="flex items-center gap-gutter-sm text-on-surface">
              <span className="material-symbols-outlined text-[18px] text-primary" aria-hidden="true">call</span>
              <span className="font-body text-body-md tabular-nums">{activeJob.customerPhone || 'Not provided'}</span>
            </div>
            <div className="flex items-start gap-gutter-sm text-on-surface-variant">
              <span className="material-symbols-outlined text-[18px] text-primary mt-0.5" aria-hidden="true">location_on</span>
              <span className="font-body text-body-md">{activeJob.customerAddress || 'Address not provided'}</span>
            </div>
          </section>

          <section className="p-gutter-md flex flex-col gap-gutter-xs">
            <h2 className="font-title text-title-md text-primary mb-gutter-xs">Work Performed</h2>
            <p className="font-body text-body-md text-deep-navy">
              {activeJob.appliance} • {activeJob.diagnosis}
            </p>
            <p className="font-body text-body-md text-on-surface-variant">{activeJob.workPerformed}</p>
          </section>

          <section className="p-gutter-md flex flex-col gap-gutter-sm">
            <h2 className="font-title text-title-md text-primary">Parts Used</h2>
            {activeJob.parts?.length > 0 ? (
              activeJob.parts.map((part, i) => (
                <div key={i} className="flex items-center justify-between gap-gutter-sm">
                  <p className="font-body text-body-md text-deep-navy">
                    {part.name} • {part.qty}
                  </p>
                  <span className="font-title text-title-md text-deep-navy tabular-nums">{formatINR(part.cost)}</span>
                </div>
              ))
            ) : (
              <p className="font-body text-body-md text-on-surface-variant">Labour / inspection only</p>
            )}
          </section>

          <section className="p-gutter-md flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between">
              <h2 className="font-title text-title-md text-primary">Payment Summary</h2>
              <span
                className={`px-gutter-sm py-0.5 rounded-full font-label text-label-sm ${
                  due === 0 ? 'bg-success-bg text-on-success-bg' : 'bg-warning-bg text-on-warning-bg'
                }`}
              >
                {due === 0 ? 'Fully Paid' : 'Partial Paid'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-body text-body-md text-on-surface-variant">Advance Paid ({activeJob.paymentMode})</span>
              <span className="font-title text-title-md text-success tabular-nums">{formatINR(activeJob.advancePaid)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-label text-label-lg text-deep-navy">Balance Due</span>
              <span className="font-metric text-metric-md text-deep-navy tabular-nums">{formatINR(due)}</span>
            </div>
            {due > 0 && (
              <button
                type="button"
                onClick={() => markJobPaid(activeJob.id)}
                className="mt-1 min-h-[44px] rounded-button bg-success-bg text-on-success-bg font-label text-label-md hover:opacity-90"
              >
                Mark Balance Paid ({formatINR(due)})
              </button>
            )}
          </section>

          <section className="p-gutter-md flex items-center justify-between gap-gutter-sm">
            <div>
              <h2 className="font-title text-title-md text-primary">Warranty</h2>
              <p className="font-body text-body-md text-on-surface-variant tabular-nums">
                {activeJob.warrantyStart} {activeJob.warrantyEnd ? `– ${activeJob.warrantyEnd}` : ''}
              </p>
            </div>
            <span className="px-gutter-12 py-gutter-xs rounded-full bg-primary-container text-on-primary-container font-label text-label-sm">
              {activeJob.warrantyDuration || 'Standard'}
            </span>
          </section>
        </div>
      </main>

      <footer className="fixed bottom-0 left-0 right-0 bg-surface-card border-t border-outline-subtle z-20 px-page-margin py-gutter-12">
        <div className="max-w-md mx-auto grid grid-cols-2 gap-gutter-sm">
          <button
            type="button"
            onClick={() => openInvoice(activeJob.id)}
            className="min-h-[52px] px-gutter-md bg-primary text-on-primary rounded-button font-label text-label-lg inline-flex items-center justify-center gap-gutter-xs shadow-sm hover:bg-secondary-blue transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">receipt_long</span>
            <span>Generate Invoice</span>
          </button>
          <button
            type="button"
            onClick={handleShareUpdate}
            className="min-h-[52px] px-gutter-md bg-surface-card text-primary border border-primary rounded-button font-label text-label-lg inline-flex items-center justify-center gap-gutter-xs hover:bg-primary-container transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">share</span>
            <span>Share Update</span>
          </button>
        </div>
      </footer>
    </div>
  );
}
