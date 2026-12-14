import { useApp } from '../context/AppContext';
import { formatINR } from '../utils/voiceParser';

export default function InvoicePreview() {
  const { activeJob, jobs, profile, setSelectedJobId, setScreen, showToast } = useApp();
  if (!activeJob) return null;

  const due = Math.max(0, (Number(activeJob.totalAmount) || 0) - (Number(activeJob.advancePaid) || 0));
  const partsSum = (activeJob.parts || []).reduce((sum, p) => sum + (Number(p.cost) || 0), 0);
  const serviceAmount = Math.max(0, (Number(activeJob.totalAmount) || 0) - partsSum);

  function buildInvoiceText() {
    return `Invoice #${activeJob.invoiceId} from ${profile.businessName}\nCustomer: ${activeJob.customerName}\nService: ${activeJob.appliance} (${activeJob.category})\nTotal: ${formatINR(activeJob.totalAmount)}\nPaid: ${formatINR(activeJob.advancePaid)}\nBalance Due: ${formatINR(due)}\nUPI: ${profile.upiId}`;
  }

  function handleWhatsApp() {
    const phoneDigits = (activeJob.customerPhone || '').replace(/\D/g, '');
    const target = phoneDigits.length >= 10 ? `https://wa.me/${phoneDigits}` : 'https://wa.me/';
    window.open(`${target}?text=${encodeURIComponent(buildInvoiceText())}`, '_blank', 'noopener,noreferrer');
  }

  async function handleShare() {
    const text = buildInvoiceText();
    if (navigator.share) {
      try {
        await navigator.share({ title: `Invoice #${activeJob.invoiceId}`, text });
        return;
      } catch {
        // ignore cancel
      }
    }
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(text);
      showToast('Invoice summary copied to clipboard');
    }
  }

  return (
    <div className="w-full max-w-md mx-auto min-h-screen bg-pale-blue flex flex-col pb-36">
      <header className="no-print px-page-margin pt-gutter-lg pb-gutter-md flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setScreen('details')}
          aria-label="Back to Job Details"
          className="w-12 h-12 bg-surface-card text-deep-navy border border-outline-subtle rounded-full inline-flex items-center justify-center hover:bg-primary-container transition-colors duration-state-change"
        >
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">arrow_back</span>
        </button>
        <select
          aria-label="Select invoice job"
          value={activeJob.id}
          onChange={(e) => setSelectedJobId(e.target.value)}
          className="rounded-full bg-surface-card border border-outline-subtle font-title text-title-md text-deep-navy py-2 px-4 max-w-[200px] truncate"
        >
          {jobs.map((j) => (
            <option key={j.id} value={j.id}>
              #{j.invoiceId} • {j.customerName}
            </option>
          ))}
        </select>
        <span className="inline-flex items-center gap-gutter-xs px-gutter-12 py-gutter-xs rounded-full bg-surface-card border border-outline-subtle text-primary font-label text-label-sm">
          <span>Ready</span>
        </span>
      </header>

      <main className="px-page-margin">
        <article className="bg-surface-card border border-outline rounded-card-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
          <header className="flex items-start justify-between gap-gutter-sm pb-gutter-md border-b-2 border-primary">
            <div className="flex items-center gap-gutter-12">
              <div className="w-11 h-11 rounded-input bg-primary text-on-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[24px]" aria-hidden="true">bolt</span>
              </div>
              <div>
                <h2 className="font-title text-title-md text-deep-navy">{profile.businessName}</h2>
                <p className="font-label text-label-md text-on-surface-variant tabular-nums">
                  {profile.phone} • {profile.city}
                </p>
              </div>
            </div>
            <div className="text-right shrink-0">
              <span className="font-label text-label-sm text-primary uppercase block">INVOICE</span>
              <span className="font-label text-label-md text-deep-navy tabular-nums block">#{activeJob.invoiceId}</span>
            </div>
          </header>

          <div className="grid grid-cols-2 gap-gutter-12 pb-gutter-md border-b border-outline-subtle">
            <div>
              <span className="font-label text-label-md text-on-surface-variant block">Bill To</span>
              <p className="font-title text-title-md text-deep-navy">{activeJob.customerName}</p>
              <p className="font-label text-label-md text-on-surface-variant tabular-nums">
                {activeJob.customerPhone || 'Phone not provided'}
              </p>
            </div>
            <div className="text-right">
              <span className="font-label text-label-md text-on-surface-variant block">Invoice Date</span>
              <p className="font-title text-title-md text-deep-navy tabular-nums">{activeJob.fullDate}</p>
              <p className="font-label text-label-md text-on-surface-variant">{activeJob.appliance}</p>
            </div>
          </div>

          <section aria-label="Itemised charges" className="flex flex-col gap-gutter-sm">
            <div className="grid grid-cols-12 text-on-surface-variant pb-gutter-xs border-b border-outline-subtle">
              <span className="col-span-7 font-label text-label-md">Item</span>
              <span className="col-span-2 font-label text-label-md text-right">Qty</span>
              <span className="col-span-3 font-label text-label-md text-right">Amount</span>
            </div>

            {(activeJob.parts || []).map((part, idx) => (
              <div key={idx} className="grid grid-cols-12 items-start py-gutter-xs">
                <div className="col-span-7">
                  <p className="font-title text-title-md text-deep-navy">{part.name}</p>
                  <p className="font-label text-label-md text-on-surface-variant">{part.detail || 'Replacement part'}</p>
                </div>
                <span className="col-span-2 font-body text-body-md text-on-surface text-right tabular-nums">{part.qty}</span>
                <span className="col-span-3 font-title text-title-md text-deep-navy text-right tabular-nums">
                  {formatINR(part.cost)}
                </span>
              </div>
            ))}

            <div className="grid grid-cols-12 items-start py-gutter-xs border-b border-outline-subtle pb-gutter-12">
              <div className="col-span-7">
                <p className="font-title text-title-md text-deep-navy">{activeJob.category}</p>
                <p className="font-label text-label-md text-on-surface-variant">{activeJob.diagnosis}</p>
              </div>
              <span className="col-span-2 font-body text-body-md text-on-surface text-right tabular-nums">1</span>
              <span className="col-span-3 font-title text-title-md text-deep-navy text-right tabular-nums">
                {formatINR(serviceAmount)}
              </span>
            </div>
          </section>

          <section aria-label="Payment totals" className="flex flex-col gap-gutter-xs">
            <div className="flex items-center justify-between">
              <span className="font-body text-body-md text-on-surface-variant">Subtotal</span>
              <span className="font-body text-body-md text-deep-navy tabular-nums">{formatINR(activeJob.totalAmount)}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-body text-body-md text-on-surface-variant">Advance Paid ({activeJob.paymentMode})</span>
              <span className="font-body text-body-md text-success tabular-nums">- {formatINR(activeJob.advancePaid)}</span>
            </div>
            <div className="flex items-center justify-between pt-gutter-sm mt-gutter-xs border-t-2 border-primary">
              <span className="font-title text-title-md text-deep-navy">Balance Due</span>
              <span className="font-metric text-metric-lg text-deep-navy tabular-nums">{formatINR(due)}</span>
            </div>
          </section>

          <footer className="bg-pale-blue border border-outline-subtle rounded-card p-gutter-12 flex items-center gap-gutter-12">
            <div className="w-16 h-16 bg-surface-card border border-outline rounded-input flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[42px] text-deep-navy" aria-hidden="true">qr_code_2</span>
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <p className="font-label text-label-lg text-deep-navy">Scan to Pay via UPI ({profile.upiId})</p>
              <p className="font-label text-label-md text-on-surface-variant">
                {activeJob.warrantyDuration ? `${activeJob.warrantyDuration} warranty` : profile.warrantyFooter}
                {activeJob.warrantyEnd ? ` (till ${activeJob.warrantyEnd})` : ''}
              </p>
            </div>
          </footer>
        </article>
      </main>

      <footer className="no-print fixed bottom-0 left-0 right-0 bg-surface-card border-t border-outline-subtle z-20 px-page-margin py-gutter-12">
        <div className="max-w-md mx-auto flex flex-col gap-gutter-sm">
          <button
            type="button"
            onClick={handleWhatsApp}
            className="w-full min-h-[48px] px-gutter-md bg-primary text-on-primary rounded-button font-label text-label-lg inline-flex items-center justify-center gap-gutter-sm shadow-sm hover:bg-secondary-blue transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">chat</span>
            <span>WhatsApp Customer</span>
          </button>

          <div className="grid grid-cols-2 gap-gutter-sm">
            <button
              type="button"
              onClick={() => window.print()}
              className="min-h-[48px] px-gutter-md bg-surface-card text-primary border border-primary rounded-button font-label text-label-lg inline-flex items-center justify-center gap-gutter-xs hover:bg-primary-container transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">download</span>
              <span>Download PDF</span>
            </button>
            <button
              type="button"
              onClick={handleShare}
              className="min-h-[48px] px-gutter-md bg-surface-card text-primary border border-primary rounded-button font-label text-label-lg inline-flex items-center justify-center gap-gutter-xs hover:bg-primary-container transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">share</span>
              <span>Share Invoice</span>
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
