import React, { useRef, useState } from 'react';
import { 
  Briefcase, 
  GraduationCap, 
  MapPin, 
  ArrowRight, 
  Bookmark, 
  ChevronLeft, 
  ChevronRight,
  ShieldCheck,
  Check
} from 'lucide-react';
import { BlueTick } from './BrandIcons';

function GetInTouchAction({ variant, onActivate }) {
  const [progress, setProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const sliderRef = useRef(null);
  const isAurora = variant === 'aurora';

  const getProgress = (event) => {
    const bounds = sliderRef.current?.getBoundingClientRect();
    if (!bounds) return 0;
    const thumbSize = 36;
    const travel = Math.max(1, bounds.width - thumbSize);
    return Math.min(1, Math.max(0, (event.clientX - bounds.left - thumbSize / 2) / travel));
  };

  const handlePointerUp = (event) => {
    event.stopPropagation();
    if (!isDragging) return;

    const nextProgress = getProgress(event);
    setIsDragging(false);
    if (nextProgress >= 0.82) {
      setProgress(1);
      onActivate();
    } else {
      setProgress(0);
    }
  };

  return (
    <>
      <div
        ref={sliderRef}
        className={`relative mt-4 h-11 overflow-hidden rounded-full px-1 md:hidden touch-pan-y select-none ${
          isAurora ? 'bg-white text-slate-700' : 'border border-slate-200 bg-slate-100 text-slate-500'
        }`}
        onClick={(event) => event.stopPropagation()}
      >
        <span className="absolute inset-0 flex items-center justify-center px-10 text-[10px] font-semibold tracking-wide pointer-events-none">
          {progress > 0.2 ? 'Release to open profile' : 'Slide to get in touch'}
        </span>
        <button
          type="button"
          aria-label="Slide to get in touch"
          onPointerDown={(event) => {
            event.stopPropagation();
            setIsDragging(true);
            event.currentTarget.setPointerCapture(event.pointerId);
          }}
          onPointerMove={(event) => {
            if (isDragging) setProgress(getProgress(event));
          }}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => {
            setIsDragging(false);
            setProgress(0);
          }}
          onClick={(event) => {
            event.stopPropagation();
            if (event.detail === 0) onActivate();
          }}
          className={`absolute top-1 flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-white shadow-sm ${
            isDragging ? '' : 'transition-[left] duration-150'
          }`}
          style={{ left: `calc(${progress * 100}% - ${progress * 36}px)` }}
        >
          <ArrowRight size={15} className="stroke-[2.5]" />
        </button>
      </div>

      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onActivate();
        }}
        className={`hidden md:flex w-full rounded-full px-4 py-3 items-center justify-center text-xs sm:text-sm font-semibold transition-all duration-200 active:scale-[0.98] shadow-xs hover:shadow-md cursor-pointer mt-4 ${
          isAurora ? 'bg-white hover:bg-slate-50 text-slate-900' : 'bg-slate-900 hover:bg-black text-white'
        }`}
      >
        Get in Touch
      </button>
    </>
  );
}

export default function MemberCard({ 
  member, 
  onCardClick, 
  onToggleLike, 
  onToggleConnect,
  variant = 'light' // 'light' (default) or 'aurora'
}) {
  const [currentPhotoIdx, setCurrentPhotoIdx] = useState(0);

  const photos = member.photos && member.photos.length > 0 
    ? member.photos 
    : [member.photothumb1 || member.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80'];

  const nextPhoto = (e) => {
    e.stopPropagation();
    setCurrentPhotoIdx((prev) => (prev + 1) % photos.length);
  };

  const prevPhoto = (e) => {
    e.stopPropagation();
    setCurrentPhotoIdx((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const rawFirst = member.firstname || 'Member';
  const rawLast = member.lastname || '';
  const fullName = `${rawFirst} ${rawLast}`.trim();

  const companyShort = member.companyname 
    ? member.companyname.split(' ')[0] 
    : null;

  const locationText = [member.city, member.state, member.country]
    .filter(Boolean)
    .slice(0, 2)
    .join(', ') || member.location || 'India';

  const professionText = member.profession || member.jobtitle || member.role || 'Member';
  const educationText = member.degreecollegename || member.degreecollege || member.degreelevel || null;
  const ageText = member.age ? `${member.age}y` : null;
  const openMember = () => onCardClick && onCardClick(member);

  // VARIANT B: FULL BLEED HERO CARD
  if (variant === 'aurora') {
    return (
      <div
        onClick={() => onCardClick && onCardClick(member)}
        className="group rounded-3xl p-4 sm:p-5 shadow-[0_8px_30px_rgba(0,0,0,0.12)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.2)] hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between h-full min-h-[500px] sm:min-h-[560px] select-none text-white relative overflow-hidden"
      >
        {/* Full-bleed photo background with dark gradient overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={photos[currentPhotoIdx]}
            alt={fullName}
            className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/75 to-slate-900/40" />
        </div>

        <div className="relative z-10 space-y-3.5">
          {/* Avatar on Photo */}
          <div className="relative inline-block">
            <img
              src={photos[0]}
              alt={fullName}
              className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover ring-4 ring-white/90 shadow-md bg-white transition-transform duration-300 group-hover:scale-105"
            />
            <span className={`absolute bottom-0.5 right-0.5 w-3.5 h-3.5 rounded-full ring-2 ring-white ${member.isOnline !== false ? 'bg-emerald-400' : 'bg-slate-300'}`} />
          </div>

          {/* Member Info Row */}
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <h3 className="font-bold text-white text-base sm:text-lg leading-tight truncate">
                  {fullName}
                </h3>
                <BlueTick size={14} className="shrink-0" />
                {ageText && (
                  <span className="text-xs text-white/70 font-semibold shrink-0">
                    {ageText}
                  </span>
                )}
              </div>
              <p className="text-xs text-white/90 font-medium truncate mt-1 flex items-center gap-1.5">
                <Briefcase size={12} className="text-white/60 shrink-0" />
                <span className="truncate">{professionText}</span>
              </p>
              {educationText && (
                <p className="text-[11px] text-white/75 truncate mt-0.5 flex items-center gap-1.5">
                  <GraduationCap size={12} className="text-white/60 shrink-0" />
                  <span className="truncate">{educationText}</span>
                </p>
              )}
            </div>

            {/* Glass Follow & Bookmark */}
            <div className="flex items-center gap-1.5 shrink-0 pt-0.5">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleConnect && onToggleConnect(member.memberuuid);
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold backdrop-blur-xs transition-all active:scale-95 shadow-2xs ${
                  member.connectionstatus === 'connected'
                    ? 'bg-white text-emerald-900 border border-white'
                    : 'border border-white/50 bg-white/15 hover:bg-white/25 text-white'
                }`}
              >
                {member.connectionstatus === 'connected' ? 'Connected' : 'Connect'}
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleLike && onToggleLike(member.memberuuid);
                }}
                className="w-8 h-8 rounded-full border border-white/50 bg-white/15 hover:bg-white/25 flex items-center justify-center text-white backdrop-blur-xs transition-all active:scale-95 shadow-2xs"
                title={member.likedstatus ? 'Remove from bookmarks' : 'Bookmark'}
              >
                <Bookmark size={14} className={member.likedstatus ? 'fill-white text-white' : 'text-white'} />
              </button>
            </div>
          </div>

          {/* 3-Column Metrics Row */}
          <div className="pt-3 border-t border-white/20 grid grid-cols-3 gap-1 text-center select-none">
            <div>
              <span className="text-xs sm:text-sm font-bold text-white block truncate">{ageText || '28y'}</span>
              <span className="text-[11px] text-white/75 font-medium block mt-0.5">Age</span>
            </div>

            <div>
              <span className="text-xs sm:text-sm font-bold text-white block truncate">
                {member.ismentor ? 'Mentor' : member.ismentee ? 'Mentee' : 'Member'}
              </span>
              <span className="text-[11px] text-white/75 font-medium block mt-0.5">Role</span>
            </div>

            <div>
              <span className="text-xs sm:text-sm font-bold text-white block truncate">{member.country || 'India'}</span>
              <span className="text-[11px] text-white/75 font-medium block mt-0.5">Location</span>
            </div>
          </div>
        </div>

        <div className="relative z-10">
          <GetInTouchAction variant="aurora" onActivate={openMember} />
        </div>
      </div>
    );
  }

  // VARIANT A: LIGHT CARD WITH INSET PHOTO BANNER & REAL MEMBER INFORMATION (DEFAULT)
  return (
    <div
      onClick={() => onCardClick && onCardClick(member)}
      className="group bg-white rounded-3xl p-3 sm:p-3.5 border border-slate-100 shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-[0_16px_36px_rgba(0,0,0,0.09)] hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col justify-between h-full select-none"
    >
      <div>
        {/* Top Inset Picture Banner (Displays the member's photo with carousel) */}
        <div className="rounded-2xl h-72 sm:h-80 md:h-96 w-full relative overflow-hidden bg-slate-100 select-none shadow-inner group/img">
          {/* Member's Actual Picture */}
          <img
            src={photos[currentPhotoIdx]}
            alt={fullName}
            className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
          />

          {/* Subtle Vignette Gradient at bottom for text / badge contrast */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/15 pointer-events-none" />

          {/* Top Left: Multi-photo count badge */}
          {photos.length > 1 && (
            <div className="absolute top-2.5 left-2.5 z-10">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-medium text-white/95 bg-black/40 backdrop-blur-md border border-white/20 shadow-2xs">
                <span>{currentPhotoIdx + 1}/{photos.length}</span>
              </span>
            </div>
          )}

          {/* Top Right: Mentor badge & Company tag */}
          <div className="absolute top-2.5 right-2.5 z-10 flex items-center gap-1.5">
            {member.ismentor && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-white/95 text-sky-800 shadow-2xs backdrop-blur-xs border border-white/50">
                Mentor
              </span>
            )}
            {companyShort && (
              <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-semibold bg-[#ff7f00] text-white shadow-2xs">
                {companyShort}
              </span>
            )}
          </div>

          {/* Carousel Arrows if multiple photos */}
          {photos.length > 1 && (
            <>
              <button
                onClick={prevPhoto}
                className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/40 hover:bg-black/70 backdrop-blur-xs text-white flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-opacity z-10"
                aria-label="Previous photo"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                onClick={nextPhoto}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-black/40 hover:bg-black/70 backdrop-blur-xs text-white flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-opacity z-10"
                aria-label="Next photo"
              >
                <ChevronRight size={16} />
              </button>

              {/* Carousel Pagination Dots */}
              <div className="absolute bottom-2 right-3 flex items-center gap-1 z-10">
                {photos.map((_, i) => (
                  <span
                    key={i}
                    className={`h-1.5 rounded-full transition-all duration-200 ${
                      i === currentPhotoIdx ? 'bg-white w-3.5' : 'bg-white/50 w-1.5'
                    }`}
                  />
                ))}
              </div>
            </>
          )}

          {/* Overlapping Avatar */}
          <div className="absolute -bottom-6 left-4 z-20">
            <div className="relative">
              <img
                src={photos[0]}
                alt={fullName}
                className="w-14 h-14 sm:w-16 sm:h-16 rounded-full object-cover ring-4 ring-white shadow-md bg-white transition-transform duration-300 group-hover:scale-105"
              />
              <span className={`absolute bottom-0.5 right-0.5 w-3.5 h-3.5 rounded-full ring-2 ring-white ${member.isOnline !== false ? 'bg-emerald-500' : 'bg-slate-400'}`} />
            </div>
          </div>
        </div>

        {/* Member Info Section */}
        <div className="mt-8 px-1">
          {/* Name & Action Controls */}
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <h3 className="font-bold text-slate-900 text-sm sm:text-base leading-tight truncate group-hover:text-blue-600 transition-colors">
                  {fullName}
                </h3>
                <BlueTick size={14} className="shrink-0" />
                {ageText && (
                  <span className="text-[11px] text-slate-400 font-semibold shrink-0">
                    {ageText}
                  </span>
                )}
              </div>
            </div>

            {/* Action Pills: Connect & Bookmark */}
            <div className="flex items-center gap-1.5 shrink-0 pt-0.5">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleConnect && onToggleConnect(member.memberuuid);
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all active:scale-95 shadow-2xs ${
                  member.connectionstatus === 'connected'
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                    : member.connectionstatus === 'pending'
                    ? 'bg-amber-100 text-amber-800'
                    : 'bg-slate-900 hover:bg-black text-white'
                }`}
              >
                {member.connectionstatus === 'connected' ? 'Connected' : member.connectionstatus === 'pending' ? 'Pending' : 'Connect'}
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleLike && onToggleLike(member.memberuuid);
                }}
                className="w-8 h-8 rounded-full border border-slate-200 hover:border-slate-300 flex items-center justify-center text-slate-600 hover:text-slate-900 bg-white transition-all active:scale-95 shadow-2xs"
                title={member.likedstatus ? 'Remove from bookmarks' : 'Bookmark'}
              >
                <Bookmark size={14} className={member.likedstatus ? 'fill-slate-900 text-slate-900' : 'text-slate-600'} />
              </button>
            </div>
          </div>

          {/* Actual Member Details: Profession, Education, Location */}
          <div className="mt-2.5 space-y-1 text-slate-600 text-xs font-normal">
            {/* Profession & Company */}
            <p className="flex items-center gap-1.5 truncate text-slate-700 font-medium">
              <Briefcase size={13} className="text-slate-400 shrink-0" />
              <span className="truncate">{professionText}</span>
              {companyShort && (
                <span className="text-slate-400 font-normal">at {companyShort}</span>
              )}
            </p>

            {/* Education / University */}
            {educationText && (
              <p className="flex items-center gap-1.5 truncate text-slate-500 text-[11px]">
                <GraduationCap size={13} className="text-slate-400 shrink-0" />
                <span className="truncate">{educationText}</span>
              </p>
            )}

            {/* Location */}
            <p className="flex items-center gap-1.5 truncate text-slate-400 text-[11px]">
              <MapPin size={13} className="text-slate-400 shrink-0" />
              <span className="truncate">{locationText}</span>
            </p>
          </div>
        </div>

        {/* 3-Column Real Member Metrics Row */}
        <div className="pt-3.5 mt-3.5 border-t border-slate-100/90 grid grid-cols-3 gap-1 text-center select-none">
          <div>
            <span className="text-xs sm:text-sm font-bold text-slate-900 block truncate">
              {ageText || '28y'}
            </span>
            <span className="text-[11px] text-slate-400 font-medium block mt-0.5">Age</span>
          </div>

          <div>
            <span className="text-xs sm:text-sm font-bold text-slate-900 block truncate">
              {member.ismentor ? 'Mentor' : member.ismentee ? 'Mentee' : 'Member'}
            </span>
            <span className="text-[11px] text-slate-400 font-medium block mt-0.5">Role</span>
          </div>

          <div>
            <span className="text-xs sm:text-sm font-bold text-slate-900 block truncate">
              {member.country || 'India'}
            </span>
            <span className="text-[11px] text-slate-400 font-medium block mt-0.5">Location</span>
          </div>
        </div>
      </div>

      <GetInTouchAction variant="light" onActivate={openMember} />
    </div>
  );
}
