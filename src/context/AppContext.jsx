import { createContext, useContext, useEffect, useState } from 'react';
import { INITIAL_JOBS, INITIAL_PROFILE, INITIAL_TEAM } from '../data/initialData';

const STORAGE_KEY = 'bolkaam_app_state_v1';

const AppContext = createContext(null);

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      const jobs = Array.isArray(parsed.jobs) && parsed.jobs.length > 0 ? parsed.jobs : INITIAL_JOBS;
      const migratedJobs = jobs.map((j) => ({
        ...j,
        photos: (j.photos || []).map((p) =>
          p.url?.includes('lh3.googleusercontent.com')
            ? { ...p, url: p.label === 'After' ? '/images/ac-after.jpg' : '/images/ac-before.jpg' }
            : p
        ),
      }));
      return {
        profile: { ...INITIAL_PROFILE, ...(parsed.profile || {}) },
        jobs: migratedJobs,
        onboarded: Boolean(parsed.onboarded),
      };
    }
  } catch {
    // ignore storage errors
  }
  return { profile: INITIAL_PROFILE, jobs: INITIAL_JOBS, onboarded: false };
}

export function AppProvider({ children }) {
  const initial = loadState();
  const [profile, setProfile] = useState(initial.profile);
  const [jobs, setJobs] = useState(initial.jobs);
  const [onboarded, setOnboarded] = useState(initial.onboarded);
  const [screen, setScreen] = useState(initial.onboarded ? 'home' : 'welcome');
  const [selectedJobId, setSelectedJobId] = useState(initial.jobs[0]?.id || 'BK-1042');
  const [draftJob, setDraftJob] = useState(null);
  const [liveTranscript, setLiveTranscript] = useState(
    'AC ka gas leak tha, copper pipe three feet replace kiya, total 2400, advance 500 UPI.'
  );
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ profile, jobs, onboarded }));
    } catch {
      // ignore storage errors
    }
  }, [profile, jobs, onboarded]);

  function showToast(message) {
    setToast(message);
    setTimeout(() => setToast(null), 2600);
  }

  function updateProfile(patch) {
    setProfile((prev) => ({ ...prev, ...patch }));
  }

  function saveJob(jobData) {
    const balance = Math.max(0, (Number(jobData.totalAmount) || 0) - (Number(jobData.advancePaid) || 0));
    const computedStatus =
      jobData.status === 'draft' && !jobData.customerName
        ? 'draft'
        : balance === 0
        ? 'completed'
        : 'pending';

    const finalized = {
      ...jobData,
      customerName: jobData.customerName?.trim() || 'Walk-in Customer',
      shortSummary: jobData.shortSummary || `${jobData.appliance || 'Service'} • ${jobData.category || 'Repair'}`,
      status: computedStatus,
    };

    setJobs((prev) => {
      const exists = prev.some((j) => j.id === finalized.id);
      if (exists) {
        return prev.map((j) => (j.id === finalized.id ? finalized : j));
      }
      return [finalized, ...prev];
    });
    setSelectedJobId(finalized.id);
    setDraftJob(null);
    return finalized;
  }

  function markJobPaid(jobId) {
    setJobs((prev) =>
      prev.map((j) =>
        j.id === jobId ? { ...j, advancePaid: j.totalAmount, status: 'completed' } : j
      )
    );
    showToast('Marked as fully paid');
  }

  function openJobDetails(jobId) {
    setSelectedJobId(jobId);
    setScreen('details');
  }

  function openJobReview(job) {
    setDraftJob(job);
    setScreen('review');
  }

  function openInvoice(jobId) {
    if (jobId) setSelectedJobId(jobId);
    setScreen('invoice');
  }

  function logout() {
    setOnboarded(false);
    setScreen('welcome');
  }

  const activeJob = jobs.find((j) => j.id === selectedJobId) || jobs[0];

  const todayStats = jobs.reduce(
    (acc, j) => {
      const total = Number(j.totalAmount) || 0;
      const paid = Number(j.advancePaid) || 0;
      acc.earnings += total;
      acc.pending += Math.max(0, total - paid);
      if (j.status === 'completed') acc.done += 1;
      return acc;
    },
    { done: 0, pending: 0, earnings: 0 }
  );

  return (
    <AppContext.Provider
      value={{
        profile,
        updateProfile,
        jobs,
        team: INITIAL_TEAM,
        onboarded,
        setOnboarded,
        screen,
        setScreen,
        activeJob,
        selectedJobId,
        setSelectedJobId,
        draftJob,
        setDraftJob,
        liveTranscript,
        setLiveTranscript,
        saveJob,
        markJobPaid,
        openJobDetails,
        openJobReview,
        openInvoice,
        logout,
        todayStats,
        toast,
        showToast,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
