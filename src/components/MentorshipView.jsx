import React, { useState } from 'react';
import { GraduationCap, Award, CheckCircle2, ArrowRight, UserCheck, Search, Filter } from 'lucide-react';
import MemberCard from './MemberCard';

export default function MentorshipView({ mentors, domains, onCardClick, onToggleLike, onToggleConnect }) {
  const [selectedDomain, setSelectedDomain] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredMentors = mentors.filter((m) => {
    if (!m.ismentor) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const match = `${m.firstname} ${m.lastname}`.toLowerCase().includes(q) ||
        m.profession?.toLowerCase().includes(q) ||
        m.companyname?.toLowerCase().includes(q);
      if (!match) return false;
    }
    if (selectedDomain === 'tech') {
      return m.profession?.toLowerCase().includes('engineer') || m.profession?.toLowerCase().includes('designer') || m.profession?.toLowerCase().includes('architect');
    }
    if (selectedDomain === 'civil') {
      return m.profession?.toLowerCase().includes('ias') || m.profession?.toLowerCase().includes('civil');
    }
    if (selectedDomain === 'law') {
      return m.profession?.toLowerCase().includes('lawyer') || m.profession?.toLowerCase().includes('advocate');
    }
    if (selectedDomain === 'medical') {
      return m.profession?.toLowerCase().includes('neurologist') || m.profession?.toLowerCase().includes('doctor') || m.profession?.toLowerCase().includes('scientist');
    }
    if (selectedDomain === 'abroad') {
      return m.country !== 'India';
    }
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Mentorship Header Banner */}
      <div 
        className="rounded-2xl p-6 sm:p-8 text-white relative overflow-hidden shadow-lg"
        style={{
          background: 'linear-gradient(135deg, #1e3a8a, #2563eb, #7c3aed)'
        }}
      >
        <div className="max-w-2xl relative z-10 space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white/20 backdrop-blur-sm text-blue-100 border border-white/20">
            <Award size={14} className="text-amber-300" />
            Ambedkarite Mentorship Hub
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Learn from Proven Leaders. Pay It Forward.
          </h1>
          <p className="text-xs sm:text-sm text-blue-100/90 leading-relaxed">
            One-on-one guidance from accomplished professionals in Tech, Civil Services, Law, Healthcare, and Overseas Education.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2 text-xs">
            <div className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg backdrop-blur-xs">
              <CheckCircle2 size={16} className="text-emerald-400" />
              <span><strong>100% Free</strong> Community Mentorship</span>
            </div>
            <div className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-lg backdrop-blur-xs">
              <UserCheck size={16} className="text-emerald-400" />
              <span>Verified Experts & Scholars</span>
            </div>
          </div>
        </div>
      </div>

      {/* Domain Category Cards */}
      <div>
        <h2 className="text-sm font-bold uppercase tracking-wider text-slate-500 mb-3">
          Mentorship Tracks
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          <button
            onClick={() => setSelectedDomain('all')}
            className={`p-3.5 rounded-xl border text-left transition-all ${
              selectedDomain === 'all'
                ? 'bg-blue-50 border-blue-500 shadow-xs'
                : 'bg-white border-slate-200 hover:bg-slate-50'
            }`}
          >
            <span className="block text-xs font-bold text-slate-900">All Tracks</span>
            <span className="text-[11px] text-slate-500">{mentors.filter(m => m.ismentor).length} Mentors</span>
          </button>
          {domains.map((d) => (
            <button
              key={d.id}
              onClick={() => setSelectedDomain(d.id)}
              className={`p-3.5 rounded-xl border text-left transition-all ${
                selectedDomain === d.id
                  ? 'bg-blue-50 border-blue-500 shadow-xs'
                  : 'bg-white border-slate-200 hover:bg-slate-50'
              }`}
            >
              <span className="block text-xs font-bold text-slate-900 truncate">{d.title}</span>
              <span className="text-[11px] text-slate-500">{d.count} Mentors</span>
            </button>
          ))}
        </div>
      </div>

      {/* Search Input for Mentors */}
      <div className="bg-white rounded-xl border border-slate-200 p-3 flex items-center gap-3">
        <Search size={18} className="text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search mentors by name, company, or domain..."
          className="flex-1 text-sm bg-transparent border-none outline-none text-slate-900 placeholder:text-slate-400"
        />
        {searchQuery && (
          <button onClick={() => setSearchQuery('')} className="text-xs font-bold text-slate-400 hover:text-slate-600">
            Clear
          </button>
        )}
      </div>

      {/* Mentors Grid */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-bold text-slate-900">
            Available Mentors ({filteredMentors.length})
          </h3>
          <span className="text-xs text-slate-500">Click any mentor to view profile & request a session</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredMentors.map((mentor) => (
            <MemberCard
              key={mentor.memberuuid}
              member={mentor}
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

