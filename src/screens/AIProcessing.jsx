import { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { formatINR, parseTranscriptToJob } from '../utils/voiceParser';

export default function AIProcessing() {
  const { jobs, liveTranscript, openJobReview, setScreen } = useApp();
  const [stage, setStage] = useState(2);

  const parsed = parseTranscriptToJob(liveTranscript, 1043 + jobs.length);

  useEffect(() => {
    const t = setTimeout(() => setStage(3), 1200);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="w-full max-w-md mx-auto min-h-screen flex flex-col justify-between px-page-margin py-gutter-xl gap-gutter-xl">
      <header className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => setScreen('voice')}
          aria-label="Back to Recording"
          className="w-12 h-12 bg-surface-card text-deep-navy border border-outline-subtle rounded-full inline-flex items-center justify-center hover:bg-primary-container transition-colors duration-state-change"
        >
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">arrow_back</span>
        </button>
        <span className="inline-flex items-center gap-gutter-xs px-gutter-12 py-gutter-xs rounded-full bg-primary-container text-on-primary-container font-label text-label-sm">
          <span className="material-symbols-outlined text-[16px] text-primary" aria-hidden="true">auto_awesome</span>
          <span>BolKaam AI</span>
        </span>
        <div className="w-12" aria-hidden="true" />
      </header>

      <main className="flex flex-col items-center text-center gap-gutter-xl">
        <div className="relative w-36 h-36 rounded-full bg-primary-container flex items-center justify-center">
          <span className="absolute inset-3 rounded-full border border-accent-blue/35" aria-hidden="true" />
          <div className="w-24 h-24 rounded-full bg-deep-navy text-on-deep-navy shadow-md flex flex-col items-center justify-center gap-gutter-xs">
            <span className="material-symbols-outlined text-[32px] text-accent-blue" aria-hidden="true">auto_awesome</span>
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="dot-1 w-1.5 h-1.5 rounded-full bg-accent-blue" />
              <span className="dot-2 w-1.5 h-1.5 rounded-full bg-surface-card" />
              <span className="dot-3 w-1.5 h-1.5 rounded-full bg-accent-blue" />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-headline-lg text-deep-navy text-balance">
            Turning your words into paperwork...
          </h1>
          <p className="font-body text-body-md text-on-surface-variant">
            Extracting parts, labour and payment amounts.
          </p>
        </div>

        <section aria-label="Processing stages" className="w-full text-left flex flex-col gap-gutter-md px-gutter-sm">
          <div className="flex items-start gap-gutter-md">
            <div className="flex flex-col items-center">
              <span className="w-9 h-9 rounded-full bg-success-bg text-on-success-bg inline-flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">check_circle</span>
              </span>
              <span className="w-0.5 h-6 bg-outline mt-gutter-xs" aria-hidden="true" />
            </div>
            <div className="pt-1">
              <p className="font-title text-title-md text-deep-navy">Understanding your voice</p>
              <p className="font-label text-label-md text-on-surface-variant">Speech transcribed clearly</p>
            </div>
          </div>

          <div className="flex items-start gap-gutter-md">
            <div className="flex flex-col items-center">
              <span className="w-9 h-9 rounded-full bg-success-bg text-on-success-bg inline-flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">check_circle</span>
              </span>
              <span className="w-0.5 h-6 bg-outline mt-gutter-xs" aria-hidden="true" />
            </div>
            <div className="pt-1">
              <p className="font-title text-title-md text-deep-navy">Extracting job details</p>
              <p className="font-label text-label-md text-on-surface-variant">
                {parsed.appliance}, {parsed.parts[0]?.name || parsed.category}, {formatINR(parsed.totalAmount)}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-gutter-md">
            <span
              className={`w-9 h-9 rounded-full inline-flex items-center justify-center shrink-0 ${
                stage >= 3 ? 'bg-success-bg text-on-success-bg' : 'bg-primary text-on-primary'
              }`}
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                {stage >= 3 ? 'check_circle' : 'pending'}
              </span>
            </span>
            <div className="flex-1 pt-1">
              <p className="font-title text-title-md text-deep-navy">
                {stage >= 3 ? 'Job card ready' : 'Preparing your job card'}
              </p>
              <div className="mt-gutter-sm w-full h-1.5 rounded-full bg-primary-container overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    stage >= 3 ? 'w-full bg-success' : 'w-3/4 bg-accent-blue'
                  }`}
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <button
          type="button"
          onClick={() => openJobReview(parsed)}
          className="w-full min-h-14 px-gutter-lg bg-primary text-on-primary rounded-button font-label text-label-lg inline-flex items-center justify-center gap-gutter-sm shadow-sm hover:bg-secondary-blue transition-colors duration-state-change"
        >
          <span>Review Job Card</span>
          <span className="material-symbols-outlined text-[20px]" aria-hidden="true">arrow_forward</span>
        </button>
      </footer>
    </div>
  );
}
