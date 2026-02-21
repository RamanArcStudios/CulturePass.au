import { UserProfile } from '@packages/types';

const AdminLayout = ({ user }: { user: UserProfile }) => (
  <div className="p-12">
    <h1 className="text-2xl font-bold">Admin</h1>
    <p>Welcome, {user.email}</p>
  </div>
);

export default AdminLayout;
