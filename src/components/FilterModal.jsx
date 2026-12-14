import React, { useState } from 'react';
import { X, RotateCcw, Check, SlidersHorizontal } from 'lucide-react';

export default function FilterModal({ isOpen, onClose, filters, onApplyFilters, onResetFilters }) {
  if (!isOpen) return null;

  const [localFilters, setLocalFilters] = useState({
    professions: filters.professions || [],
    countries: filters.countries || [],
    gender: filters.gender || '',
    roleAtMetta: filters.roleAtMetta || '',
    companyName: filters.companyName || '',
    degreecollege: filters.degreecollege || '',
    minAge: filters.minAge || '',
    maxAge: filters.maxAge || ''
  });

  const availableProfessions = [
    'Software Engineer',
    'Consultant Neurologist',
    'Senior Product Designer',
    'Constitutional Lawyer',
    'VP of Engineering',
    'Lead Business Analyst',
    'Civil Servant (IAS)',
    'Machine Learning Engineer',
    'Professor of Social Sciences',
    'Partner - Corporate Tax',
    'Principal Cloud Architect',
    'Senior Scientist - Drug Discovery'
  ];

  const availableCountries = [
    'India',
    'United States',
    'United Kingdom',
    'Switzerland',
    'Germany',
    'Canada',
    'Australia'
  ];

  const toggleProfession = (prof) => {
    setLocalFilters((prev) => {
      const exists = prev.professions.includes(prof);
      return {
        ...prev,
        professions: exists
          ? prev.professions.filter((p) => p !== prof)
          : [...prev.professions, prof]
      };
    });
  };

  const toggleCountry = (country) => {
    setLocalFilters((prev) => {
      const exists = prev.countries.includes(country);
      return {
        ...prev,
        countries: exists
          ? prev.countries.filter((c) => c !== country)
          : [...prev.countries, country]
      };
    });
  };

  const handleApply = () => {
    onApplyFilters(localFilters);
    onClose();
  };

  const handleReset = () => {
    const emptyFilters = {
      professions: [],
      countries: [],
      gender: '',
      roleAtMetta: '',
      companyName: '',
      degreecollege: '',
      minAge: '',
      maxAge: ''
    };
    setLocalFilters(emptyFilters);
    onResetFilters();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-150">
      <div 
        className="bg-white rounded-2xl shadow-2xl border border-slate-200/90 w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-white">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-slate-100 text-slate-900 flex items-center justify-center">
              <SlidersHorizontal size={16} />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                Filter Community Members
              </h2>
              <p className="text-xs text-slate-400 font-normal">Refine members by role, profession, location, and education</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Filter Body */}
        <div className="px-6 py-5 overflow-y-auto space-y-6 flex-1 divide-y divide-slate-100">
          
          {/* Role at Metta */}
          <div className="pt-2 first:pt-0">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2.5">
              Role at MettaMate
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: '', label: 'All Roles' },
                { id: 'mentor', label: 'Mentor' },
                { id: 'mentee', label: 'Mentee' }
              ].map((role) => {
                const isSelected = localFilters.roleAtMetta === role.id;
                return (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => setLocalFilters({ ...localFilters, roleAtMetta: role.id })}
                    className={`py-2 px-3 rounded-xl text-xs font-medium border transition-all ${
                      isSelected
                        ? 'bg-slate-900 border-slate-900 text-white shadow-xs'
                        : 'bg-white border-slate-200/90 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {role.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Gender */}
          <div className="pt-5">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2.5">
              Gender
            </label>
            <div className="grid grid-cols-4 gap-2">
              {[
                { id: '', label: 'Any' },
                { id: '1', label: 'Male' },
                { id: '2', label: 'Female' },
                { id: '3', label: 'Other' }
              ].map((g) => {
                const isSelected = localFilters.gender === g.id;
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setLocalFilters({ ...localFilters, gender: g.id })}
                    className={`py-2 px-3 rounded-xl text-xs font-medium border transition-all ${
                      isSelected
                        ? 'bg-slate-900 border-slate-900 text-white shadow-xs'
                        : 'bg-white border-slate-200/90 text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {g.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Professions Multi-select */}
          <div className="pt-5">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2.5">
              Professions
            </label>
            <div className="flex flex-wrap gap-1.5 max-h-40 overflow-y-auto p-0.5">
              {availableProfessions.map((prof) => {
                const isSelected = localFilters.professions.includes(prof);
                return (
                  <button
                    key={prof}
                    type="button"
                    onClick={() => toggleProfession(prof)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all flex items-center gap-1.5 ${
                      isSelected
                        ? 'bg-slate-900 border-slate-900 text-white shadow-xs'
                        : 'bg-slate-50/70 border-slate-200/90 text-slate-700 hover:bg-slate-100 hover:border-slate-300'
                    }`}
                  >
                    {isSelected && <Check size={11} strokeWidth={2.5} />}
                    <span>{prof}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Countries */}
          <div className="pt-5">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2.5">
              Country
            </label>
            <div className="flex flex-wrap gap-1.5">
              {availableCountries.map((country) => {
                const isSelected = localFilters.countries.includes(country);
                return (
                  <button
                    key={country}
                    type="button"
                    onClick={() => toggleCountry(country)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all flex items-center gap-1.5 ${
                      isSelected
                        ? 'bg-slate-900 border-slate-900 text-white shadow-xs'
                        : 'bg-slate-50/70 border-slate-200/90 text-slate-700 hover:bg-slate-100 hover:border-slate-300'
                    }`}
                  >
                    {isSelected && <Check size={11} strokeWidth={2.5} />}
                    <span>{country}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Company & College inputs */}
          <div className="pt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                Company Name
              </label>
              <input
                type="text"
                value={localFilters.companyName}
                onChange={(e) => setLocalFilters({ ...localFilters, companyName: e.target.value })}
                placeholder="e.g. Google, Apollo, Deloitte"
                className="w-full px-3.5 py-2 text-xs bg-slate-50/70 border border-slate-200/90 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-400"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
                College / University
              </label>
              <input
                type="text"
                value={localFilters.degreecollege}
                onChange={(e) => setLocalFilters({ ...localFilters, degreecollege: e.target.value })}
                placeholder="e.g. IIT Bombay, Oxford, AIIMS"
                className="w-full px-3.5 py-2 text-xs bg-slate-50/70 border border-slate-200/90 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-400"
              />
            </div>
          </div>

          {/* Age Range */}
          <div className="pt-5">
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1.5">
              Age Range
            </label>
            <div className="flex items-center gap-3">
              <input
                type="number"
                min="18"
                max="80"
                value={localFilters.minAge}
                onChange={(e) => setLocalFilters({ ...localFilters, minAge: e.target.value })}
                placeholder="Min age (e.g. 24)"
                className="w-full px-3.5 py-2 text-xs bg-slate-50/70 border border-slate-200/90 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-400"
              />
              <span className="text-slate-400 text-xs font-medium">to</span>
              <input
                type="number"
                min="18"
                max="80"
                value={localFilters.maxAge}
                onChange={(e) => setLocalFilters({ ...localFilters, maxAge: e.target.value })}
                placeholder="Max age (e.g. 45)"
                className="w-full px-3.5 py-2 text-xs bg-slate-50/70 border border-slate-200/90 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900/10 focus:border-slate-400"
              />
            </div>
          </div>

        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-slate-500 hover:text-slate-900 hover:bg-slate-200/60 rounded-xl transition-colors"
          >
            <RotateCcw size={13} />
            <span>Reset All</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-200/60 rounded-xl transition-colors"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleApply}
              className="px-5 py-2 text-xs font-semibold text-white bg-slate-900 hover:bg-black rounded-xl shadow-xs transition-all flex items-center gap-1.5"
            >
              <Check size={13} strokeWidth={2.5} />
              <span>Apply Filters</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
