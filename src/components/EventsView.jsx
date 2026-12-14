import React, { useState } from 'react';
import { Calendar, MapPin, Clock, Users, Check, Ticket, X } from 'lucide-react';

export default function EventsView({ events }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [rsvpModalEvent, setRsvpModalEvent] = useState(null);
  const [registeredEvents, setRegisteredEvents] = useState({});

  const filteredEvents = events.filter((e) => {
    if (selectedCategory === 'all') return true;
    return e.category.toLowerCase().includes(selectedCategory.toLowerCase());
  });

  const handleRegister = (e) => {
    e.preventDefault();
    setRegisteredEvents({ ...registeredEvents, [rsvpModalEvent.eventuuid]: true });
    alert(`Registration Confirmed for "${rsvpModalEvent.title}"! We have sent the confirmation pass to your email.`);
    setRsvpModalEvent(null);
  };

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div 
        className="rounded-2xl p-6 sm:p-8 text-white relative overflow-hidden shadow-lg"
        style={{
          background: 'linear-gradient(135deg, #b45309, #d97706, #f59e0b)'
        }}
      >
        <div className="max-w-2xl relative z-10 space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white/20 backdrop-blur-sm text-amber-100 border border-white/20">
            <Calendar size={14} className="text-white" />
            MettaMate Events & Summits
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Connect at Global Summits, Webinars & Workshops
          </h1>
          <p className="text-xs sm:text-sm text-amber-100/90 leading-relaxed">
            Participate in prestigious conferences, higher education scholarship bootcamps, startup investor pitch sessions, and cultural commemoration meetups.
          </p>
        </div>
      </div>

      {/* Categories Toggle */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {[
          { id: 'all', label: 'All Events' },
          { id: 'summit', label: 'Conferences & Summits' },
          { id: 'scholarship', label: 'Scholarships & Education' },
          { id: 'business', label: 'Networking & Business' }
        ].map((c) => (
          <button
            key={c.id}
            onClick={() => setSelectedCategory(c.id)}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
              selectedCategory === c.id
                ? 'bg-amber-600 text-white shadow-xs'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredEvents.map((evt) => {
          const isRegistered = registeredEvents[evt.eventuuid];
          return (
            <div
              key={evt.eventuuid}
              className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                <div className="h-44 w-full bg-gradient-to-tr from-slate-900 to-indigo-900 relative p-5 flex flex-col justify-between text-white">
                  <div className="flex items-center justify-between">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-white/20 backdrop-blur-sm text-amber-200 border border-white/20">
                      {evt.category}
                    </span>
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500 text-slate-900">
                      {evt.seatsLeft} Seats Left
                    </span>
                  </div>

                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                      {evt.date}
                    </span>
                    <h4 className="text-base font-bold text-white leading-snug line-clamp-2 mt-1">
                      {evt.title}
                    </h4>
                  </div>
                </div>

                <div className="p-5 space-y-3">
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                    {evt.description}
                  </p>

                  <div className="space-y-1.5 text-xs text-slate-500 pt-2 border-t border-slate-100">
                    <div className="flex items-center gap-2">
                      <Clock size={13} className="text-slate-400" />
                      <span>{evt.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin size={13} className="text-slate-400" />
                      <span className="truncate">{evt.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users size={13} className="text-slate-400" />
                      <span>{evt.attendees}+ Registered Members</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-5 pt-0">
                <button
                  onClick={() => setRsvpModalEvent(evt)}
                  disabled={isRegistered}
                  className={`w-full py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                    isRegistered
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : 'bg-amber-600 text-white hover:bg-amber-700 shadow-sm shadow-amber-600/20'
                  }`}
                >
                  {isRegistered ? (
                    <>
                      <Check size={14} /> Registered & Pass Confirmed
                    </>
                  ) : (
                    <>
                      <Ticket size={14} /> Register / RSVP Free
                    </>
                  )}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* RSVP Modal */}
      {rsvpModalEvent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-md p-6 space-y-4 animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">
                Confirm RSVP & Ticket
              </h3>
              <button onClick={() => setRsvpModalEvent(null)} className="text-slate-400 hover:text-slate-600">
                <X size={18} />
              </button>
            </div>

            <div className="space-y-1">
              <span className="text-[11px] font-bold text-amber-600 uppercase">
                {rsvpModalEvent.category}
              </span>
              <h4 className="text-sm font-bold text-slate-900">{rsvpModalEvent.title}</h4>
              <p className="text-xs text-slate-500">{rsvpModalEvent.date} • {rsvpModalEvent.time}</p>
            </div>

            <form onSubmit={handleRegister} className="space-y-3 pt-2">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Full Name</label>
                <input
                  type="text"
                  defaultValue="Dr. Siddharth Kamble"
                  required
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Email Address</label>
                <input
                  type="email"
                  defaultValue="siddharth.kamble@mettamate.ai"
                  required
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Phone / WhatsApp</label>
                <input
                  type="tel"
                  defaultValue="+91 9823012345"
                  required
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-900"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setRsvpModalEvent(null)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold text-white bg-amber-600 hover:bg-amber-700 rounded-lg shadow-sm"
                >
                  Confirm Free Pass
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

