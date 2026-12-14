import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { AVATAR_IMAGE } from '../data/initialData';
import BottomNav from '../components/BottomNav';

export default function ProfileSettings() {
  const { profile, updateProfile, setScreen, logout, showToast } = useApp();
  const [modal, setModal] = useState(null);
  const [draft, setDraft] = useState(profile);

  const langLabel = profile.language === 'hi' ? 'Hindi' : profile.language === 'en' ? 'English' : 'Hinglish';

  function openModal(type) {
    setDraft(profile);
    setModal(type);
  }

  function saveModal() {
    updateProfile(draft);
    setModal(null);
    showToast('Settings saved');
  }

  return (
    <div className="w-full max-w-md mx-auto min-h-screen flex flex-col pb-24">
      <header className="px-page-margin pt-gutter-xl pb-gutter-lg flex items-center gap-gutter-md">
        <img
          src={AVATAR_IMAGE}
          alt={profile.name}
          className="w-[72px] h-[72px] rounded-full object-cover border-2 border-primary-container shadow-sm shrink-0"
        />
        <div className="flex-1">
          <h1 className="font-headline text-title-lg text-deep-navy">{profile.name}</h1>
          <p className="font-body text-body-md text-on-surface-variant">{profile.businessName}</p>
          <p className="font-label text-label-md text-primary tabular-nums mt-0.5">{profile.phone}</p>
        </div>
      </header>

      <main className="px-page-margin flex flex-col gap-gutter-lg">
        <button
          type="button"
          onClick={() => setScreen('owner')}
          className="min-h-[60px] bg-deep-navy text-on-deep-navy rounded-card px-gutter-md py-gutter-12 flex items-center justify-between gap-gutter-sm shadow-sm hover:bg-primary transition-colors duration-state-change text-left"
        >
          <div className="flex items-center gap-gutter-12">
            <span className="w-10 h-10 rounded-input bg-primary text-on-primary inline-flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">storefront</span>
            </span>
            <div>
              <p className="font-title text-title-md text-on-deep-navy">Owner Dashboard</p>
              <p className="font-label text-label-md text-primary-container">Manage team jobs &amp; collections</p>
            </div>
          </div>
          <span className="material-symbols-outlined text-primary-container" aria-hidden="true">chevron_right</span>
        </button>

        <section aria-label="Business settings" className="flex flex-col gap-gutter-xs">
          <h2 className="font-label text-label-md text-on-surface-variant px-gutter-xs">Business</h2>
          <div className="bg-surface-card border border-outline-subtle rounded-card shadow-sm divide-y divide-outline-subtle">
            <button
              type="button"
              onClick={() => openModal('business')}
              className="w-full min-h-[56px] px-gutter-md py-gutter-12 flex items-center justify-between gap-gutter-sm text-left hover:bg-pale-blue"
            >
              <div className="flex items-center gap-gutter-12">
                <span className="material-symbols-outlined text-primary text-[22px]" aria-hidden="true">business</span>
                <div>
                  <p className="font-title text-title-md text-deep-navy">Business Details</p>
                  <p className="font-label text-label-md text-on-surface-variant">
                    {profile.city} • {profile.upiId}
                  </p>
                </div>
              </div>
              <span className="material-symbols-outlined text-on-surface-variant" aria-hidden="true">chevron_right</span>
            </button>

            <button
              type="button"
              onClick={() => openModal('invoice')}
              className="w-full min-h-[56px] px-gutter-md py-gutter-12 flex items-center justify-between gap-gutter-sm text-left hover:bg-pale-blue"
            >
              <div className="flex items-center gap-gutter-12">
                <span className="material-symbols-outlined text-primary text-[22px]" aria-hidden="true">receipt_long</span>
                <div>
                  <p className="font-title text-title-md text-deep-navy">Invoice Preferences</p>
                  <p className="font-label text-label-md text-on-surface-variant">UPI QR &amp; Warranty footer</p>
                </div>
              </div>
              <span className="material-symbols-outlined text-on-surface-variant" aria-hidden="true">chevron_right</span>
            </button>
          </div>
        </section>

        <section aria-label="App and voice settings" className="flex flex-col gap-gutter-xs">
          <h2 className="font-label text-label-md text-on-surface-variant px-gutter-xs">App &amp; Voice</h2>
          <div className="bg-surface-card border border-outline-subtle rounded-card shadow-sm divide-y divide-outline-subtle">
            <button
              type="button"
              onClick={() => openModal('language')}
              className="w-full min-h-[56px] px-gutter-md py-gutter-12 flex items-center justify-between gap-gutter-sm text-left hover:bg-pale-blue"
            >
              <div className="flex items-center gap-gutter-12">
                <span className="material-symbols-outlined text-primary text-[22px]" aria-hidden="true">translate</span>
                <div>
                  <p className="font-title text-title-md text-deep-navy">Preferred Language</p>
                  <p className="font-label text-label-md text-on-surface-variant">{langLabel} (Voice &amp; App)</p>
                </div>
              </div>
              <span className="material-symbols-outlined text-on-surface-variant" aria-hidden="true">chevron_right</span>
            </button>

            <button
              type="button"
              onClick={() => {
                updateProfile({ autoSync: !profile.autoSync });
                showToast(!profile.autoSync ? 'Auto-sync enabled' : 'Offline-only mode enabled');
              }}
              className="w-full min-h-[56px] px-gutter-md py-gutter-12 flex items-center justify-between gap-gutter-sm text-left hover:bg-pale-blue"
            >
              <div className="flex items-center gap-gutter-12">
                <span className="material-symbols-outlined text-primary text-[22px]" aria-hidden="true">cloud_sync</span>
                <div>
                  <p className="font-title text-title-md text-deep-navy">Sync Settings</p>
                  <p className={`font-label text-label-md ${profile.autoSync ? 'text-success' : 'text-warning'}`}>
                    {profile.autoSync ? 'Auto-sync enabled • Offline ready' : 'Local device storage only'}
                  </p>
                </div>
              </div>
              <span className="material-symbols-outlined text-on-surface-variant" aria-hidden="true">toggle_on</span>
            </button>

            <button
              type="button"
              onClick={() => showToast('Speak naturally: "AC gas leak, 3 ft pipe, total 2400"')}
              className="w-full min-h-[56px] px-gutter-md py-gutter-12 flex items-center justify-between gap-gutter-sm text-left hover:bg-pale-blue"
            >
              <div className="flex items-center gap-gutter-12">
                <span className="material-symbols-outlined text-primary text-[22px]" aria-hidden="true">help_outline</span>
                <div>
                  <p className="font-title text-title-md text-deep-navy">Help &amp; Support</p>
                  <p className="font-label text-label-md text-on-surface-variant">Voice tips &amp; WhatsApp support</p>
                </div>
              </div>
              <span className="material-symbols-outlined text-on-surface-variant" aria-hidden="true">chevron_right</span>
            </button>
          </div>
        </section>

        <button
          type="button"
          onClick={logout}
          className="w-full min-h-[48px] bg-error-bg text-on-error-bg rounded-button font-label text-label-lg inline-flex items-center justify-center gap-gutter-sm"
        >
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">logout</span>
          <span>Logout</span>
        </button>
      </main>

      {modal && (
        <div className="fixed inset-0 bg-deep-navy/40 z-30 flex items-end sm:items-center justify-center p-4">
          <div className="w-full max-w-md bg-surface-card rounded-card-lg p-gutter-lg flex flex-col gap-gutter-md shadow-xl">
            <h2 className="font-title text-title-lg text-deep-navy">
              {modal === 'business' && 'Business Details'}
              {modal === 'invoice' && 'Invoice Preferences'}
              {modal === 'language' && 'Preferred Language'}
            </h2>

            {modal === 'business' && (
              <div className="flex flex-col gap-gutter-sm">
                <input
                  type="text"
                  value={draft.businessName}
                  onChange={(e) => setDraft({ ...draft, businessName: e.target.value })}
                  placeholder="Business Name"
                  className="rounded-input border-outline bg-surface-input text-body-md"
                />
                <input
                  type="text"
                  value={draft.phone}
                  onChange={(e) => setDraft({ ...draft, phone: e.target.value })}
                  placeholder="Phone"
                  className="rounded-input border-outline bg-surface-input text-body-md"
                />
                <input
                  type="text"
                  value={draft.city}
                  onChange={(e) => setDraft({ ...draft, city: e.target.value })}
                  placeholder="City"
                  className="rounded-input border-outline bg-surface-input text-body-md"
                />
              </div>
            )}

            {modal === 'invoice' && (
              <div className="flex flex-col gap-gutter-sm">
                <input
                  type="text"
                  value={draft.upiId}
                  onChange={(e) => setDraft({ ...draft, upiId: e.target.value })}
                  placeholder="UPI ID"
                  className="rounded-input border-outline bg-surface-input text-body-md"
                />
                <textarea
                  rows={2}
                  value={draft.warrantyFooter}
                  onChange={(e) => setDraft({ ...draft, warrantyFooter: e.target.value })}
                  placeholder="Default Warranty Footer"
                  className="rounded-input border-outline bg-surface-input text-body-md"
                />
              </div>
            )}

            {modal === 'language' && (
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'hi', label: 'Hindi' },
                  { id: 'en', label: 'English' },
                  { id: 'hinglish', label: 'Hinglish' },
                ].map((l) => (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => setDraft({ ...draft, language: l.id })}
                    className={`min-h-[48px] rounded-button font-label text-label-md border ${
                      draft.language === l.id
                        ? 'bg-primary text-on-primary border-primary'
                        : 'bg-surface-input text-deep-navy border-outline'
                    }`}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
            )}

            <div className="grid grid-cols-2 gap-gutter-sm pt-2">
              <button
                type="button"
                onClick={() => setModal(null)}
                className="min-h-[48px] rounded-button border border-outline font-label text-label-lg text-on-surface-variant"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={saveModal}
                className="min-h-[48px] rounded-button bg-primary text-on-primary font-label text-label-lg"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      <BottomNav current="profile" />
    </div>
  );
}
