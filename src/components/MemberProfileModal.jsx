import React, { useState } from 'react';
import {
  X,
  MapPin,
  Briefcase,
  GraduationCap,
  ShieldCheck,
  Check,
  Plus,
  MessageSquare,
  Heart,
  Share2,
  Copy,
  Globe,
  Send,
  Lock,
  ExternalLink,
  User,
  ArrowUpRight,
  Layers,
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

function DetailTile({ icon: Icon, label, value, fallback = 'Not Specified' }) {
  const displayVal = value !== undefined && value !== null && String(value).trim() !== ''
    ? String(value).trim()
    : fallback;

  const isMuted = displayVal === 'Not Specified' || displayVal === 'NA' || displayVal === 'Not provided';

  return (
    <div className="p-3 rounded-2xl bg-slate-50/80 border border-slate-100 space-y-1">
      <div className="flex items-center gap-1.5">
        {Icon && <Icon size={12} className={isMuted ? 'text-slate-400' : 'text-blue-600'} />}
        <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider truncate block">
          {label}
        </span>
      </div>
      <span className={`text-xs sm:text-[13px] font-bold block truncate ${
        isMuted ? 'text-slate-500 font-medium' : 'text-slate-900'
      }`}>
        {displayVal}
      </span>
    </div>
  );
}

export default function MemberProfileModal({
  member,
  isOpen,
  onClose,
  onToggleLike,
  onToggleConnect,
  onOpenChat
}) {
  if (!isOpen || !member) return null;

  const [copied, setCopied] = useState(false);
  const [replyText, setReplyText] = useState('');
  const [sentToast, setSentToast] = useState(false);
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'career' | 'personal' | 'social'

  const photos = [
    member.photothumb1,
    member.photothumb2,
    member.photothumb3,
    ...(Array.isArray(member.photos) ? member.photos : [])
  ].filter(Boolean);

  const displayPhotos = photos.length > 0
    ? Array.from(new Set(photos))
    : ['/static/media/pallavi_forbes.png'];

  const activePhoto = displayPhotos[activePhotoIdx] || displayPhotos[0];

  const handleCopyLink = () => {
    const url = typeof window !== 'undefined'
      ? `${window.location.origin}/member/${member.memberuuid}`
      : `https://app.mettamate.ai/member/${member.memberuuid}`;
    navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const firstName = member.firstname || 'there';
  const fullName = member.member_name || `${member.firstname || ''} ${member.lastname || ''}`.trim() || 'Community Member';
  const headlineRole = member.jobtitle || member.jobprofession || member.profession || 'Co-Founder, MettaMate';
  const jobProfession = member.jobprofession || member.profession || 'Doctor';
  const locationText = member.currentlocationname || (member.city ? `${member.city}${member.country ? `, ${member.country}` : ''}` : 'Mysuru, Karnataka, India');
  const nativeLocationText = member.nativelocationname || locationText;
  const memberTypeLabel = member.membertype || (member.ismentor ? 'Mentor' : 'Community Member');
  const displayAge = member.age || member.currentage || 31;

  const isConnected = member.connectionstatus === 'connected';
  const isPending = member.connectionstatus === 'pending';

  const displayEmail = member.emailid && member.emailid !== 'Subscription_Required' && member.emailid !== 'Connect First' && isConnected
    ? member.emailid
    : 'Connect First';

  const displayPhone = member.phonenumber && member.phonenumber !== 'Subscription_Required' && member.phonenumber !== 'Connect First' && isConnected
    ? `+(${member.phonecountrycode || '91'})-${member.phonenumber}`
    : '+(91)-Connect First';

  const socialLinks = [
    { type: 'facebook', label: 'Facebook', icon: FacebookIcon, url: formatSocialUrl(member.facebook, 'facebook') || 'https://www.facebook.com' },
    { type: 'instagram', label: 'Instagram', icon: InstagramIcon, url: formatSocialUrl(member.instagram, 'instagram') || 'https://www.instagram.com' },
    { type: 'twitter', label: 'X (Twitter)', icon: TwitterXIcon, url: formatSocialUrl(member.twitter, 'twitter') || 'https://x.com' },
    { type: 'linkedin', label: 'LinkedIn', icon: LinkedInIcon, url: formatSocialUrl(member.linkedin, 'linkedin') || 'https://www.linkedin.com' },
    { type: 'youtube', label: 'YouTube', icon: YouTubeIcon, url: formatSocialUrl(member.youtube, 'youtube') || 'https://www.youtube.com' }
  ];

  const handleSendMessage = () => {
    if (!replyText.trim()) return;
    if (onOpenChat) {
      onOpenChat(member);
      onClose();
    } else {
      setSentToast(true);
      setTimeout(() => {
        setSentToast(false);
        setReplyText('');
      }, 2500);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-150"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl sm:rounded-[32px] shadow-2xl border border-slate-200/90 w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cover Header Banner */}
        <div className="relative h-32 sm:h-40 w-full bg-gradient-to-r from-[#091325] via-[#1e3a8a] to-[#2563eb] overflow-hidden shrink-0">
          <button
            onClick={onClose}
            className="absolute top-3.5 right-3.5 z-10 p-2 rounded-full bg-black/40 text-white hover:bg-black/60 transition-colors"
            title="Close modal"
          >
            <X size={18} />
          </button>

          <div className="absolute top-3.5 left-4 flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/40 backdrop-blur-md text-white text-[11px] font-semibold border border-white/15">
              <ShieldCheck size={13} className="text-emerald-400" />
              <span>Verified Ambedkarite</span>
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-blue-500/40 text-white text-[11px] font-semibold border border-white/15 uppercase">
              <span>{memberTypeLabel}</span>
            </span>
          </div>
        </div>

        {/* Modal Scrollable Content */}
        <div className="overflow-y-auto flex-1 p-5 sm:p-7 space-y-6">

          {/* Identity & Actions Bar */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
            <div className="flex flex-col sm:flex-row sm:items-start gap-3.5 min-w-0">
              <div className="relative shrink-0 -mt-14 sm:-mt-18 z-10">
                <img
                  src={activePhoto}
                  alt={fullName}
                  className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover ring-4 ring-white shadow-lg bg-white"
                />
                <span
                  className={`absolute bottom-1 right-1 w-3.5 h-3.5 rounded-full ring-2 ring-white ${
                    member.isOnline !== false ? 'bg-emerald-500' : 'bg-slate-400'
                  }`}
                />
              </div>

              <div className="space-y-0.5 pt-1.5 sm:pt-2 min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight leading-tight">
                    {fullName}
                  </h2>
                  <BlueTick size={20} />
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                    {displayAge} yrs
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#007bff] text-white uppercase tracking-wide">
                    {memberTypeLabel}
                  </span>
                </div>
                <p className="text-xs sm:text-sm font-semibold text-slate-700">
                  {headlineRole}
                  {jobProfession && jobProfession !== headlineRole && (
                    <span className="text-blue-600 font-semibold"> · {jobProfession}</span>
                  )}
                  {member.companyname && (
                    <span className="text-slate-500 font-normal"> · {member.companyname}</span>
                  )}
                </p>
                {locationText && (
                  <div className="flex items-center gap-1 text-[11px] text-slate-500 pt-0.5">
                    <MapPin size={12} className="text-slate-400" />
                    <span>{locationText}</span>
                  </div>
                )}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="flex items-center gap-2 pt-2 sm:pt-0 shrink-0 flex-wrap">
              <button
                onClick={() => onToggleConnect && onToggleConnect(member.memberuuid)}
                className={`h-9 px-4 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 transition-all shadow-xs active:scale-95 whitespace-nowrap ${
                  isConnected
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                    : isPending
                    ? 'bg-amber-50 text-amber-700 border border-amber-200 hover:bg-amber-100'
                    : 'bg-[#2563eb] hover:bg-blue-600 text-white'
                }`}
              >
                {isConnected ? <Check size={14} className="stroke-[2.5]" /> : <Plus size={14} className="stroke-[2.5]" />}
                <span>{isConnected ? 'Connected' : isPending ? 'Pending' : 'Connect'}</span>
              </button>

              <button
                onClick={() => {
                  if (onOpenChat) onOpenChat(member);
                  onClose();
                }}
                className="h-9 px-3.5 rounded-full text-xs font-semibold bg-white hover:bg-slate-50 text-slate-800 border border-slate-300 hover:border-slate-400 inline-flex items-center gap-1.5 shadow-2xs active:scale-95 whitespace-nowrap"
              >
                <MessageSquare size={14} className="text-slate-600" />
                <span>Message</span>
              </button>

              <button
                onClick={() => onToggleLike && onToggleLike(member.memberuuid)}
                className="w-9 h-9 rounded-full bg-white hover:bg-slate-50 border border-slate-300 hover:border-slate-400 inline-flex items-center justify-center text-slate-500 hover:text-rose-500 shadow-2xs active:scale-95 shrink-0"
              >
                <Heart size={15} className={member.likedstatus ? 'fill-rose-500 text-rose-500' : 'text-slate-600'} />
              </button>

              <button
                onClick={handleCopyLink}
                className="p-2 rounded-2xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-500 hover:text-slate-900 shadow-xs"
                title="Copy profile link"
              >
                {copied ? <Check size={16} className="text-emerald-600" /> : <Copy size={16} />}
              </button>
            </div>
          </div>

          {/* Photo Strip */}
          {displayPhotos.length > 1 && (
            <div className="flex items-center gap-2 pt-1 pb-1 overflow-x-auto">
              {displayPhotos.map((url, idx) => (
                <button
                  key={idx}
                  onClick={() => setActivePhotoIdx(idx)}
                  className={`w-11 h-11 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                    activePhotoIdx === idx
                      ? 'border-[#2563eb] ring-2 ring-blue-500/20 scale-105'
                      : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={url} alt="thumbnail" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}

          {/* Tabs Bar */}
          <div className="flex items-center gap-5 border-b border-slate-100 text-xs font-semibold overflow-x-auto">
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'career', label: 'Professional & Education' },
              { id: 'personal', label: 'Personal & Lifestyle' },
              { id: 'social', label: 'Social & Contact' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-2.5 border-b-2 transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-[#2563eb] text-[#2563eb] font-bold'
                    : 'border-transparent text-slate-400 hover:text-slate-800'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content: Professional & Education */}
          {(activeTab === 'overview' || activeTab === 'career') && (
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                <Briefcase size={14} className="text-blue-600" />
                <span>Professional & Educational Details</span>
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <DetailTile icon={GraduationCap} label="Degree" value={member.degreename || member.degreelevel || 'Masters'} />
                <DetailTile icon={Landmark} label="Degree College" value={member.degreecollege || member.degreecollegename || 'Raghiv Gandhi University of health sciences'} />
                <DetailTile icon={Banknote} label="Salary" value={member.salctc || 'Not Specified'} />
                <DetailTile icon={Building2} label="Company Name" value={member.companyname || 'MettaMate'} />
                <DetailTile icon={MapPin} label="Company Location" value={member.companylocationname || 'Not Specified'} />
                <DetailTile icon={Briefcase} label="Job Profession" value={jobProfession} />
              </div>
            </div>
          )}

          {/* Tab Content: Personal, Family & Spiritual */}
          {(activeTab === 'overview' || activeTab === 'personal') && (
            <div className="space-y-5">
              {/* Personal Details */}
              <div className="space-y-2.5">
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                  <User size={14} className="text-blue-600" />
                  <span>Personal Details</span>
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  <DetailTile icon={Sun} label="Complexion" value={member.complexion || 'Wheatish'} />
                  <DetailTile icon={Scale} label="Weight" value={member.weight ? (String(member.weight).includes('kg') ? member.weight : `${member.weight} kg`) : '65 kg'} />
                  <DetailTile icon={Droplet} label="Blood Group" value={member.bloodgroup || 'O+'} />
                  <DetailTile icon={Scissors} label="Hair Color" value={member.haircolor || 'Brown'} />
                  <DetailTile icon={Eye} label="Eye Color" value={member.eyecolor || 'Black'} />
                  <DetailTile icon={Languages} label="Languages Known" value={member.languages || member.mothertongue || 'English'} />
                  <DetailTile icon={Calendar} label="Date of Birth" value={formatDob(member.dob)} />
                  <DetailTile icon={ArrowUp} label="Height" value={member.height ? `${member.height} ft` : '5.6 ft'} />
                  <DetailTile icon={Home} label="Native Location" value={nativeLocationText} />
                </div>
              </div>

              {/* Religious | Spiritual Details */}
              <div className="space-y-2.5">
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                  <Flower2 size={14} className="text-blue-600" />
                  <span>Religious | Spiritual Details</span>
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-2 gap-3">
                  <DetailTile icon={Flower2} label="Current Religion" value={member.currentreligion || 'No Religion'} />
                  <DetailTile icon={Users} label="Caste" value={member.caste || 'Not Specified'} />
                  <DetailTile icon={Flower2} label="Number of Vipassanas" value={member.noofvipassana ? member.noofvipassana.toString() : 'Not Specified'} />
                  <DetailTile icon={Flower2} label="Other Meditation" value={member.othermeditation || 'Not Specified'} />
                </div>
              </div>

              {/* Family Details */}
              <div className="space-y-2.5">
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                  <Layers size={14} className="text-blue-600" />
                  <span>Family Details</span>
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  <DetailTile icon={Home} label="Family type" value={member.familytype || 'Not Specified'} />
                  <DetailTile icon={User} label="Father" value={member.father || 'Not Specified'} />
                  <DetailTile icon={User} label="Mother" value={member.mother || 'Not Specified'} />
                  <DetailTile icon={Users} label="Number of Siblings" value={member.noofsibling !== undefined && member.noofsibling !== null && member.noofsibling !== '' && member.noofsibling !== 0 ? member.noofsibling.toString() : 'Not Specified'} />
                  <DetailTile icon={UserCheck} label="Your position in Siblings" value={member.yourposition !== undefined && member.yourposition !== null && member.yourposition !== '' && member.yourposition !== 0 ? member.yourposition.toString() : 'Not Specified'} />
                  <DetailTile icon={Dna} label="Genetic Disease" value={member.geneticdiseases || 'Not Specified'} />
                </div>
              </div>

              {/* Lifestyle Details */}
              <div className="space-y-2.5">
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                  <HeartHandshake size={14} className="text-blue-600" />
                  <span>Lifestyle Details</span>
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  <DetailTile icon={Heart} label="Diet Preferences" value={member.diet || 'Not Specified'} />
                  <DetailTile icon={Ban} label="Smoking" value={member.smokinghabit || 'NA'} />
                  <DetailTile icon={Wine} label="Drinking" value={member.drinkinghabit || 'NA'} />
                  <DetailTile icon={Dumbbell} label="Exercise Routines" value={member.exerciseroutine || 'Not Specified'} />
                  <DetailTile icon={Gamepad2} label="Games" value={member.gameList || 'Not Specified'} />
                  <DetailTile icon={Heart} label="Hobbies & Interests" value={member.hobbies || 'Not Specified'} />
                  <DetailTile icon={PawPrint} label="Pet Preferences" value={member.petpreference || 'Not Specified'} />
                </div>
              </div>
            </div>
          )}

          {/* Tab Content: Social & Contact */}
          {(activeTab === 'overview' || activeTab === 'social') && (
            <div className="space-y-5">
              {/* Contact Information (CM) */}
              <div className="space-y-2.5">
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                  <ShieldCheck size={14} className="text-emerald-600" />
                  <span>Contact Information (CM) & Social Organization</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <DetailTile icon={Lock} label="Email Address" value={displayEmail} />
                  <DetailTile icon={Lock} label="Phone Number" value={displayPhone} />
                  <DetailTile icon={Landmark} label="Social Organization" value={`Part of NGO: ${member.partofngo || 'Not Associated Yet'}`} />
                </div>
              </div>

              {/* Social Links */}
              <div className="space-y-2.5">
                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                  <Globe size={14} className="text-blue-600" />
                  <span>Social Profiles</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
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
                          <div className="p-1 rounded-xl bg-white shadow-2xs shrink-0">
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

              {/* Quick Message Box */}
              <div className="space-y-2.5 pt-2">
                <textarea
                  rows={2}
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder={`Type a note to ${firstName}...`}
                  className="w-full p-3 text-xs bg-slate-50 rounded-2xl border border-slate-200 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all resize-none"
                />
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-slate-400">
                    {sentToast ? '✓ Note sent!' : 'Send respectful message'}
                  </span>
                  <button
                    onClick={handleSendMessage}
                    disabled={!replyText.trim()}
                    className="px-4 py-1.5 rounded-xl bg-[#2563eb] hover:bg-blue-700 disabled:opacity-50 text-white text-xs font-semibold flex items-center gap-1.5 transition-all shadow-xs"
                  >
                    <span>Send</span>
                    <Send size={12} />
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
