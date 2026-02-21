import { Event } from '../types';

export default function EventCard({ event }: { event: Event }) {
  return (
    <div className="rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all bg-white group">
      <div className="relative h-56">
        <img src={event.imageUrl || "https://picsum.photos/id/1015/800/600"} className="w-full h-full object-cover group-hover:scale-105 transition-transform" alt={event.title} />
        <div className="absolute top-4 right-4 px-3 py-1 bg-white/90 backdrop-blur rounded-full text-xs font-medium">{event.category}</div>
      </div>
      <div className="p-6">
        <h3 className="font-semibold text-xl leading-tight">{event.title}</h3>
        <p className="text-gray-600 mt-2 line-clamp-2 text-sm">{event.description}</p>
        <div className="mt-6 flex justify-between items-end">
          <div>
            <div className="text-xs text-gray-500">📍 {event.venue}</div>
            <div className="text-xs text-gray-500 mt-1">🗓 {new Date(event.startDate).toLocaleDateString('en-AU')}</div>
          </div>
          <div className="text-right">
            {event.ticketTypes[0] && <div className="font-semibold text-emerald-600">AUD {event.ticketTypes[0].price}</div>}
          </div>
        </div>
      </div>
    </div>
  );
}
