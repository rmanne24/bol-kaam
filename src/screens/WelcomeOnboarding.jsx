import { useState } from 'react';
import { useApp } from '../context/AppContext';
import { HERO_TECH_IMAGE } from '../data/initialData';

const LANGUAGES = [
  { id: 'hi', label: 'Hindi' },
  { id: 'en', label: 'English' },
  { id: 'hinglish', label: 'Hinglish' },
];

export default function WelcomeOnboarding() {
  const { profile, updateProfile, setOnboarded, setScreen } = useApp();
  const [lang, setLang] = useState(profile.language || 'hinglish');
  const [role, setRole] = useState(profile.role || 'technician');

  function handleGetStarted() {
    updateProfile({ language: lang, role });
    setOnboarded(true);
    setScreen(role === 'owner' ? 'owner' : 'home');
  }

  return (
    <div className="w-full max-w-md mx-auto min-h-screen flex flex-col bg-surface-card">
      <header className="bg-surface-card px-page-margin py-gutter-12 flex items-center justify-between gap-gutter-sm border-b border-outline-subtle shrink-0">
        <div className="flex items-center gap-2">
          <span className="w-8 h-8 rounded-input bg-primary text-on-primary inline-flex items-center justify-center">
            <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }} aria-hidden="true">
              mic
            </span>
          </span>
          <span className="font-headline text-title-lg text-deep-navy tracking-tight">BolKaam</span>
        </div>
        <span className="font-label text-label-md text-primary" data-design-text-token="label-md">
          Kaam bolo, kaagaz ban gaya.
        </span>
      </header>

      <div className="relative w-full h-72 bg-deep-navy overflow-hidden shrink-0">
        <img
          src={HERO_TECH_IMAGE}
          alt="Indian field technician speaking into his smartphone beside an AC unit"
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-deep-navy/40 to-transparent pointer-events-none" aria-hidden="true" />
      </div>

      <main className="relative -mt-5 bg-surface-card rounded-t-card-lg px-page-margin pt-gutter-xl pb-gutter-xl flex-1 flex flex-col justify-between gap-gutter-lg">
        <div className="flex flex-col gap-gutter-sm">
          <h1 className="font-headline text-headline-lg text-deep-navy text-balance" data-design-text-token="headline-lg">
            Your work deserves better paperwork.
          </h1>
          <p className="font-body text-body-lg text-on-surface-variant text-pretty" data-design-text-token="body-lg">
            Speak about every job. BolKaam takes care of the records, invoices and follow-ups.
          </p>
        </div>

        <section className="flex flex-col gap-gutter-sm">
          <div className="flex items-center justify-between">
            <h2 className="font-label text-label-lg text-deep-navy" data-design-text-token="label-lg">
              Language
            </h2>
            <span className="font-label text-label-md text-on-surface-variant" data-design-text-token="label-md">
              Voice &amp; Interface
            </span>
          </div>
          <div className="grid grid-cols-3 gap-1 p-1 rounded-full bg-surface-input border border-outline-subtle" role="radiogroup" aria-label="Preferred language">
            {LANGUAGES.map((item) => {
              const selected = lang === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setLang(item.id)}
                  className={`min-h-[48px] rounded-full font-label flex items-center justify-center transition-colors duration-state-change ${
                    selected
                      ? 'bg-primary text-on-primary text-label-lg shadow-sm'
                      : 'text-on-surface-variant text-label-md hover:text-deep-navy'
                  }`}
                >
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </section>

        <section className="flex flex-col gap-gutter-sm">
          <h2 className="font-label text-label-lg text-deep-navy" data-design-text-token="label-lg">
            I work as
          </h2>
          <div className="flex flex-col gap-gutter-sm" role="radiogroup" aria-label="Select your role">
            <button
              type="button"
              role="radio"
              aria-checked={role === 'technician'}
              onClick={() => setRole('technician')}
              className={`min-h-[60px] px-gutter-md py-gutter-12 rounded-card flex items-center justify-between gap-gutter-12 text-left transition-colors duration-state-change ${
                role === 'technician' ? 'bg-deep-navy text-on-deep-navy' : 'bg-surface-input text-on-surface'
              }`}
            >
              <div className="flex items-center gap-gutter-12">
                <span
                  className={`w-10 h-10 rounded-input inline-flex items-center justify-center shrink-0 ${
                    role === 'technician' ? 'bg-primary text-on-primary' : 'bg-primary-container text-primary'
                  }`}
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">engineering</span>
                </span>
                <div>
                  <span className={`font-title text-title-md block ${role === 'technician' ? 'text-on-deep-navy' : 'text-deep-navy'}`}>
                    Independent Technician
                  </span>
                  <span className={`font-label text-label-md block ${role === 'technician' ? 'text-primary-container' : 'text-on-surface-variant'}`}>
                    Record jobs, parts &amp; bills in seconds
                  </span>
                </div>
              </div>
              <span
                className={`material-symbols-outlined text-[22px] shrink-0 ${
                  role === 'technician' ? 'text-accent-blue' : 'text-outline'
                }`}
                style={role === 'technician' ? { fontVariationSettings: "'FILL' 1" } : undefined}
                aria-hidden="true"
              >
                {role === 'technician' ? 'check_circle' : 'radio_button_unchecked'}
              </span>
            </button>

            <button
              type="button"
              role="radio"
              aria-checked={role === 'owner'}
              onClick={() => setRole('owner')}
              className={`min-h-[60px] px-gutter-md py-gutter-12 rounded-card flex items-center justify-between gap-gutter-12 text-left transition-colors duration-state-change ${
                role === 'owner' ? 'bg-deep-navy text-on-deep-navy' : 'bg-surface-input text-on-surface'
              }`}
            >
              <div className="flex items-center gap-gutter-12">
                <span
                  className={`w-10 h-10 rounded-input inline-flex items-center justify-center shrink-0 ${
                    role === 'owner' ? 'bg-primary text-on-primary' : 'bg-primary-container text-primary'
                  }`}
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">storefront</span>
                </span>
                <div>
                  <span className={`font-title text-title-md block ${role === 'owner' ? 'text-on-deep-navy' : 'text-deep-navy'}`}>
                    Business Owner
                  </span>
                  <span className={`font-label text-label-md block ${role === 'owner' ? 'text-primary-container' : 'text-on-surface-variant'}`}>
                    Track team jobs &amp; daily collections
                  </span>
                </div>
              </div>
              <span
                className={`material-symbols-outlined text-[22px] shrink-0 ${
                  role === 'owner' ? 'text-accent-blue' : 'text-outline'
                }`}
                style={role === 'owner' ? { fontVariationSettings: "'FILL' 1" } : undefined}
                aria-hidden="true"
              >
                {role === 'owner' ? 'check_circle' : 'radio_button_unchecked'}
              </span>
            </button>
          </div>
        </section>

        <footer className="pt-gutter-xs">
          <button
            type="button"
            onClick={handleGetStarted}
            className="w-full min-h-14 px-gutter-lg bg-primary text-on-primary rounded-button font-label text-label-lg flex items-center justify-center gap-gutter-sm shadow-sm hover:bg-secondary-blue transition-colors duration-state-change"
          >
            <span>Get Started</span>
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">arrow_forward</span>
          </button>
        </footer>
      </main>
    </div>
  );
}
