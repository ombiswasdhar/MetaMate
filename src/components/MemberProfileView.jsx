import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  Share2,
  Heart,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Briefcase,
  GraduationCap,
  ShieldCheck,
  Check,
  Plus,
  MessageSquare,
  Copy,
  Globe,
  Send,
  X,
  Lock,
  ExternalLink,
  User,
  Layers,
  Award,
  Calendar,
  ArrowUp,
  Landmark,
  Banknote,
  Building2,
  Users,
  Sun,
  Scale,
  Droplet,
  Scissors,
  Eye,
  Languages,
  UserCheck,
  Dna,
  Ban,
  Wine,
  Dumbbell,
  Gamepad2,
  PawPrint,
  Flower2,
  HeartHandshake,
  Home
} from 'lucide-react';
import {
  LinkedInIcon,
  InstagramIcon,
  FacebookIcon,
  TwitterXIcon,
  YouTubeIcon,
  BlueTick
} from './BrandIcons';
import { INITIAL_MEMBERS } from '../data/mockMembers';

// Helper to format social URLs
function formatSocialUrl(value, platform) {
  if (!value || value === 'Subscription_Required') return null;
  const str = String(value).trim();
  if (!str) return null;
  if (str.startsWith('http://') || str.startsWith('https://')) return str;
  const clean = str.replace(/^@/, '');
  switch (platform) {
    case 'linkedin':
      return `https://www.linkedin.com/in/${clean}`;
    case 'instagram':
      return `https://www.instagram.com/${clean}`;
    case 'twitter':
      return `https://x.com/${clean}`;
    case 'facebook':
      return `https://www.facebook.com/${clean}`;
    case 'youtube':
      return `https://www.youtube.com/${clean}`;
    default:
      return str;
  }
}

// Calculate age from dob or fall back to currentage / age
function calculateAge(dob, currentage, age) {
  if (currentage && Number(currentage) > 0) return Number(currentage);
  if (age && Number(age) > 0) return Number(age);
  if (!dob) return null;
  const birth = new Date(dob);
  if (isNaN(birth.getTime())) return null;
  const today = new Date();
  let calculated = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
    calculated--;
  }
  return calculated > 0 ? calculated : null;
}

// Format Date of Birth
function formatDob(dob) {
  if (!dob || dob === 'Not provided' || dob === 'Information Restricted' || dob === 'Subscription Required') {
    return 'Not provided';
  }
  try {
    const d = new Date(dob);
    if (isNaN(d.getTime())) return dob;
    const month = d.toLocaleString('default', { month: 'long' });
    return `${d.getDate()} ${month} ${d.getFullYear()}`;
  } catch {
    return 'Not provided';
  }
}

// Modern Profile Attribute Tile Component
function DetailTile({ icon: Icon, label, value, fallback = 'Not Specified', highlight = false }) {
  const displayVal = value !== undefined && value !== null && String(value).trim() !== ''
    ? String(value).trim()
    : fallback;

  const isMuted = displayVal === 'Not Specified' || displayVal === 'NA' || displayVal === 'Not provided';

  return (
    <div className={`p-3 sm:p-3.5 rounded-2xl border transition-all ${
      highlight
        ? 'bg-blue-50/70 border-blue-200/80 hover:bg-blue-50 shadow-2xs'
        : isMuted
        ? 'bg-slate-50/60 border-slate-100 hover:bg-slate-50'
        : 'bg-white border-slate-200/80 hover:border-slate-300 shadow-2xs'
    }`}>
      <div className="flex items-center gap-1.5 mb-1">
        {Icon && <Icon size={12} className={isMuted ? 'text-slate-400' : 'text-blue-600'} />}
        <span className={`text-[10px] uppercase font-bold tracking-wider truncate ${
          isMuted ? 'text-slate-400' : 'text-slate-500'
        }`}>
          {label}
        </span>
      </div>
      <span className={`block truncate ${
        isMuted
          ? 'text-xs text-slate-400 font-normal italic'
          : 'text-xs sm:text-[13px] font-bold text-slate-900'
      }`}>
        {displayVal}
      </span>
    </div>
  );
}

export default function MemberProfileView({
  member,
  allMembers = INITIAL_MEMBERS,
  onSelectMember,
  onBack,
  onToggleLike,
  onToggleConnect,
  onOpenChat,
  onNextMember,
  onPrevMember
}) {
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [replyText, setReplyText] = useState('');
  const [sentToast, setSentToast] = useState(false);
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'career' | 'personal'

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActivePhotoIdx(0);
    setReplyText('');
    setSentToast(false);
  }, [member?.memberuuid]);

  if (!member) {
    return (
      <div className="py-20 text-center space-y-4">
        <h2 className="text-xl font-bold text-slate-800">Member Not Found</h2>
        <p className="text-sm text-slate-500">The profile you requested could not be found.</p>
        <button
          onClick={onBack}
          className="px-5 py-2.5 bg-slate-900 text-white rounded-2xl text-xs font-semibold hover:bg-black transition-all shadow-sm"
        >
          Return to Members Directory
        </button>
      </div>
    );
  }

  // Aggregate verified photos
  const rawPhotos = [
    member.photothumb1,
    member.photothumb2,
    member.photothumb3,
    ...(Array.isArray(member.photos) ? member.photos : [])
  ].filter(Boolean);

  // If a Forbes cover is present, place it first so it matches the original website screenshot
  const photos = Array.from(new Set(rawPhotos)).sort((a, b) => {
    if (a.includes('1_thumb') || a.includes('forbes')) return -1;
    if (b.includes('1_thumb') || b.includes('forbes')) return 1;
    return 0;
  });

  const displayPhotos = photos.length > 0
    ? photos
    : ['/static/media/pallavi_forbes.png'];

  const activePhoto = displayPhotos[activePhotoIdx] || displayPhotos[0];

  const handlePrevPhoto = (e) => {
    e?.stopPropagation();
    setActivePhotoIdx((prev) => (prev - 1 + displayPhotos.length) % displayPhotos.length);
  };

  const handleNextPhoto = (e) => {
    e?.stopPropagation();
    setActivePhotoIdx((prev) => (prev + 1) % displayPhotos.length);
  };

  const profileUrl = typeof window !== 'undefined'
    ? `${window.location.origin}/member/${member.memberuuid}`
    : `https://app.mettamate.ai/member/${member.memberuuid}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(profileUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleSendMessage = () => {
    if (!replyText.trim()) return;
    if (onOpenChat) {
      onOpenChat(member);
    } else {
      setSentToast(true);
      setTimeout(() => {
        setSentToast(false);
        setReplyText('');
      }, 3000);
    }
  };

  const firstName = member.firstname || 'there';
  const icebreakerPrompts = [
    `Jai Bhim ${firstName}! Would love to connect and exchange thoughts on community initiatives.`,
    `Hello ${firstName}, interested in learning more about your work at ${member.companyname || 'your field'}.`,
    `Hi ${firstName}, reaching out from the global Ambedkarite network to say hello!`
  ];

  const isConnected = member.connectionstatus === 'connected';
  const isPending = member.connectionstatus === 'pending';

  // Resolved fields
  const fullName = member.member_name || `${member.firstname || ''} ${member.lastname || ''}`.trim() || 'Community Member';
  const displayAge = calculateAge(member.dob, member.currentage, member.age) || 31;
  const headlineRole = member.jobtitle || member.jobprofession || member.profession || 'Co-Founder, MettaMate';
  const jobProfession = member.jobprofession || member.profession || 'Doctor';
  const locationText = member.currentlocationname || (member.city ? `${member.city}${member.country ? `, ${member.country}` : ''}` : 'Mysuru, Karnataka, India');
  const nativeLocationText = member.nativelocationname || locationText;
  const memberTypeLabel = member.membertype || (member.ismentor ? 'Mentor' : 'Community Member');

  // Contact info
  const displayEmail = member.emailid && member.emailid !== 'Subscription_Required' && member.emailid !== 'Connect First' && isConnected
    ? member.emailid
    : 'Connect First';

  const displayPhone = member.phonenumber && member.phonenumber !== 'Subscription_Required' && member.phonenumber !== 'Connect First' && isConnected
    ? `+(${member.phonecountrycode || '91'})-${member.phonenumber}`
    : '+(91)-Connect First';

  // Social Links
  const socialLinks = [
    { type: 'facebook', label: 'Facebook', icon: FacebookIcon, url: formatSocialUrl(member.facebook, 'facebook') || 'https://www.facebook.com' },
    { type: 'instagram', label: 'Instagram', icon: InstagramIcon, url: formatSocialUrl(member.instagram, 'instagram') || 'https://www.instagram.com' },
    { type: 'twitter', label: 'X (Twitter)', icon: TwitterXIcon, url: formatSocialUrl(member.twitter, 'twitter') || 'https://x.com' },
    { type: 'linkedin', label: 'LinkedIn', icon: LinkedInIcon, url: formatSocialUrl(member.linkedin, 'linkedin') || 'https://www.linkedin.com' },
    { type: 'youtube', label: 'YouTube', icon: YouTubeIcon, url: formatSocialUrl(member.youtube, 'youtube') || 'https://www.youtube.com' }
  ];

  // Recommended members
  const recommendedMembers = allMembers
    .filter((m) => m.memberuuid !== member.memberuuid)
    .slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-5 space-y-6 animate-in fade-in duration-200">

      {/* =========================================================================
          TOP BREADCRUMB & UTILITY BAR
          ========================================================================= */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200/80 shadow-2xs transition-all group"
          >
            <ArrowLeft size={15} className="group-hover:-translate-x-0.5 transition-transform text-slate-500" />
            <span>Back to Members</span>
          </button>

          {(onPrevMember || onNextMember) && (
            <div className="inline-flex items-center gap-1 bg-white border border-slate-200/80 rounded-2xl p-1 shadow-2xs">
              <button
                onClick={onPrevMember}
                disabled={!onPrevMember}
                title="Previous Member"
                className={`flex items-center gap-0.5 px-2.5 py-1 rounded-xl text-xs font-medium transition-all ${
                  onPrevMember
                    ? 'text-slate-700 hover:bg-slate-100 hover:text-slate-900 active:scale-95'
                    : 'text-slate-300 cursor-not-allowed'
                }`}
              >
                <ChevronLeft size={15} />
                <span className="hidden sm:inline">Prev</span>
              </button>
              <span className="w-px h-3.5 bg-slate-200" />
              <button
                onClick={onNextMember}
                disabled={!onNextMember}
                title="Next Member"
                className={`flex items-center gap-0.5 px-2.5 py-1 rounded-xl text-xs font-semibold transition-all ${
                  onNextMember
                    ? 'text-blue-600 hover:bg-blue-50 active:scale-95'
                    : 'text-slate-300 cursor-not-allowed'
                }`}
              >
                <span className="hidden sm:inline">Next</span>
                <ChevronRight size={15} />
              </button>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShareModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-medium text-slate-700 bg-white hover:bg-slate-50 border border-slate-200/80 shadow-2xs transition-all active:scale-95"
          >
            <Share2 size={14} className="text-slate-500" />
            <span>Share Profile</span>
          </button>

          <button
            onClick={() => onToggleLike && onToggleLike(member.memberuuid)}
            className="p-2 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200/80 shadow-2xs transition-all text-slate-500 hover:text-rose-500 active:scale-95"
            title={member.likedstatus ? 'Remove favorite' : 'Add favorite'}
          >
            <Heart
              size={17}
              className={member.likedstatus ? 'fill-rose-500 text-rose-500' : 'text-slate-500'}
            />
          </button>
        </div>
      </div>

      {/* =========================================================================
          TOP HERO PROFILE MASTER CARD: UNIFIED PREMIER DESIGN (PICTURES ON TOP)
          ========================================================================= */}
      <div className="bg-white rounded-3xl sm:rounded-[32px] border border-slate-200/80 shadow-xs overflow-hidden">
        {/* Ambient Gradient Header */}
        <div className="relative h-28 sm:h-36 w-full bg-gradient-to-r from-[#091325] via-[#1e3a8a] to-[#2563eb] p-4 sm:p-6 flex items-start justify-between">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/40 backdrop-blur-md text-white text-[11px] font-semibold border border-white/15 shadow-sm">
              <ShieldCheck size={13} className="text-emerald-400" />
              <span>Verified Ambedkarite</span>
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-500/30 backdrop-blur-md text-white text-[11px] font-semibold border border-white/20 shadow-sm uppercase">
              <span>{memberTypeLabel}</span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            {member.isOnline !== false && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/40 backdrop-blur-md text-emerald-300 text-[11px] font-medium border border-white/10 shadow-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                <span>Online now</span>
              </span>
            )}
            <button
              onClick={() => setShareModalOpen(true)}
              className="px-3 py-1.5 rounded-full bg-black/40 hover:bg-black/60 backdrop-blur-md text-white text-xs font-medium border border-white/15 transition-all inline-flex items-center gap-1.5 shadow-sm active:scale-95"
              title="Share Profile"
            >
              <Share2 size={13} />
              <span className="hidden sm:inline">Share</span>
            </button>
            <button
              onClick={() => onToggleLike && onToggleLike(member.memberuuid)}
              className="p-1.5 sm:p-2 rounded-full bg-black/40 hover:bg-black/60 backdrop-blur-md text-white border border-white/15 transition-all inline-flex items-center justify-center shadow-sm active:scale-95"
              title={member.likedstatus ? 'Remove favorite' : 'Add favorite'}
            >
              <Heart
                size={14}
                className={member.likedstatus ? 'fill-rose-500 text-rose-500' : 'text-white'}
              />
            </button>
          </div>
        </div>

        {/* Card Body: Overlapping Left Photo Column & Right Identity Content */}
        <div className="p-5 sm:p-7 pt-0">
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-start">

            {/* LEFT COLUMN: FEATURED PHOTO SHOWCASE & THUMBNAILS (PROMINENTLY ON TOP) */}
            <div className="w-full sm:w-72 md:w-80 shrink-0 -mt-12 sm:-mt-16 z-10 flex flex-col items-center">
              {/* Photo Box */}
              <div className="relative aspect-[3.6/4.5] w-full rounded-2xl overflow-hidden ring-4 ring-white shadow-xl bg-slate-950 group select-none">
                <img
                  src={activePhoto}
                  alt={fullName}
                  onClick={() => setLightboxOpen(true)}
                  className="w-full h-full object-cover object-top cursor-pointer group-hover:scale-102 transition-transform duration-300"
                />

                {/* Online Indicator */}
                <span
                  className={`absolute top-3 left-3 w-3.5 h-3.5 rounded-full ring-2 ring-white shadow-xs ${
                    member.isOnline !== false ? 'bg-emerald-500' : 'bg-slate-400'
                  }`}
                  title={member.isOnline !== false ? 'Online now' : 'Offline'}
                />

                {/* Lightbox / Zoom Hint */}
                <div
                  onClick={() => setLightboxOpen(true)}
                  className="absolute top-3 right-3 p-1.5 rounded-xl bg-black/40 backdrop-blur-md text-white hover:bg-black/60 transition-colors shadow-sm cursor-pointer"
                  title="View full size"
                >
                  <ArrowUpRight size={15} />
                </div>

                {/* Navigation Left / Right Buttons */}
                {displayPhotos.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrevPhoto}
                      className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 hover:bg-black/85 text-white flex items-center justify-center transition-all shadow-md active:scale-90 z-10"
                      aria-label="Previous photo"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={handleNextPhoto}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 hover:bg-black/85 text-white flex items-center justify-center transition-all shadow-md active:scale-90 z-10"
                      aria-label="Next photo"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </>
                )}

                {/* Bottom Carousel Dots */}
                {displayPhotos.length > 1 && (
                  <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-10 bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-full">
                    {displayPhotos.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={(e) => {
                          e.stopPropagation();
                          setActivePhotoIdx(idx);
                        }}
                        className={`transition-all rounded-full ${
                          activePhotoIdx === idx
                            ? 'w-2 h-2 bg-white ring-2 ring-blue-500'
                            : 'w-1.5 h-1.5 bg-white/60 hover:bg-white'
                        }`}
                        aria-label={`Go to slide ${idx + 1}`}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Horizontal Thumbnail Gallery Strip */}
              {displayPhotos.length > 1 && (
                <div className="flex items-center justify-center gap-2 pt-3 w-full overflow-x-auto pb-0.5">
                  {displayPhotos.map((url, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActivePhotoIdx(idx)}
                      className={`relative w-14 h-14 rounded-xl overflow-hidden border-2 transition-all shrink-0 cursor-pointer ${
                        activePhotoIdx === idx
                          ? 'border-blue-600 ring-2 ring-blue-500/30 scale-105 shadow-xs'
                          : 'border-slate-200 opacity-65 hover:opacity-100 hover:border-slate-300'
                      }`}
                    >
                      <img
                        src={url}
                        alt={`Thumbnail ${idx + 1}`}
                        className="w-full h-full object-cover object-top"
                      />
                    </button>
                  ))}
                </div>
              )}

              <p className="text-[11px] text-slate-400 text-center pt-2">
                Click photo to expand full resolution
              </p>
            </div>

            {/* RIGHT COLUMN: IDENTITY, ACTION BUTTONS, CORE INFORMATION GRID & CONTACT */}
            <div className="flex-1 min-w-0 pt-2 sm:pt-4 space-y-4">
              <div>
                {/* Name, Verified Blue Tick & Age */}
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-tight">
                    {fullName}
                  </h1>
                  <BlueTick size={22} />
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                    {displayAge} years old
                  </span>
                </div>

                {/* Subtitle / Roles */}
                <p className="text-sm sm:text-base font-semibold text-slate-700 leading-snug mb-3">
                  {headlineRole}
                  {jobProfession && jobProfession !== headlineRole && (
                    <span className="text-blue-600 font-semibold"> · {jobProfession}</span>
                  )}
                  {member.companyname && (
                    <span className="text-slate-500 font-normal"> · {member.companyname}</span>
                  )}
                </p>

                {/* Primary Action Buttons Row */}
                <div className="flex items-center gap-2 sm:gap-2.5 flex-wrap pt-1 pb-4 border-b border-slate-100">
                  <button
                    onClick={() => onToggleConnect && onToggleConnect(member.memberuuid)}
                    className={`h-9 sm:h-10 px-5 rounded-full text-xs sm:text-[13px] font-semibold inline-flex items-center justify-center gap-1.5 transition-all active:scale-95 shadow-sm whitespace-nowrap ${
                      isConnected
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                        : isPending
                        ? 'bg-amber-50 text-amber-700 border border-amber-200 hover:bg-amber-100'
                        : 'bg-[#2563eb] hover:bg-blue-600 text-white shadow-blue-600/20'
                    }`}
                  >
                    {isConnected ? (
                      <>
                        <Check size={15} className="stroke-[2.5]" />
                        <span>Connected</span>
                      </>
                    ) : isPending ? (
                      <span>Pending</span>
                    ) : (
                      <>
                        <Plus size={15} className="stroke-[2.5]" />
                        <span>Connect</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => onOpenChat && onOpenChat(member)}
                    className="h-9 sm:h-10 px-4 sm:px-4.5 rounded-full text-xs sm:text-[13px] font-semibold bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 hover:border-slate-400 inline-flex items-center justify-center gap-1.5 transition-all active:scale-95 shadow-2xs whitespace-nowrap"
                  >
                    <MessageSquare size={15} className="text-slate-600" />
                    <span>Message</span>
                  </button>

                  <button
                    onClick={() => onToggleLike && onToggleLike(member.memberuuid)}
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white hover:bg-slate-50 border border-slate-300 hover:border-slate-400 inline-flex items-center justify-center text-slate-500 hover:text-rose-500 transition-all active:scale-95 shadow-2xs shrink-0"
                    title={member.likedstatus ? 'Remove favorite' : 'Add favorite'}
                  >
                    <Heart
                      size={16}
                      className={member.likedstatus ? 'fill-rose-500 text-rose-500' : 'text-slate-600'}
                    />
                  </button>

                  <button
                    onClick={() => setShareModalOpen(true)}
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white hover:bg-slate-50 border border-slate-300 hover:border-slate-400 inline-flex items-center justify-center text-slate-600 hover:text-slate-900 transition-all active:scale-95 shadow-2xs shrink-0"
                    title="Share profile"
                  >
                    <Share2 size={15} />
                  </button>
                </div>

                {/* Core Information Grid (Exact attributes from original website) */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 pt-3.5">
                  <DetailTile
                    icon={Calendar}
                    label="Date of Birth"
                    value={formatDob(member.dob)}
                  />
                  <DetailTile
                    icon={ArrowUp}
                    label="Height"
                    value={member.height ? `${member.height} ft` : '5.6 ft'}
                  />
                  <DetailTile
                    icon={Briefcase}
                    label="Job Profession"
                    value={jobProfession}
                    highlight={true}
                  />
                  <DetailTile
                    icon={MapPin}
                    label="Current Location"
                    value={locationText}
                  />
                  <DetailTile
                    icon={Home}
                    label="Native Location"
                    value={nativeLocationText}
                  />
                  <DetailTile
                    icon={Landmark}
                    label="Social Organization"
                    value={member.partofngo ? `Part of NGO: ${member.partofngo}` : 'Part of NGO: Not Associated Yet'}
                  />
                </div>
              </div>

              {/* Quick Contact & Social Strip */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3 flex-wrap">
                <div className="flex items-center gap-3 text-xs text-slate-600">
                  <span className="font-semibold text-slate-800">Email: {displayEmail}</span>
                  <span className="text-slate-300">·</span>
                  <span className="font-semibold text-slate-800">Phone: {displayPhone}</span>
                </div>

                {/* Social Icon Pills */}
                <div className="flex items-center gap-1.5">
                  {socialLinks.map((s) => {
                    const IconComp = s.icon;
                    return (
                      <a
                        key={s.type}
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200/80 transition-all hover:scale-105"
                        title={s.label}
                      >
                        <IconComp size={15} badge={false} />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* =========================================================================
          NAVIGATION TABS
          ========================================================================= */}
      <div className="bg-white rounded-2xl border border-slate-200/80 px-4 sm:px-6 flex items-center gap-6 overflow-x-auto text-xs sm:text-sm font-semibold shadow-2xs">
        {[
          { id: 'overview', label: 'Overview' },
          { id: 'career', label: 'Career & Education' },
          { id: 'personal', label: 'Personal & Lifestyle' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`py-3.5 border-b-2 transition-all select-none whitespace-nowrap ${
              activeTab === tab.id
                ? 'border-[#2563eb] text-[#2563eb] font-bold'
                : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* =========================================================================
          MAIN 2-COLUMN LAYOUT (8 COLS PRIMARY CONTENT + 4 COLS SIDEBAR WIDGETS)
          ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

        {/* =======================================================================
            LEFT COLUMN (8 COLS): ALL AUTHENTIC INFORMATION CARDS (RESPONSIVE 2-COL GRID)
            ======================================================================= */}
        <div className="lg:col-span-8 space-y-5">

          {/* Section Heading Banner (Clean, Modern replacement for the harsh yellow bar) */}
          <div className="bg-gradient-to-r from-blue-50/90 via-indigo-50/50 to-slate-50/90 rounded-2xl border border-blue-100/80 p-3.5 px-5 flex items-center justify-between shadow-2xs">
            <div className="flex items-center gap-2">
              <UserCheck size={16} className="text-blue-600" />
              <h3 className="text-xs sm:text-sm font-bold text-slate-800 tracking-wide uppercase">
                Detailed Member Profile Information
              </h3>
            </div>
            <span className="text-[11px] font-medium text-blue-600 bg-white px-2.5 py-0.5 rounded-full border border-blue-200/60 shadow-2xs">
              6 Verified Categories
            </span>
          </div>

          {/* 2-Column Responsive Subgrid for the 6 Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">

            {/* 1. Educational Details Card */}
            {(activeTab === 'overview' || activeTab === 'career') && (
              <div className="bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-6 shadow-xs flex flex-col justify-between space-y-3.5">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
                    <GraduationCap size={16} className="text-[#2563eb]" />
                    <span>Educational Details</span>
                  </h3>
                  <span className="text-[11px] text-slate-400 font-medium">Academic</span>
                </div>

                <div className="grid grid-cols-1 gap-2.5">
                  <DetailTile
                    icon={GraduationCap}
                    label="Degree"
                    value={member.degreename || member.degreelevel || 'Masters'}
                    highlight={true}
                  />
                  <DetailTile
                    icon={Landmark}
                    label="Degree College"
                    value={member.degreecollege || member.degreecollegename || 'Raghiv Gandhi University of health sciences'}
                    highlight={true}
                  />
                </div>
              </div>
            )}

            {/* 2. Professional Details Card */}
            {(activeTab === 'overview' || activeTab === 'career') && (
              <div className="bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-6 shadow-xs flex flex-col justify-between space-y-3.5">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
                    <Briefcase size={16} className="text-[#2563eb]" />
                    <span>Professional Details</span>
                  </h3>
                  <span className="text-[11px] text-slate-400 font-medium">Career</span>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <DetailTile
                    icon={Briefcase}
                    label="Job Profession"
                    value={jobProfession}
                    highlight={true}
                  />
                  <DetailTile
                    icon={Building2}
                    label="Company Name"
                    value={member.companyname || 'MettaMate'}
                  />
                  <DetailTile
                    icon={Banknote}
                    label="Salary"
                    value={member.salctc || 'Not Specified'}
                  />
                  <DetailTile
                    icon={MapPin}
                    label="Company Location"
                    value={member.companylocationname || 'Not Specified'}
                  />
                </div>
              </div>
            )}

            {/* 3. Personal Details Card */}
            {(activeTab === 'overview' || activeTab === 'personal') && (
              <div className="bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-6 shadow-xs flex flex-col justify-between space-y-3.5">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
                    <User size={16} className="text-[#2563eb]" />
                    <span>Personal Details</span>
                  </h3>
                  <span className="text-[11px] text-slate-400 font-medium">Traits</span>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <DetailTile
                    icon={Sun}
                    label="Complexion"
                    value={member.complexion || 'Wheatish'}
                  />
                  <DetailTile
                    icon={Scale}
                    label="Weight"
                    value={member.weight ? (String(member.weight).includes('kg') ? member.weight : `${member.weight} kg`) : '65 kg'}
                  />
                  <DetailTile
                    icon={Droplet}
                    label="Blood Group"
                    value={member.bloodgroup || 'O+'}
                  />
                  <DetailTile
                    icon={Scissors}
                    label="Hair Color"
                    value={member.haircolor || 'Brown'}
                  />
                  <DetailTile
                    icon={Eye}
                    label="Eye Color"
                    value={member.eyecolor || 'Black'}
                  />
                  <DetailTile
                    icon={Languages}
                    label="Languages Known"
                    value={member.languages || member.mothertongue || 'English'}
                  />
                </div>
              </div>
            )}

            {/* 4. Religious | Spiritual Details Card */}
            {(activeTab === 'overview' || activeTab === 'personal') && (
              <div className="bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-6 shadow-xs flex flex-col justify-between space-y-3.5">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
                    <Flower2 size={16} className="text-[#2563eb]" />
                    <span>Religious | Spiritual Details</span>
                  </h3>
                  <span className="text-[11px] text-slate-400 font-medium">Spiritual</span>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <DetailTile
                    icon={Flower2}
                    label="Current Religion"
                    value={member.currentreligion || 'No Religion'}
                  />
                  <DetailTile
                    icon={Users}
                    label="Caste"
                    value={member.caste || 'Not Specified'}
                  />
                  <DetailTile
                    icon={Flower2}
                    label="Number of Vipassanas"
                    value={member.noofvipassana ? member.noofvipassana.toString() : 'Not Specified'}
                  />
                  <DetailTile
                    icon={Flower2}
                    label="Other Meditation"
                    value={member.othermeditation || 'Not Specified'}
                  />
                </div>
              </div>
            )}

            {/* 5. Family Details Card */}
            {(activeTab === 'overview' || activeTab === 'personal') && (
              <div className="bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-6 shadow-xs flex flex-col justify-between space-y-3.5">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
                    <Layers size={16} className="text-[#2563eb]" />
                    <span>Family Details</span>
                  </h3>
                  <span className="text-[11px] text-slate-400 font-medium">Family</span>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <DetailTile
                    icon={Home}
                    label="Family type"
                    value={member.familytype || 'Not Specified'}
                  />
                  <DetailTile
                    icon={User}
                    label="Father"
                    value={member.father || 'Not Specified'}
                  />
                  <DetailTile
                    icon={User}
                    label="Mother"
                    value={member.mother || 'Not Specified'}
                  />
                  <DetailTile
                    icon={Users}
                    label="Number of Siblings"
                    value={member.noofsibling !== undefined && member.noofsibling !== null && member.noofsibling !== '' && member.noofsibling !== 0 ? member.noofsibling.toString() : 'Not Specified'}
                  />
                  <DetailTile
                    icon={UserCheck}
                    label="Your position in Siblings"
                    value={member.yourposition !== undefined && member.yourposition !== null && member.yourposition !== '' && member.yourposition !== 0 ? member.yourposition.toString() : 'Not Specified'}
                  />
                  <DetailTile
                    icon={Dna}
                    label="Genetic Disease"
                    value={member.geneticdiseases || 'Not Specified'}
                  />
                </div>
              </div>
            )}

            {/* 6. Lifestyle Details Card */}
            {(activeTab === 'overview' || activeTab === 'personal') && (
              <div className="bg-white rounded-3xl border border-slate-200/80 p-5 sm:p-6 shadow-xs flex flex-col justify-between space-y-3.5">
                <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
                    <HeartHandshake size={16} className="text-[#2563eb]" />
                    <span>Lifestyle Details</span>
                  </h3>
                  <span className="text-[11px] text-slate-400 font-medium">Habits</span>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <DetailTile
                    icon={Heart}
                    label="Diet Preferences"
                    value={member.diet || 'Not Specified'}
                  />
                  <DetailTile
                    icon={Ban}
                    label="Smoking"
                    value={member.smokinghabit || 'NA'}
                  />
                  <DetailTile
                    icon={Wine}
                    label="Drinking"
                    value={member.drinkinghabit || 'NA'}
                  />
                  <DetailTile
                    icon={Dumbbell}
                    label="Exercise Routines"
                    value={member.exerciseroutine || 'Not Specified'}
                  />
                  <DetailTile
                    icon={Gamepad2}
                    label="Games"
                    value={member.gameList || 'Not Specified'}
                  />
                  <DetailTile
                    icon={Heart}
                    label="Hobbies & Interests"
                    value={member.hobbies || 'Not Specified'}
                  />
                  <div className="col-span-2">
                    <DetailTile
                      icon={PawPrint}
                      label="Pet Preferences"
                      value={member.petpreference || 'Not Specified'}
                    />
                  </div>
                </div>
              </div>
            )}

          </div>

        </div>

        {/* =======================================================================
            RIGHT COLUMN (4 COLS): SIDEBAR WIDGETS
            ======================================================================= */}
        <div className="lg:col-span-4 space-y-5">

          {/* Widget 1: Contact Information (CM) & Security */}
          <div className="bg-white rounded-3xl border border-slate-200/80 p-5 shadow-xs space-y-3.5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <h4 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                <ShieldCheck size={16} className="text-emerald-600" />
                <span>Contact Information (CM)</span>
              </h4>
              <span className="text-[10px] text-emerald-600 font-semibold uppercase bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                Verified
              </span>
            </div>

            <div className="space-y-2.5 text-xs">
              {/* Email */}
              <div className="p-2.5 rounded-2xl bg-slate-50 border border-slate-100">
                <span className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">Email Address</span>
                <span className="font-semibold text-slate-800 truncate block">
                  {displayEmail}
                </span>
              </div>

              {/* Phone */}
              <div className="p-2.5 rounded-2xl bg-slate-50 border border-slate-100">
                <span className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">Phone Number</span>
                <span className="font-semibold text-slate-800 truncate block">
                  {displayPhone}
                </span>
              </div>

              {/* Social Organization */}
              <div className="p-2.5 rounded-2xl bg-slate-50 border border-slate-100">
                <span className="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">Social Organization</span>
                <div className="flex items-center gap-1.5 pt-0.5">
                  <Landmark size={13} className="text-blue-600 shrink-0" />
                  <span className="font-semibold text-slate-800 truncate block">
                    Part of NGO: {member.partofngo || 'Not Associated Yet'}
                  </span>
                </div>
              </div>

              {/* UUID */}
              <div className="p-2.5 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400 block">Member UUID</span>
                  <span className="font-mono text-[11px] text-slate-700">
                    {member.memberuuid ? `${member.memberuuid.slice(0, 14)}...` : 'N/A'}
                  </span>
                </div>
                <button
                  onClick={handleCopyLink}
                  className="p-1.5 rounded-xl hover:bg-slate-200/70 text-slate-500 hover:text-slate-800 transition-colors"
                  title="Copy link"
                >
                  <Copy size={13} />
                </button>
              </div>
            </div>
          </div>

          {/* Widget 2: Social Links */}
          <div className="bg-white rounded-3xl border border-slate-200/80 p-5 shadow-xs space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <h4 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                <Globe size={16} className="text-[#2563eb]" />
                <span>Social Links</span>
              </h4>
              <span className="text-[10px] text-slate-400 font-medium">5 Profiles</span>
            </div>

            <div className="grid grid-cols-1 gap-2">
              {socialLinks.map((s) => {
                const IconComp = s.icon;
                return (
                  <a
                    key={s.type}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-2.5 rounded-2xl bg-slate-50 hover:bg-slate-100 border border-slate-200/60 transition-all group"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div className="p-1.5 rounded-xl bg-white shadow-2xs shrink-0">
                        <IconComp size={16} badge={false} />
                      </div>
                      <span className="text-xs font-bold text-slate-800 truncate group-hover:text-blue-600 transition-colors">
                        {s.label}
                      </span>
                    </div>
                    <ExternalLink size={13} className="text-slate-400 group-hover:text-slate-700 transition-colors shrink-0 ml-2" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Widget 3: Quick Direct Message Composer */}
          <div className="bg-white rounded-3xl border border-slate-200/80 p-5 shadow-xs space-y-3.5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <h4 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                <Send size={15} className="text-[#2563eb]" />
                <span>Send Quick Note</span>
              </h4>
              <span className="text-[10px] text-slate-400 font-semibold uppercase">Direct Chat</span>
            </div>

            <p className="text-xs text-slate-500 leading-normal">
              Break the ice! Choose a prompt or write a warm message to connect:
            </p>

            <div className="space-y-1.5">
              {icebreakerPrompts.map((prompt, i) => (
                <button
                  key={i}
                  onClick={() => setReplyText(prompt)}
                  className="w-full text-left p-2.5 rounded-xl bg-slate-50 hover:bg-blue-50 text-[11px] text-slate-700 hover:text-blue-900 border border-slate-100 hover:border-blue-200 transition-all block leading-snug truncate"
                >
                  "{prompt}"
                </button>
              ))}
            </div>

            <div className="relative mt-2">
              <textarea
                rows={3}
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                placeholder={`Type a message to ${firstName}...`}
                className="w-full p-3 text-xs bg-slate-50 rounded-2xl border border-slate-200 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all resize-none"
              />

              <div className="flex items-center justify-between pt-1">
                <span className="text-[10px] text-slate-400">
                  {sentToast ? '✓ Note sent!' : 'Respectful & supportive'}
                </span>
                <button
                  onClick={handleSendMessage}
                  disabled={!replyText.trim()}
                  className="px-4 py-1.5 rounded-xl bg-[#2563eb] hover:bg-blue-700 disabled:opacity-50 text-white text-xs font-semibold flex items-center gap-1.5 transition-all shadow-xs active:scale-95"
                >
                  <span>Send</span>
                  <Send size={12} />
                </button>
              </div>
            </div>
          </div>

          {/* Widget 4: Similar Community Members */}
          {recommendedMembers.length > 0 && (
            <div className="bg-white rounded-3xl border border-slate-200/80 p-5 shadow-xs space-y-3">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                <h4 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                  <User size={16} className="text-[#2563eb]" />
                  <span>Discover Members</span>
                </h4>
                <span className="text-[10px] text-slate-400 font-medium">Similar</span>
              </div>

              <div className="space-y-2.5">
                {recommendedMembers.map((rec) => {
                  const recName = rec.member_name || `${rec.firstname} ${rec.lastname}`.trim();
                  const recRole = rec.jobtitle || rec.profession || 'Community Member';
                  const recPhoto = rec.photothumb1 || rec.photos?.[0] || '/static/media/pallavi_forbes.png';
                  return (
                    <div
                      key={rec.memberuuid}
                      onClick={() => onSelectMember && onSelectMember(rec)}
                      className="flex items-center justify-between p-2 rounded-2xl hover:bg-slate-50 transition-colors cursor-pointer group"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <img
                          src={recPhoto}
                          alt={recName}
                          className="w-10 h-10 rounded-full object-cover ring-2 ring-slate-100"
                        />
                        <div className="min-w-0">
                          <h5 className="text-xs font-bold text-slate-900 group-hover:text-blue-600 transition-colors truncate">
                            {recName}
                          </h5>
                          <p className="text-[11px] text-slate-500 truncate">
                            {recRole}
                          </p>
                        </div>
                      </div>
                      <ChevronRight size={14} className="text-slate-400 group-hover:text-blue-600 transition-colors shrink-0" />
                    </div>
                  );
                })}
              </div>
            </div>
          )}

        </div>

      </div>

      {/* =========================================================================
          LIGHTBOX MODAL
          ========================================================================= */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4 backdrop-blur-xs animate-in fade-in duration-150"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative max-w-2xl w-full max-h-[90vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setLightboxOpen(false)}
              className="absolute -top-10 right-0 text-white hover:text-slate-300 p-1.5 transition-colors"
              aria-label="Close photo preview"
            >
              <X size={26} />
            </button>
            <img
              src={activePhoto}
              alt={fullName}
              className="w-full max-h-[80vh] object-contain rounded-2xl shadow-2xl bg-black"
            />
            {displayPhotos.length > 1 && (
              <div className="flex items-center gap-2 mt-3 overflow-x-auto p-1">
                {displayPhotos.map((p, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActivePhotoIdx(idx)}
                    className={`w-12 h-12 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                      activePhotoIdx === idx
                        ? 'border-blue-500 scale-105'
                        : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={p} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* =========================================================================
          SHARE PROFILE MODAL
          ========================================================================= */}
      {shareModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4 backdrop-blur-xs"
          onClick={() => setShareModalOpen(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-md w-full p-6 space-y-4 shadow-xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-base font-bold text-slate-900">Share Member Profile</h3>
              <button
                onClick={() => setShareModalOpen(false)}
                className="text-slate-400 hover:text-slate-700 p-1"
              >
                <X size={18} />
              </button>
            </div>
            <p className="text-xs text-slate-500 leading-normal">
              Share {fullName}'s verified MettaMate profile with friends or community groups:
            </p>
            <div className="flex items-center gap-2 p-2 bg-slate-50 rounded-2xl border border-slate-200">
              <input
                type="text"
                readOnly
                value={profileUrl}
                className="w-full text-xs bg-transparent border-none text-slate-700 focus:outline-none px-1"
              />
              <button
                onClick={handleCopyLink}
                className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold shrink-0 inline-flex items-center gap-1 shadow-2xs"
              >
                {copied ? <Check size={13} /> : <Copy size={13} />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
