import React, { useState, useEffect } from 'react';
import { ArrowUpRight, MessageSquare, Menu, X, User } from 'lucide-react';

export default function Navbar({ 
  activeTab = 'landing', 
  onTabChange, 
  currentUser,
  onOpenAuth,
  onOpenChat,
  onOpenProfile
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isDarkBg, setIsDarkBg] = useState(false);

  const navTabs = [
    { id: 'landing', label: 'Home' },
    { id: 'community', label: 'Community' },
    { id: 'mentorship', label: 'Mentorship' },
    { id: 'alliances', label: 'Alliances' },
    { id: 'jobs', label: 'Jobs' },
    { id: 'events', label: 'Events' },
    { id: 'hotspot', label: 'HotSpot' },
    { id: 'about', label: 'About Us' }
  ];

  // Dynamic Background & Scroll Reaction
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 20);

      // Detect if the section underneath the navbar has a dark / blue gradient background
      try {
        const sampleX = Math.min(window.innerWidth / 2, 600);
        const sampleY = 36;
        const el = document.elementFromPoint(sampleX, sampleY);
        if (el) {
          const isDark = !!el.closest(
            '[data-nav-theme="dark"], .bg-slate-900, [style*="linear-gradient"], footer, .kwf'
          );
          setIsDarkBg(isDark);
        }
      } catch (err) {
        // Fallback gracefully
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const handleTabClick = (tabId) => {
    if (onTabChange) {
      onTabChange(tabId);
    }
    setMobileMenuOpen(false);
  };

  return (
    <>
      {/* Fixed Sticky Header that stays firmly at the top & reacts to background */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ease-in-out ${
          isDarkBg
            ? 'bg-slate-950/70 backdrop-blur-xl border-b border-white/10 shadow-lg text-white'
            : scrolled
            ? 'bg-white/80 backdrop-blur-xl border-b border-slate-200/70 shadow-[0_4px_25px_rgba(0,0,0,0.04)] text-slate-900'
            : 'bg-white/45 backdrop-blur-md border-b border-transparent text-slate-900'
        }`}
      >
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-10 py-3 sm:py-3.5 flex items-center justify-between gap-4">
          
          {/* Left: Brand Logo + Wordmark */}
          <div 
            onClick={() => handleTabClick('landing')}
            className="flex items-center gap-2.5 cursor-pointer select-none group shrink-0"
          >
            <img 
              src="/logo.svg" 
              alt="MettaMate Logo" 
              className="w-7 h-7 sm:w-8 sm:h-8 object-contain transition-transform duration-300 group-hover:scale-105"
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
            <span 
              className={`text-xl sm:text-2xl font-extrabold tracking-tight transition-colors ${
                isDarkBg 
                  ? 'text-white group-hover:text-blue-200' 
                  : 'text-slate-900 group-hover:text-slate-700'
              }`}
            >
              MettaMate<span className={isDarkBg ? 'text-blue-300 font-normal' : 'text-slate-400 font-normal'}>°</span>
            </span>
          </div>

          {/* Center: Segmented Capsule Dock (Floating Pill Tabs) */}
          <nav 
            className={`hidden md:inline-flex items-center p-1 rounded-full transition-all duration-300 ${
              isDarkBg
                ? 'bg-white/10 backdrop-blur-md border border-white/20 shadow-inner'
                : 'bg-[#f4f4f5]/90 backdrop-blur-sm border border-slate-200/60 shadow-2xs'
            }`}
          >
            {navTabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabClick(tab.id)}
                  className={`relative px-3.5 sm:px-4 lg:px-4.5 py-1.5 rounded-full text-xs sm:text-[13px] font-medium transition-all select-none whitespace-nowrap ${
                    isActive
                      ? isDarkBg
                        ? 'bg-white text-slate-900 shadow-md font-bold'
                        : 'bg-white text-slate-900 shadow-sm font-semibold'
                      : isDarkBg
                      ? 'text-white/80 hover:text-white hover:bg-white/10'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>

          {/* Right: Actions (Messages, Profile Avatar, and Solid Capsule CTA "Get the app ↗") */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            
            {/* Chat / Messages Button (on app pages) */}
            {onOpenChat && (
              <button
                onClick={onOpenChat}
                className={`relative p-2 rounded-full transition-all ${
                  isDarkBg
                    ? 'text-white/80 hover:text-white hover:bg-white/10'
                    : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
                }`}
                title="Direct Messages"
              >
                <MessageSquare size={17} />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-blue-600 ring-2 ring-white" />
              </button>
            )}

            {/* User Profile Thumbnail */}
            {currentUser && onOpenProfile && (
              <div 
                onClick={() => onOpenProfile(currentUser)}
                className="cursor-pointer relative hidden sm:block select-none"
                title={`${currentUser.firstname || 'My'} Profile`}
              >
                <img
                  src={currentUser.avatar || currentUser.photothumb1 || '/static/media/siddardha_1.jpg'}
                  alt="Profile"
                  className={`w-8 h-8 rounded-full object-cover ring-2 transition-all ${
                    isDarkBg ? 'ring-white/40 hover:ring-white' : 'ring-slate-100 hover:ring-slate-300'
                  }`}
                />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-1.5 ring-white" />
              </div>
            )}

            {/* Capsule CTA Button (Get the app ↗) */}
            <button
              onClick={() => handleTabClick('community')}
              className={`px-4.5 sm:px-5 py-2 rounded-full text-xs sm:text-[13px] font-semibold flex items-center gap-1.5 shadow-sm transition-all active:scale-95 group ${
                isDarkBg
                  ? 'bg-white hover:bg-slate-100 text-slate-900 shadow-md'
                  : 'bg-black hover:bg-slate-800 text-white'
              }`}
            >
              <span>Get the app</span>
              <ArrowUpRight size={14} className="stroke-[2.5] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>

            {/* Mobile Menu Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`md:hidden p-2 rounded-full transition-colors ${
                isDarkBg
                  ? 'text-white hover:bg-white/10'
                  : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100'
              }`}
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

        </div>

        {/* Mobile Dropdown Menu Drawer */}
        {mobileMenuOpen && (
          <div 
            className={`md:hidden px-5 pt-2 pb-5 space-y-1.5 border-b shadow-xl animate-in fade-in duration-150 ${
              isDarkBg
                ? 'bg-slate-950/95 backdrop-blur-xl border-slate-800 text-white'
                : 'bg-white/95 backdrop-blur-xl border-slate-100 text-slate-900'
            }`}
          >
            {navTabs.map((link) => {
              const isActive = activeTab === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleTabClick(link.id)}
                  className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                    isActive
                      ? isDarkBg
                        ? 'bg-white text-slate-900 shadow-xs'
                        : 'bg-slate-900 text-white shadow-xs'
                      : isDarkBg
                      ? 'text-slate-300 hover:bg-white/10 hover:text-white'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}

            {currentUser && onOpenProfile && (
              <div className={`pt-2 border-t mt-2 ${isDarkBg ? 'border-slate-800' : 'border-slate-100'}`}>
                <button
                  onClick={() => {
                    onOpenProfile(currentUser);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-2.5 px-4 py-2 rounded-xl text-sm font-semibold ${
                    isDarkBg ? 'text-slate-200 hover:bg-white/10' : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <img
                    src={currentUser.avatar || currentUser.photothumb1 || '/static/media/siddardha_1.jpg'}
                    alt="Profile"
                    className="w-6 h-6 rounded-full object-cover"
                  />
                  <span>My Profile</span>
                </button>
              </div>
            )}
          </div>
        )}
      </header>

      {/* Companion spacer for non-landing pages so fixed navbar never obscures content */}
      {activeTab !== 'landing' && (
        <div className="h-16 sm:h-[68px] w-full shrink-0" aria-hidden="true" />
      )}
    </>
  );
}
