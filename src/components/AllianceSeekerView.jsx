import React, { useState } from 'react';
import { Heart, Search, Filter, ShieldCheck, Lock, MapPin, GraduationCap, Briefcase, UserCheck } from 'lucide-react';
import MemberCard from './MemberCard';

export default function AllianceSeekerView({ members, onCardClick, onToggleLike, onToggleConnect }) {
  const [genderFilter, setGenderFilter] = useState('all'); // 'all', '1' (Male), '2' (Female)
  const [searchQuery, setSearchQuery] = useState('');
  const [maxAge, setMaxAge] = useState('');

  const filteredSeekers = members.filter((m) => {
    if (genderFilter !== 'all' && String(m.gender) !== String(genderFilter)) {
      return false;
    }
    if (maxAge && m.age > Number(maxAge)) {
      return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const match = `${m.firstname} ${m.lastname}`.toLowerCase().includes(q) ||
        m.profession?.toLowerCase().includes(q) ||
        m.city?.toLowerCase().includes(q) ||
        m.country?.toLowerCase().includes(q) ||
        m.degreecollegename?.toLowerCase().includes(q);
      if (!match) return false;
    }
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Matrimony Header Banner */}
      <div 
        className="rounded-2xl p-6 sm:p-8 text-white relative overflow-hidden shadow-lg"
        style={{
          background: 'linear-gradient(135deg, #be123c, #e11d48, #fb7185)'
        }}
      >
        <div className="max-w-2xl relative z-10 space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white/20 backdrop-blur-sm text-rose-100 border border-white/20">
            <Heart size={14} className="text-white fill-white" />
            MettaMate Alliance Seekers
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Find Your Life Partner with Shared Values
          </h1>
          <p className="text-xs sm:text-sm text-rose-100/90 leading-relaxed">
            A dignified, progressive matrimonial platform for Ambedkarites. Connect with educated, verified individuals who believe in equality, mutual respect, and Babasaheb's vision.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2 text-xs">
            <div className="flex items-center gap-1.5 bg-white/15 px-3 py-1.5 rounded-lg backdrop-blur-xs">
              <ShieldCheck size={15} />
              <span>100% Verified Identity & Education</span>
            </div>
            <div className="flex items-center gap-1.5 bg-white/15 px-3 py-1.5 rounded-lg backdrop-blur-xs">
              <Lock size={15} />
              <span>Confidential & Safe Communication</span>
            </div>
          </div>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-3 shadow-xs">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, profession, city, education..."
              className="w-full pl-9 pr-4 py-2 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500"
            />
          </div>

          {/* Gender Filter Toggle */}
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg">
            {[
              { id: 'all', label: 'All Seekers' },
              { id: '2', label: 'Brides (Female)' },
              { id: '1', label: 'Grooms (Male)' }
            ].map((g) => (
              <button
                key={g.id}
                onClick={() => setGenderFilter(g.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all ${
                  genderFilter === g.id
                    ? 'bg-white text-rose-600 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {g.label}
              </button>
            ))}
          </div>

          {/* Age Cap Filter */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500 font-semibold">Max Age:</span>
            <select
              value={maxAge}
              onChange={(e) => setMaxAge(e.target.value)}
              className="px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg text-slate-800 font-semibold focus:outline-none"
            >
              <option value="">Any Age</option>
              <option value="28">Under 28</option>
              <option value="32">Under 32</option>
              <option value="36">Under 36</option>
              <option value="42">Under 42</option>
            </select>
          </div>
        </div>
      </div>

      {/* Grid of Seekers */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-bold text-slate-900">
            Verified Profiles ({filteredSeekers.length})
          </h3>
          <span className="text-xs text-slate-500">Click any card to view complete horoscope-free bio & photos</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredSeekers.map((seeker) => (
            <MemberCard
              key={seeker.memberuuid}
              member={seeker}
              onCardClick={onCardClick}
              onToggleLike={onToggleLike}
              onToggleConnect={onToggleConnect}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

