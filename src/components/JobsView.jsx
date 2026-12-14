import React, { useState } from 'react';
import { Briefcase, MapPin, DollarSign, Clock, Building2, Search, PlusCircle, Check } from 'lucide-react';

export default function JobsView({ jobs }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [appliedJobId, setAppliedJobId] = useState(null);

  const filteredJobs = jobs.filter((j) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      j.title.toLowerCase().includes(q) ||
      j.companyname.toLowerCase().includes(q) ||
      j.location.toLowerCase().includes(q) ||
      j.category.toLowerCase().includes(q)
    );
  });

  const handleApply = (id) => {
    setAppliedJobId(id);
    setTimeout(() => {
      alert('Application submitted successfully! The recruiter will review your MettaMate profile.');
    }, 200);
  };

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <div 
        className="rounded-2xl p-6 sm:p-8 text-white relative overflow-hidden shadow-lg"
        style={{
          background: 'linear-gradient(135deg, #065f46, #059669, #0d9488)'
        }}
      >
        <div className="max-w-2xl relative z-10 space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white/20 backdrop-blur-sm text-emerald-100 border border-white/20">
            <Briefcase size={14} className="text-amber-300" />
            MettaMate Career Opportunities
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Elevate Your Career with Purpose-Driven Teams
          </h1>
          <p className="text-xs sm:text-sm text-emerald-100/90 leading-relaxed">
            Curated openings from top tech unicorns, multinational enterprises, social research organizations, and law firms actively seeking diverse talent.
          </p>

          <div className="pt-2">
            <button
              onClick={() => alert('Post a Job modal - Share opportunities with the community.')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold bg-white text-emerald-800 hover:bg-emerald-50 shadow-md transition-all"
            >
              <PlusCircle size={15} />
              <span>Post an Opportunity</span>
            </button>
          </div>
        </div>
      </div>

      {/* Search Input */}
      <div className="bg-white rounded-xl border border-slate-200 p-3 flex items-center gap-3">
        <Search size={18} className="text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search jobs by title, company, skills, or city..."
          className="flex-1 text-sm bg-transparent border-none outline-none text-slate-900 placeholder:text-slate-400"
        />
        {searchQuery && (
          <button onClick={() => setSearchQuery('')} className="text-xs font-bold text-slate-400 hover:text-slate-600">
            Clear
          </button>
        )}
      </div>

      {/* Jobs Listing */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900">
            Active Job Openings ({filteredJobs.length})
          </h3>
          <span className="text-xs text-slate-500">Verified Employers & Community Referrals</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredJobs.map((job) => {
            const isApplied = appliedJobId === job.jobuuid;
            return (
              <div
                key={job.jobuuid}
                className="bg-white rounded-xl border border-slate-200/90 p-5 shadow-xs hover:shadow-md transition-all flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div>
                      <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 mb-1.5">
                        {job.category}
                      </span>
                      <h4 className="text-base font-bold text-slate-900 leading-snug">
                        {job.title}
                      </h4>
                      <p className="text-xs font-semibold text-slate-600 flex items-center gap-1.5 mt-1">
                        <Building2 size={13} className="text-slate-400" />
                        <span>{job.companyname}</span>
                      </p>
                    </div>
                    <span className="text-[11px] text-slate-400 font-medium shrink-0">
                      {job.postedAgo}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-2 my-2">
                    {job.description}
                  </p>

                  {/* Skills tags */}
                  {job.skills && (
                    <div className="flex flex-wrap gap-1.5 my-3">
                      {job.skills.map((s, idx) => (
                        <span key={idx} className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-100 text-slate-700">
                          {s}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Compensation & Meta */}
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500 pt-2 border-t border-slate-100">
                    <span className="flex items-center gap-1 font-bold text-slate-900">
                      <DollarSign size={13} className="text-emerald-600" />
                      {job.salary}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin size={13} className="text-slate-400" />
                      {job.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={13} className="text-slate-400" />
                      {job.experience}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                  <span className="text-xs text-slate-500 font-medium">
                    Type: <strong className="text-slate-800">{job.type}</strong>
                  </span>
                  <button
                    onClick={() => handleApply(job.jobuuid)}
                    disabled={isApplied}
                    className={`px-4 py-2 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                      isApplied
                        ? 'bg-emerald-100 text-emerald-800 cursor-default'
                        : 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm shadow-emerald-600/20'
                    }`}
                  >
                    {isApplied ? (
                      <>
                        <Check size={14} /> Applied
                      </>
                    ) : (
                      <span>Apply Now</span>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

