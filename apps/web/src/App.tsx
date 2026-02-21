import { useEffect, useState } from 'react';
import { Route, Switch } from 'wouter';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './lib/firebase';
import { UserProfile } from '../../packages/types';

import DashboardLayout from './layouts/DashboardLayout'; // we'll create this next
import AdminLayout from './layouts/AdminLayout';

function App() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (fbUser) => {
      if (fbUser) {
        setUser({
          uid: fbUser.uid,
          role: "organization", // ← we'll replace with real Firestore lookup next
          email: fbUser.email || "",
        });
      } else {
        setUser(null);
      }
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  if (loading) return <div className="flex h-screen items-center justify-center bg-white">Loading CulturePass Sydney...</div>;

  return (
    <Switch>
      <Route path="/dashboard">
        {user?.role === "organization" ? <DashboardLayout user={user} /> : <div className="p-12 text-center">Access Denied — Organization only</div>}
      </Route>
      <Route path="/admin">
        {user?.role === "admin" ? <AdminLayout user={user} /> : <div className="p-12 text-center">Access Denied — Admin only</div>}
      </Route>
      <Route path="/">
        <div className="p-12 text-center">
          <h1 className="text-4xl font-bold">CulturePass</h1>
          <p className="mt-4">Official Digital Platform for Malayalee Events in Sydney</p>
        </div>
      </Route>
    </Switch>
  );
}

export default App;
