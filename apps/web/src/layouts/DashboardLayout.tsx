import { UserProfile } from '@packages/types';

const DashboardLayout = ({ user }: { user: UserProfile }) => (
  <div className="p-12">
    <h1 className="text-2xl font-bold">Dashboard</h1>
    <p>Welcome, {user.email}</p>
  </div>
);

export default DashboardLayout;
