import React from 'react';
import GoogleIcon from './GoogleIcon';

export default function SideNavbar({ 
  currentUser, 
  activeTab = 'community', 
  onTabChange, 
  onOpenAuth,
  onOpenChat,
  onOpenProfile
}) {
  const navItems = [
    { id: 'landing', title: 'Home', iconName: 'home' },
    { id: 'community', title: 'Community Members', iconName: 'group' },
    { id: 'alliances', title: 'Alliance Seeker (Matrimony)', iconName: 'favorite' },
    { id: 'mentorship', title: 'Mentorship Program', iconName: 'school' },
    { id: 'jobs', title: 'Jobs & Careers', iconName: 'work' },
    { id: 'events', title: 'Events & Summits', iconName: 'calendar_month' },
    { id: 'hotspot', title: 'HotSpot Discussions', iconName: 'local_fire_department' },
    { id: 'messages', title: 'Direct Messages', iconName: 'chat', badge: 2, isAction: true, onClick: onOpenChat },
    { id: 'about', title: 'About MettaMate', iconName: 'explore' }
  ];

  return (
    <aside 
      className="fixed left-0 top-0 bottom-0 w-14 sm:w-16 bg-[#091325] border-r border-slate-800/80 z-40 flex flex-col justify-between py-3 select-none"
      aria-label="Sidebar Navigation"
    >
      <div className="flex flex-col items-center w-full">
        {/* Top: MettaMate Logo with Hover Pop-up Name */}
        <div className="flex flex-col items-center w-full px-2 pb-3 mb-2 border-b border-slate-800/80">
          <div className="relative group flex items-center justify-center w-full">
            <button
              type="button"
              onClick={() => {
                onTabChange('landing');
                window.history.pushState({}, '', '/');
              }}
              className="flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white shadow-xs hover:bg-slate-50 hover:shadow-md active:scale-95 transition-all select-none focus:outline-none"
              aria-label="MettaMate Home"
            >
              <img
                src="/logo.svg"
                alt="MettaMate Logo"
                className="w-7 h-7 sm:w-8 sm:h-8 object-contain transition-transform duration-500 ease-in-out group-hover:rotate-[360deg]"
                onError={(e) => {
                  e.target.style.display = 'none';
                  if (e.target.nextSibling) {
                    e.target.nextSibling.style.display = 'flex';
                  }
                }}
              />
              <div 
                style={{ display: 'none' }} 
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-blue-600 items-center justify-center text-white font-black text-xs shadow-xs transition-transform duration-500 ease-in-out group-hover:rotate-[360deg]"
              >
                MM
              </div>
            </button>

            {/* Name Pops Up To The Right on Hover - Clean Light Box without Movement and without pointy notch */}
            <div 
              role="tooltip"
              className="absolute left-full ml-2.5 px-3 py-1.5 rounded-xl bg-white text-slate-900 border border-slate-200/90 shadow-[0_4px_16px_rgba(0,0,0,0.08)] text-xs font-semibold whitespace-nowrap pointer-events-none opacity-0 group-hover:opacity-100 -translate-x-1.5 group-hover:translate-x-0 transition-all duration-200 ease-out z-50 flex items-center"
            >
              <span className="font-bold text-sm tracking-tight text-slate-900 leading-none">
                Metta<span className="text-[#ff7f00]">Mate</span>
              </span>
            </div>
          </div>
        </div>

        {/* Navigation Icons List */}
        <nav className="flex flex-col items-center gap-1.5 w-full px-2 overflow-y-auto no-scrollbar">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;

            return (
              <div key={item.id} className="relative group flex items-center justify-center w-full">
                <button
                  type="button"
                  onClick={() => {
                    if (item.isAction && item.onClick) {
                      item.onClick();
                    } else {
                      onTabChange(item.id);
                    }
                  }}
                  className={`relative w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center transition-all duration-150 ${
                    isActive
                      ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-md shadow-blue-600/30'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/70'
                  }`}
                  aria-label={item.title}
                >
                  <GoogleIcon 
                    name={item.iconName} 
                    size={22} 
                    filled={isActive} 
                    weight={isActive ? 450 : 350} 
                  />
                  
                  {/* Optional Badge (e.g. Unread Messages) */}
                  {item.badge && (
                    <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-rose-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center ring-2 ring-[#091325] shadow-xs">
                      {item.badge}
                    </span>
                  )}
                </button>

                {/* Modern Hover Tooltip - Clean Light theme */}
                <div 
                  role="tooltip"
                  className="absolute left-full ml-2.5 px-3 py-1.5 rounded-xl bg-white text-slate-800 border border-slate-200/90 shadow-[0_4px_16px_rgba(0,0,0,0.08)] text-xs font-medium whitespace-nowrap pointer-events-none opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all duration-150 z-50 flex items-center"
                >
                  <span className="relative z-10">{item.title}</span>
                </div>
              </div>
            );
          })}
        </nav>
      </div>

      {/* Bottom Profile / Auth Icon */}
      <div className="flex flex-col items-center w-full px-2 pt-2 border-t border-slate-800/80">
        <div className="relative group flex items-center justify-center w-full">
          {currentUser ? (
            <button
              type="button"
              onClick={() => {
                if (onOpenProfile) {
                  onOpenProfile();
                } else {
                  onTabChange('profile');
                }
              }}
              className={`relative w-10 h-10 sm:w-11 sm:h-11 rounded-xl overflow-hidden ring-2 transition-all flex items-center justify-center bg-slate-800 focus:outline-none ${
                activeTab === 'profile'
                  ? 'ring-blue-500 shadow-md shadow-blue-500/30'
                  : 'ring-slate-700 hover:ring-blue-400 active:scale-95'
              }`}
              aria-label="User Account Profile"
            >
              <img
                src={currentUser.avatar || currentUser.photothumb1 || currentUser.profilepicture || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'}
                alt={currentUser.firstname}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.style.display = 'none';
                  if (e.target.nextSibling) {
                    e.target.nextSibling.style.display = 'flex';
                  }
                }}
              />
              <div 
                style={{ display: 'none' }} 
                className="w-full h-full bg-blue-600 text-white font-bold text-xs items-center justify-center"
              >
                {currentUser.firstname ? currentUser.firstname.charAt(0) : 'U'}
              </div>
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full ring-2 ring-[#091325]"></span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800/70 transition-all focus:outline-none"
              aria-label="Sign In"
            >
              <GoogleIcon name="login" size={22} weight={350} />
            </button>
          )}

          {/* Hover Tooltip for Profile / Login */}
          <div 
            role="tooltip"
            className="absolute left-full ml-2.5 px-3 py-1.5 rounded-xl bg-white text-slate-800 border border-slate-200/90 shadow-[0_4px_16px_rgba(0,0,0,0.08)] text-xs font-medium whitespace-nowrap pointer-events-none opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all duration-150 z-50 flex items-center"
          >
            <span className="relative z-10 font-semibold text-slate-900">
              {currentUser ? `${currentUser.firstname} (Profile)` : 'Sign In'}
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}
