import { AppProvider, useApp } from './context/AppContext';
import WelcomeOnboarding from './screens/WelcomeOnboarding';
import HomeDashboard from './screens/HomeDashboard';
import VoiceRecording from './screens/VoiceRecording';
import AIProcessing from './screens/AIProcessing';
import ReviewJobCard from './screens/ReviewJobCard';
import JobDetails from './screens/JobDetails';
import InvoicePreview from './screens/InvoicePreview';
import JobsHistory from './screens/JobsHistory';
import OwnerDashboard from './screens/OwnerDashboard';
import ProfileSettings from './screens/ProfileSettings';

function ScreenRouter() {
  const { screen, toast } = useApp();

  return (
    <div className="min-h-screen bg-surface text-on-surface font-body">
      {screen === 'welcome' && <WelcomeOnboarding />}
      {screen === 'home' && <HomeDashboard />}
      {screen === 'voice' && <VoiceRecording />}
      {screen === 'processing' && <AIProcessing />}
      {screen === 'review' && <ReviewJobCard />}
      {screen === 'details' && <JobDetails />}
      {screen === 'invoice' && <InvoicePreview />}
      {screen === 'jobs' && <JobsHistory />}
      {screen === 'owner' && <OwnerDashboard />}
      {screen === 'profile' && <ProfileSettings />}

      {toast && (
        <div
          role="status"
          className="fixed top-4 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-full bg-deep-navy text-on-deep-navy font-label text-label-md shadow-lg"
        >
          {toast}
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <ScreenRouter />
    </AppProvider>
  );
}
