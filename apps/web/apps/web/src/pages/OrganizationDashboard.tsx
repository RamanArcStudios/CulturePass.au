import OrganizationLayout from '../layouts/OrganizationLayout';

export default function OrganizationDashboard() {
  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-12">
        <h1 className="text-5xl font-bold tracking-tight">CulturePass.au</h1>
        <p className="text-2xl text-emerald-600 mt-3">Official Platform for Malayalee Events in Sydney</p>
      </div>

      <div className="bg-white rounded-3xl p-16 border border-gray-100 text-center">
        <div className="mx-auto w-24 h-24 bg-emerald-100 rounded-2xl flex items-center justify-center text-5xl mb-8">🎉</div>
        <h2 className="text-3xl font-semibold mb-4">Welcome, Organizer</h2>
        <p className="text-xl text-gray-600 max-w-md mx-auto">Create your first Onam, Vishu or community event in seconds.</p>
        <button className="mt-10 bg-emerald-600 hover:bg-emerald-700 text-white px-10 py-4 rounded-2xl font-medium text-lg">
          + Create New Event
        </button>
      </div>
    </div>
  );
}
