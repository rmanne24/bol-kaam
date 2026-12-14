import { useRef, useState } from 'react';
import { useApp } from '../context/AppContext';
import { formatINR } from '../utils/voiceParser';

export default function ReviewJobCard() {
  const { draftJob, activeJob, saveJob, setScreen, showToast } = useApp();
  const base = draftJob || activeJob;
  const [form, setForm] = useState({ ...base, parts: base.parts ? [...base.parts] : [] });
  const [editingSection, setEditingSection] = useState(null);
  const fileRef = useRef(null);

  const totalAmount = Number(form.totalAmount) || 0;
  const advancePaid = Number(form.advancePaid) || 0;
  const balanceDue = Math.max(0, totalAmount - advancePaid);

  function updateField(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleAddPart() {
    setForm((prev) => ({
      ...prev,
      parts: [...prev.parts, { name: 'New Part', qty: '1', detail: 'Replacement part', cost: 0 }],
    }));
  }

  function handlePartChange(idx, key, val) {
    setForm((prev) => ({
      ...prev,
      parts: prev.parts.map((p, i) => (i === idx ? { ...p, [key]: key === 'cost' ? Number(val) || 0 : val } : p)),
    }));
  }

  function handlePhotoUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const time = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
      const label = form.photos?.length ? 'After' : 'Before';
      setForm((prev) => ({
        ...prev,
        photos: [...(prev.photos || []), { url: reader.result, label, time }],
      }));
      showToast(`${label} photo attached`);
    };
    reader.readAsDataURL(file);
  }

  function handleSave() {
    saveJob(form);
    showToast('Job card saved');
    setScreen('details');
  }

  return (
    <div className="w-full max-w-md mx-auto min-h-screen flex flex-col pb-28">
      <header className="px-page-margin pt-gutter-lg pb-gutter-md flex flex-col gap-gutter-12">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => setScreen(draftJob ? 'voice' : 'details')}
            aria-label="Back"
            className="w-12 h-12 bg-surface-card text-deep-navy border border-outline-subtle rounded-full inline-flex items-center justify-center hover:bg-primary-container transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-[22px]" aria-hidden="true">arrow_back</span>
          </button>

          <span
            role="status"
            className="inline-flex items-center gap-gutter-xs px-gutter-12 py-gutter-xs rounded-full bg-primary-container text-on-primary-container font-label text-label-sm"
          >
            <span className="material-symbols-outlined text-[16px] text-primary" aria-hidden="true">auto_awesome</span>
            <span>AI Draft</span>
          </span>
        </div>

        <div>
          <h1 className="font-headline text-headline-lg text-deep-navy">Review Job Details</h1>
          <p className="font-body text-body-md text-on-surface-variant">Tap any section to edit before saving.</p>
        </div>
      </header>

      <main className="px-page-margin flex flex-col gap-gutter-lg">
        <section
          aria-label="Payment summary"
          onClick={() => setEditingSection(editingSection === 'payment' ? null : 'payment')}
          className="cursor-pointer bg-deep-navy text-on-deep-navy rounded-card-lg p-gutter-md shadow-sm flex items-center justify-between gap-gutter-md"
        >
          <div>
            <span className="font-label text-label-md text-primary-container block">Total Bill</span>
            <p className="font-metric text-headline-lg text-on-deep-navy tabular-nums">{formatINR(totalAmount)}</p>
            <span className="font-label text-label-md text-primary-container tabular-nums">
              Advance {formatINR(advancePaid)} ({form.paymentMode})
            </span>
          </div>
          <div className="text-right">
            <span className="font-label text-label-md text-primary-container block">Balance Due</span>
            <p className="font-metric text-metric-lg text-on-deep-navy tabular-nums">{formatINR(balanceDue)}</p>
            <span className="font-label text-label-md text-accent-blue">Tap to edit</span>
          </div>
        </section>

        {editingSection === 'payment' && (
          <div className="bg-surface-card border border-outline rounded-card p-gutter-md grid grid-cols-3 gap-gutter-sm">
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-on-surface-variant">Total (₹)</span>
              <input
                type="number"
                value={form.totalAmount}
                onChange={(e) => updateField('totalAmount', Number(e.target.value) || 0)}
                className="rounded-input border-outline bg-surface-input text-body-md"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-on-surface-variant">Advance (₹)</span>
              <input
                type="number"
                value={form.advancePaid}
                onChange={(e) => updateField('advancePaid', Number(e.target.value) || 0)}
                className="rounded-input border-outline bg-surface-input text-body-md"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-md text-on-surface-variant">Mode</span>
              <select
                value={form.paymentMode}
                onChange={(e) => updateField('paymentMode', e.target.value)}
                className="rounded-input border-outline bg-surface-input text-body-md"
              >
                <option value="UPI">UPI</option>
                <option value="Cash">Cash</option>
                <option value="Card">Card</option>
              </select>
            </label>
          </div>
        )}

        <div className="bg-surface-card border border-outline-subtle rounded-card-lg shadow-sm divide-y divide-outline-subtle">
          <section className="p-gutter-md flex flex-col gap-gutter-12">
            <div className="flex items-center justify-between">
              <h2 className="font-title text-title-md text-deep-navy">Customer</h2>
              <button
                type="button"
                onClick={() => setEditingSection(editingSection === 'customer' ? null : 'customer')}
                className="min-h-[48px] px-gutter-sm inline-flex items-center gap-gutter-xs font-label text-label-md text-primary"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  {editingSection === 'customer' ? 'check' : 'person_add'}
                </span>
                <span>{editingSection === 'customer' ? 'Done' : form.customerName ? 'Edit' : 'Add Details'}</span>
              </button>
            </div>
            {editingSection === 'customer' ? (
              <div className="flex flex-col gap-gutter-sm">
                <input
                  type="text"
                  placeholder="Customer Name"
                  value={form.customerName}
                  onChange={(e) => updateField('customerName', e.target.value)}
                  className="rounded-input border-outline bg-surface-input text-body-md"
                />
                <input
                  type="tel"
                  placeholder="Phone (+91 ...)"
                  value={form.customerPhone}
                  onChange={(e) => updateField('customerPhone', e.target.value)}
                  className="rounded-input border-outline bg-surface-input text-body-md"
                />
                <input
                  type="text"
                  placeholder="Address"
                  value={form.customerAddress}
                  onChange={(e) => updateField('customerAddress', e.target.value)}
                  className="rounded-input border-outline bg-surface-input text-body-md"
                />
              </div>
            ) : (
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-body text-body-md text-on-surface-variant">Name</span>
                  {form.customerName ? (
                    <span className="font-title text-title-md text-deep-navy">{form.customerName}</span>
                  ) : (
                    <span className="px-gutter-sm py-0.5 rounded-full bg-warning-bg text-on-warning-bg font-label text-label-md">
                      Not provided
                    </span>
                  )}
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-body text-body-md text-on-surface-variant">Phone &amp; Address</span>
                  {form.customerPhone || form.customerAddress ? (
                    <span className="font-body text-body-md text-deep-navy text-right truncate max-w-[200px]">
                      {form.customerPhone || form.customerAddress}
                    </span>
                  ) : (
                    <span className="px-gutter-sm py-0.5 rounded-full bg-warning-bg text-on-warning-bg font-label text-label-md">
                      Not provided
                    </span>
                  )}
                </div>
              </div>
            )}
          </section>

          <section className="p-gutter-md flex flex-col gap-gutter-12">
            <div className="flex items-center justify-between">
              <h2 className="font-title text-title-md text-deep-navy">Service Details</h2>
              <button
                type="button"
                onClick={() => setEditingSection(editingSection === 'service' ? null : 'service')}
                className="min-h-[48px] px-gutter-sm inline-flex items-center gap-gutter-xs font-label text-label-md text-primary"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  {editingSection === 'service' ? 'check' : 'edit'}
                </span>
                <span>{editingSection === 'service' ? 'Done' : 'Edit'}</span>
              </button>
            </div>
            {editingSection === 'service' ? (
              <div className="grid grid-cols-2 gap-gutter-sm">
                <input
                  type="text"
                  placeholder="Category"
                  value={form.category}
                  onChange={(e) => updateField('category', e.target.value)}
                  className="rounded-input border-outline bg-surface-input text-body-md"
                />
                <input
                  type="text"
                  placeholder="Appliance"
                  value={form.appliance}
                  onChange={(e) => updateField('appliance', e.target.value)}
                  className="rounded-input border-outline bg-surface-input text-body-md"
                />
                <input
                  type="text"
                  placeholder="Complaint"
                  value={form.complaint}
                  onChange={(e) => updateField('complaint', e.target.value)}
                  className="rounded-input border-outline bg-surface-input text-body-md"
                />
                <input
                  type="text"
                  placeholder="Diagnosis"
                  value={form.diagnosis}
                  onChange={(e) => updateField('diagnosis', e.target.value)}
                  className="rounded-input border-outline bg-surface-input text-body-md"
                />
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-gutter-12">
                <div>
                  <span className="font-label text-label-md text-on-surface-variant block">Category</span>
                  <span className="font-title text-title-md text-deep-navy">{form.category}</span>
                </div>
                <div>
                  <span className="font-label text-label-md text-on-surface-variant block">Appliance</span>
                  <span className="font-title text-title-md text-deep-navy">{form.appliance}</span>
                </div>
                <div>
                  <span className="font-label text-label-md text-on-surface-variant block">Complaint</span>
                  <span className="font-body text-body-md text-on-surface">{form.complaint}</span>
                </div>
                <div>
                  <span className="font-label text-label-md text-on-surface-variant block">Diagnosis</span>
                  <span className="font-body text-body-md text-on-surface">{form.diagnosis}</span>
                </div>
              </div>
            )}
          </section>

          <section className="p-gutter-md flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between">
              <h2 className="font-title text-title-md text-deep-navy">Work Performed</h2>
              <button
                type="button"
                onClick={() => setEditingSection(editingSection === 'work' ? null : 'work')}
                className="min-h-[48px] px-gutter-sm inline-flex items-center gap-gutter-xs font-label text-label-md text-primary"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  {editingSection === 'work' ? 'check' : 'edit'}
                </span>
                <span>{editingSection === 'work' ? 'Done' : 'Edit'}</span>
              </button>
            </div>
            {editingSection === 'work' ? (
              <textarea
                rows={2}
                value={form.workPerformed}
                onChange={(e) => updateField('workPerformed', e.target.value)}
                className="rounded-input border-outline bg-surface-input text-body-md"
              />
            ) : (
              <p className="font-body text-body-md text-on-surface">{form.workPerformed}</p>
            )}
          </section>

          <section className="p-gutter-md flex flex-col gap-gutter-sm">
            <div className="flex items-center justify-between">
              <h2 className="font-title text-title-md text-deep-navy">Parts Used</h2>
              <button
                type="button"
                onClick={() => setEditingSection(editingSection === 'parts' ? null : 'parts')}
                className="min-h-[48px] px-gutter-sm inline-flex items-center gap-gutter-xs font-label text-label-md text-primary"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  {editingSection === 'parts' ? 'check' : 'edit'}
                </span>
                <span>{editingSection === 'parts' ? 'Done' : 'Edit'}</span>
              </button>
            </div>
            {editingSection === 'parts' ? (
              <div className="flex flex-col gap-gutter-sm">
                {form.parts.map((part, idx) => (
                  <div key={idx} className="grid grid-cols-12 gap-1.5">
                    <input
                      type="text"
                      value={part.name}
                      onChange={(e) => handlePartChange(idx, 'name', e.target.value)}
                      placeholder="Part"
                      className="col-span-6 rounded-input border-outline bg-surface-input text-body-md"
                    />
                    <input
                      type="text"
                      value={part.qty}
                      onChange={(e) => handlePartChange(idx, 'qty', e.target.value)}
                      placeholder="Qty"
                      className="col-span-3 rounded-input border-outline bg-surface-input text-body-md"
                    />
                    <input
                      type="number"
                      value={part.cost}
                      onChange={(e) => handlePartChange(idx, 'cost', e.target.value)}
                      placeholder="₹"
                      className="col-span-3 rounded-input border-outline bg-surface-input text-body-md"
                    />
                  </div>
                ))}
                <button type="button" onClick={handleAddPart} className="text-left font-label text-label-md text-primary">
                  + Add Part
                </button>
              </div>
            ) : form.parts.length === 0 ? (
              <span className="font-body text-body-md text-on-surface-variant">No parts added</span>
            ) : (
              form.parts.map((part, idx) => (
                <div key={idx} className="flex items-center justify-between">
                  <span className="font-body text-body-md text-on-surface">
                    {part.name} ({part.qty})
                  </span>
                  {part.cost > 0 ? (
                    <span className="font-title text-title-md text-deep-navy tabular-nums">{formatINR(part.cost)}</span>
                  ) : (
                    <span className="px-gutter-sm py-0.5 rounded-full bg-warning-bg text-on-warning-bg font-label text-label-md">
                      Unit cost missing
                    </span>
                  )}
                </div>
              ))
            )}
          </section>

          <section className="p-gutter-md flex flex-col gap-gutter-12">
            <div className="flex items-center justify-between">
              <h2 className="font-title text-title-md text-deep-navy">Warranty &amp; Photos</h2>
              <span className="font-label text-label-md text-on-surface-variant tabular-nums">Starts {form.warrantyStart}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-body text-body-md text-on-surface-variant">Duration</span>
              <select
                value={form.warrantyDuration}
                onChange={(e) => updateField('warrantyDuration', e.target.value)}
                className="rounded-full border-outline bg-surface-input text-label-md font-label py-1 px-3"
              >
                <option value="">Not provided</option>
                <option value="1 Month">1 Month</option>
                <option value="3 Months">3 Months</option>
                <option value="6 Months">6 Months</option>
                <option value="12 Months">12 Months</option>
              </select>
            </div>
            {form.photos?.length > 0 && (
              <div className="grid grid-cols-2 gap-2">
                {form.photos.map((p, i) => (
                  <img key={i} src={p.url} alt={p.label} className="w-full h-24 object-cover rounded-input border border-outline-subtle" />
                ))}
              </div>
            )}
            <input ref={fileRef} type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="w-full min-h-[48px] px-gutter-md bg-pale-blue text-primary border border-outline rounded-button font-label text-label-lg inline-flex items-center justify-center gap-gutter-sm hover:bg-primary-container transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">add_a_photo</span>
              <span>Add Before / After Photos</span>
            </button>
          </section>
        </div>
      </main>

      <footer className="fixed bottom-0 left-0 right-0 bg-surface-card border-t border-outline-subtle z-20 px-page-margin py-gutter-12">
        <div className="max-w-md mx-auto">
          <button
            type="button"
            onClick={handleSave}
            className="w-full min-h-[52px] px-gutter-lg bg-primary text-on-primary rounded-button font-label text-label-lg inline-flex items-center justify-center gap-gutter-sm shadow-sm hover:bg-secondary-blue transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">save</span>
            <span>Save Job</span>
          </button>
        </div>
      </footer>
    </div>
  );
}
