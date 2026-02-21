import { useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './lib/firebase';
import OrganizationDashboard from './pages/OrganizationDashboard';
import OrganizationLayout from './layouts/OrganizationLayout';
import { UserProfile } from '../../packages/types';

function App() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (fbUser) => {
      if (fbUser) {
        setUser({ uid: fbUser.uid, role: "organization", email: fbUser.email || "" });
      } else {
        setUser(null);
      }
      setLoading(false);
    });
    return unsub;
  }, []);

  if (loading) return <div className="flex h-screen items-center justify-center text-5xl font-bold text-emerald-600">CulturePass.au</div>;

  return user ? (
    <OrganizationLayout>
      <OrganizationDashboard />
    </OrganizationLayout>
  ) : (
    <div className="min-h-screen bg-zinc-950 text-white flex items-center justify-center">
      <div className="text-center">
        <div className="text-8xl font-black tracking-tighter mb-6">CulturePass.au</div>
        <p className="text-4xl text-emerald-400">Sydney Malayalee Platform</p>
      </div>
    </div>
  );
}

export default App;
