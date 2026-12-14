import React, { useRef } from 'react';
import GoogleIcon from './GoogleIcon';

export default function SearchFilterBar({ 
  searchText, 
  onSearchChange, 
  onOpenFilterModal, 
  activeFiltersCount = 0,
  selectedRole = 'all',
  onRoleSelect,
  onResetFilters,
  filters = {},
  onRemoveFilter
}) {
  const inputRef = useRef(null);

  const roleOptions = [
    { id: 'all', label: 'All Members' },
    { id: 'mentor', label: 'Mentors' },
    { id: 'mentee', label: 'Mentees' }
  ];

  // Build active filter tags for quick removal
  const activeChips = [];
  if (searchText) {
    activeChips.push({
      key: 'search',
      label: `"${searchText}"`,
      onRemove: () => onSearchChange('')
    });
  }
  if (selectedRole && selectedRole !== 'all') {
    activeChips.push({
      key: 'role',
      label: `Role: ${selectedRole === 'mentor' ? 'Mentors' : 'Mentees'}`,
      onRemove: () => onRoleSelect('all')
    });
  }
  if (filters?.professions?.length > 0) {
    filters.professions.forEach((p) => {
      activeChips.push({
        key: `prof-${p}`,
        label: p,
        onRemove: () => onRemoveFilter && onRemoveFilter('professions', p)
      });
    });
  }
  if (filters?.countries?.length > 0) {
    filters.countries.forEach((c) => {
      activeChips.push({
        key: `country-${c}`,
        label: c,
        onRemove: () => onRemoveFilter && onRemoveFilter('countries', c)
      });
    });
  }
  if (filters?.gender) {
    const genderLabels = { '1': 'Male', '2': 'Female', '3': 'Non-binary' };
    activeChips.push({
      key: 'gender',
      label: genderLabels[filters.gender] || 'Gender Filter',
      onRemove: () => onRemoveFilter && onRemoveFilter('gender', '')
    });
  }
  if (filters?.companyName) {
    activeChips.push({
      key: 'company',
      label: `Company: ${filters.companyName}`,
      onRemove: () => onRemoveFilter && onRemoveFilter('companyName', '')
    });
  }
  if (filters?.degreecollege) {
    activeChips.push({
      key: 'college',
      label: `University: ${filters.degreecollege}`,
      onRemove: () => onRemoveFilter && onRemoveFilter('degreecollege', '')
    });
  }
  if (filters?.minAge || filters?.maxAge) {
    activeChips.push({
      key: 'age',
      label: `Age: ${filters.minAge || '18'} - ${filters.maxAge || '70'} yrs`,
      onRemove: () => {
        onRemoveFilter && onRemoveFilter('minAge', '');
        onRemoveFilter && onRemoveFilter('maxAge', '');
      }
    });
  }

  const hasActiveFilters = activeChips.length > 0 || activeFiltersCount > 0;

  return (
    <div className="space-y-3 mb-6">
      {/* Modern Floating Search Bar & Controls */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-2 sm:p-2.5 shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:border-slate-300/90 transition-all">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3">
          
          {/* Minimal Search Input */}
          <div className="relative flex-1 group">
            <GoogleIcon 
              name="search" 
              size={18} 
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-slate-900 transition-colors pointer-events-none" 
            />
            <input
              ref={inputRef}
              type="text"
              value={searchText}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search by name, profession, company, university, or city..."
              className="w-full pl-10 pr-10 py-2.5 text-sm bg-slate-50/70 hover:bg-slate-50 focus:bg-white border border-transparent focus:border-slate-300 rounded-xl text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-4 focus:ring-slate-100 transition-all font-normal"
            />
            {searchText && (
              <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center">
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="w-5 h-5 rounded-full bg-slate-200/80 hover:bg-slate-300 text-slate-600 flex items-center justify-center transition-colors"
                  aria-label="Clear search"
                >
                  <GoogleIcon name="close" size={13} />
                </button>
              </div>
            )}
          </div>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2 justify-between sm:justify-end">
            
            {/* Minimal Segmented Role Toggle */}
            <div className="inline-flex items-center p-1 bg-slate-100/80 rounded-xl border border-slate-200/50">
              {roleOptions.map((role) => {
                const isSelected = selectedRole === role.id;
                return (
                  <button
                    key={role.id}
                    onClick={() => onRoleSelect(role.id)}
                    className={`relative flex items-center px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
                      isSelected
                        ? 'bg-white text-slate-900 font-semibold shadow-[0_1px_3px_rgba(0,0,0,0.08)]'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
                    }`}
                  >
                    <span>{role.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Filter Modal Trigger Button */}
            <button
              onClick={onOpenFilterModal}
              className={`flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-all ${
                activeFiltersCount > 0
                  ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                  : 'bg-white text-slate-700 border-slate-200/90 hover:bg-slate-50 hover:border-slate-300'
              }`}
            >
              <GoogleIcon name="tune" size={16} />
              <span>Filters</span>
              {activeFiltersCount > 0 && (
                <span className="ml-0.5 px-1.5 py-0.2 rounded-full bg-white text-slate-900 text-[10px] font-bold">
                  {activeFiltersCount}
                </span>
              )}
            </button>

            {/* Reset All Filters Button */}
            {hasActiveFilters && (
              <button
                onClick={onResetFilters}
                title="Reset all filters"
                className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-xl border border-slate-200/80 transition-colors flex items-center justify-center"
              >
                <GoogleIcon name="refresh" size={16} />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Active Filter Chips / Badges Row (if any filter is applied) */}
      {activeChips.length > 0 && (
        <div className="flex items-center gap-1.5 flex-wrap pt-0.5 animate-in fade-in duration-150">
          <span className="text-[11px] font-medium text-slate-400 mr-1 select-none">
            Active filters:
          </span>
          {activeChips.map((chip) => (
            <span
              key={chip.key}
              className="inline-flex items-center gap-1.5 pl-2.5 pr-1.5 py-1 rounded-full text-xs font-medium bg-slate-100/90 border border-slate-200/80 text-slate-700 hover:border-slate-300 transition-colors"
            >
              <span className="truncate max-w-[180px]">{chip.label}</span>
              <button
                type="button"
                onClick={chip.onRemove}
                className="w-4 h-4 rounded-full hover:bg-slate-300/80 text-slate-400 hover:text-slate-700 flex items-center justify-center transition-colors"
              >
                <GoogleIcon name="close" size={11} />
              </button>
            </span>
          ))}
          <button
            onClick={onResetFilters}
            className="text-[11px] font-medium text-slate-500 hover:text-slate-900 underline underline-offset-2 ml-1"
          >
            Clear all
          </button>
        </div>
      )}
    </div>
  );
}
