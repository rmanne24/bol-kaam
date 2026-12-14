import { useEffect, useRef, useState } from 'react';
import { useApp } from '../context/AppContext';

const SAMPLES = [
  'AC ka gas leak tha, copper pipe three feet replace kiya, total 2400, advance 500 UPI.',
  'Customer Rohit Sharma, RO filter change kiya, total 1200, paid 1200 cash.',
  'Customer Kavita Iyer, MCB trip ho raha tha, 32A MCB replace kiya, total 950, advance 400 UPI.',
];

export default function VoiceRecording() {
  const { profile, liveTranscript, setLiveTranscript, setScreen } = useApp();
  const [paused, setPaused] = useState(false);
  const [seconds, setSeconds] = useState(18);
  const [editing, setEditing] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  const recognitionRef = useRef(null);

  const langLabel = profile.language === 'hi' ? 'Hindi' : profile.language === 'en' ? 'English' : 'Hinglish';

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(timer);
  }, [paused]);

  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;
    setSpeechSupported(true);
    if (paused) {
      recognitionRef.current?.stop();
      return;
    }
    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = profile.language === 'hi' ? 'hi-IN' : 'en-IN';
      recognition.onresult = (event) => {
        let combined = '';
        for (let i = 0; i < event.results.length; i += 1) {
          combined += event.results[i][0].transcript + ' ';
        }
        if (combined.trim()) setLiveTranscript(combined.trim());
      };
      recognition.onerror = () => {};
      recognition.start();
      recognitionRef.current = recognition;
    } catch {
      // fallback to manual/preset transcript if mic permission denied
    }
    return () => {
      try {
        recognitionRef.current?.stop();
      } catch {
        // ignore
      }
    };
  }, [paused, profile.language, setLiveTranscript]);

  const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
  const secs = String(seconds % 60).padStart(2, '0');

  return (
    <div className="w-full max-w-md mx-auto min-h-screen bg-pale-blue flex flex-col justify-between px-page-margin py-gutter-lg gap-gutter-lg">
      <header className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => setScreen('home')}
          aria-label="Back to Home"
          className="w-12 h-12 bg-surface-card text-deep-navy border border-outline-subtle rounded-full inline-flex items-center justify-center hover:bg-primary-container transition-colors duration-state-change"
        >
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">arrow_back</span>
        </button>

        <span
          className="inline-flex items-center gap-gutter-xs px-gutter-12 py-gutter-xs rounded-full bg-surface-card border border-outline-subtle text-deep-navy font-label text-label-sm"
          role="status"
        >
          <span className={`w-2 h-2 rounded-full ${paused ? 'bg-warning' : 'bg-accent-blue animate-pulse'}`} aria-hidden="true" />
          <span>{paused ? 'Paused' : 'Listening'} • {langLabel}</span>
        </span>

        <div className="w-12" aria-hidden="true" />
      </header>

      <main className="flex flex-col items-center text-center gap-gutter-xl">
        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-headline-lg text-deep-navy text-balance">Tell us what happened.</h1>
          <p className="font-body text-body-md text-on-surface-variant">
            {speechSupported ? 'Speak naturally. We\'ll organise everything.' : 'Speak or edit transcript below.'}
          </p>
        </div>

        <div className="flex flex-col items-center gap-gutter-md">
          <div className="relative w-44 h-44 rounded-full bg-primary-container flex items-center justify-center">
            <span className="absolute inset-3 rounded-full border border-accent-blue/45" aria-hidden="true" />
            <span className="absolute inset-6 rounded-full bg-accent-blue/20" aria-hidden="true" />
            <div className="relative w-28 h-28 rounded-full bg-primary text-on-primary flex items-center justify-center shadow-lg">
              <span className="material-symbols-outlined text-[48px]" style={{ fontVariationSettings: "'FILL' 1" }} aria-hidden="true">
                {paused ? 'mic_off' : 'mic'}
              </span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-1.5 h-10" aria-hidden="true">
            {['0.0s', '0.1s', '0.2s', '0.3s', '0.4s', '0.15s', '0.25s', '0.35s'].map((delay, idx) => (
              <span
                key={idx}
                className={`wave-bar ${paused ? 'wave-bar-paused' : ''} w-1.5 ${
                  idx % 3 === 0 ? 'h-4' : idx % 3 === 1 ? 'h-7' : 'h-10'
                } rounded-full ${idx % 2 === 0 ? 'bg-accent-blue' : 'bg-primary'}`}
                style={{ animationDelay: delay }}
              />
            ))}
          </div>

          <p className="font-metric text-metric-lg text-deep-navy tabular-nums">
            {mins}:{secs}
          </p>
        </div>

        <section aria-label="Live transcript preview" className="w-full text-left pl-gutter-md border-l-2 border-accent-blue flex flex-col gap-gutter-xs">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-md text-primary">Live transcript</span>
            <button
              type="button"
              onClick={() => setEditing((v) => !v)}
              className="font-label text-label-md text-primary hover:underline"
            >
              {editing ? 'Done' : 'Edit text'}
            </button>
          </div>
          {editing ? (
            <textarea
              rows={3}
              value={liveTranscript}
              onChange={(e) => setLiveTranscript(e.target.value)}
              className="w-full rounded-input bg-surface-card border border-outline p-gutter-12 font-body text-body-md text-deep-navy focus:border-primary focus:ring-2 focus:ring-primary-container"
            />
          ) : (
            <p className="font-body text-body-lg text-deep-navy text-pretty">&ldquo;{liveTranscript}&rdquo;</p>
          )}
          <div className="flex flex-wrap gap-1.5 pt-1">
            {SAMPLES.map((sample, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setLiveTranscript(sample)}
                className="px-2.5 py-1 rounded-full bg-surface-card border border-outline-subtle text-label-md text-on-surface-variant hover:text-primary"
              >
                Sample {i + 1}
              </button>
            ))}
          </div>
        </section>
      </main>

      <footer className="flex items-center gap-gutter-12 pb-gutter-sm">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="min-h-14 flex-1 px-gutter-md bg-surface-card text-primary border border-primary rounded-button font-label text-label-lg inline-flex items-center justify-center gap-gutter-sm hover:bg-primary-container transition-colors duration-state-change"
        >
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
            {paused ? 'play_arrow' : 'pause'}
          </span>
          <span>{paused ? 'Resume' : 'Pause'}</span>
        </button>

        <button
          type="button"
          onClick={() => setScreen('processing')}
          className="min-h-14 flex-1 px-gutter-md bg-primary text-on-primary rounded-button font-label text-label-lg inline-flex items-center justify-center gap-gutter-sm shadow-sm hover:bg-secondary-blue transition-colors duration-state-change"
        >
          <span className="material-symbols-outlined text-[22px]" style={{ fontVariationSettings: "'FILL' 1" }} aria-hidden="true">
            stop_circle
          </span>
          <span>Finish</span>
        </button>
      </footer>
    </div>
  );
}
