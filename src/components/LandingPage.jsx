import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'framer-motion';
import { 
  ArrowRight, 
  ArrowUpRight,
  ChevronRight, 
  MessageSquare, 
  Check, 
  ThumbsUp, 
  Heart, 
  Megaphone, 
  Lightbulb, 
  GraduationCap, 
  Users, 
  Briefcase, 
  Calendar, 
  ShieldCheck, 
  Globe, 
  Award, 
  Lock, 
  CheckCircle2,
  UserCheck,
  Compass,
  Menu,
  X
} from 'lucide-react';
import Footer from './Footer';
import MemberCard from './MemberCard';
import Navbar from './Navbar';

export default function LandingPage({ onNavigate, onOpenAuth }) {
  const [activeMockTab, setActiveMockTab] = useState('community');
  const [activeNavTab, setActiveNavTab] = useState('alliances');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Section references for scroll-linked parallax tracking
  const heroRef = useRef(null);
  const s2Ref = useRef(null);
  const s3Ref = useRef(null);
  const s4Ref = useRef(null);
  const s5Ref = useRef(null);

  // Page-level scroll for ambient background floating orbs
  const { scrollY } = useScroll();
  const yOrb1 = useTransform(scrollY, [0, 1600], [0, 320]);
  const yOrb2 = useTransform(scrollY, [600, 2600], [0, -280]);

  // HERO SECTION PARALLAX
  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  const smoothHero = useSpring(heroProgress, { stiffness: 90, damping: 25, restDelta: 0.001 });

  // Hero Layer 1: Background Ambient Glow
  const yGlow = useTransform(smoothHero, [0, 1], [0, 240]);
  const scaleGlow = useTransform(smoothHero, [0, 1], [1, 1.25]);
  const opacityGlow = useTransform(smoothHero, [0, 0.85], [0.65, 0]);

  // Hero Layer 2: Multi-Track Concentric Rings
  const yRings = useTransform(smoothHero, [0, 1], [0, 130]);
  const scaleRings = useTransform(smoothHero, [0, 1], [1, 1.15]);
  const opacityRings = useTransform(smoothHero, [0, 0.85], [1, 0.1]);

  // Hero Layer 3: Multi-Depth Satellite Constellations
  // Tier 1: Outer / Foreground (Fastest parallax + outward horizontal drift)
  const yTier1 = useTransform(smoothHero, [0, 1], [0, 230]);
  const xTier1L = useTransform(smoothHero, [0, 1], [0, -60]);
  const xTier1R = useTransform(smoothHero, [0, 1], [0, 60]);
  const opacityTier1 = useTransform(smoothHero, [0, 0.75], [1, 0]);

  // Tier 2: Midground (Moderate parallax drift)
  const yTier2 = useTransform(smoothHero, [0, 1], [0, 150]);
  const xTier2L = useTransform(smoothHero, [0, 1], [0, -30]);
  const xTier2R = useTransform(smoothHero, [0, 1], [0, 30]);
  const opacityTier2 = useTransform(smoothHero, [0, 0.8], [1, 0]);

  // Tier 3: Inner / Core (Subtle anchor drift)
  const yTier3 = useTransform(smoothHero, [0, 1], [0, 80]);
  const opacityTier3 = useTransform(smoothHero, [0, 0.85], [1, 0.05]);

  // Hero Layer 4: Central Typography & CTAs
  const yHeroContent = useTransform(smoothHero, [0, 1], [0, 90]);
  const opacityHeroContent = useTransform(smoothHero, [0, 0.65], [1, 0]);
  const scaleHeroContent = useTransform(smoothHero, [0, 1], [1, 0.94]);

  // SECTION 2 PARALLAX
  const { scrollYProgress: s2Progress } = useScroll({
    target: s2Ref,
    offset: ["start end", "end start"]
  });
  const smoothS2 = useSpring(s2Progress, { stiffness: 90, damping: 25, restDelta: 0.001 });
  const yS2Header = useTransform(smoothS2, [0, 0.4], [50, 0]);
  const opacityS2Header = useTransform(smoothS2, [0, 0.35], [0.3, 1]);
  const yS2Card = useTransform(smoothS2, [0, 0.5], [80, 0]);
  const scaleS2Card = useTransform(smoothS2, [0, 0.45], [0.96, 1]);

  // SECTION 3 PARALLAX
  const { scrollYProgress: s3Progress } = useScroll({
    target: s3Ref,
    offset: ["start end", "end start"]
  });
  const smoothS3 = useSpring(s3Progress, { stiffness: 90, damping: 25, restDelta: 0.001 });
  const yS3Header = useTransform(smoothS3, [0, 0.35], [40, 0]);
  const yCol1 = useTransform(smoothS3, [0.1, 0.9], [40, -30]);
  const yCol2 = useTransform(smoothS3, [0.1, 0.9], [80, -60]);
  const yCol3 = useTransform(smoothS3, [0.1, 0.9], [30, -20]);

  // SECTION 4 PARALLAX
  const { scrollYProgress: s4Progress } = useScroll({
    target: s4Ref,
    offset: ["start end", "end start"]
  });
  const smoothS4 = useSpring(s4Progress, { stiffness: 90, damping: 25, restDelta: 0.001 });
  const yStats = useTransform(smoothS4, [0, 0.4], [50, 0]);
  const opacityStats = useTransform(smoothS4, [0, 0.35], [0.3, 1]);

  // SECTION 5 PARALLAX
  const { scrollYProgress: s5Progress } = useScroll({
    target: s5Ref,
    offset: ["start end", "end start"]
  });
  const smoothS5 = useSpring(s5Progress, { stiffness: 90, damping: 25, restDelta: 0.001 });
  const ySafeCard = useTransform(smoothS5, [0, 0.45], [60, 0]);
  const scaleSafeCard = useTransform(smoothS5, [0, 0.4], [0.96, 1]);

  // Original MettaMate Pillars & Social Solutions
  const pillars = [
    {
      id: 'community',
      title: 'Trusted Community Network',
      subtitle: 'Connect & Unify',
      description: 'MettaMate is a trusted connected network. Each element of the network is verified and known using recommendations only.',
      icon: Users,
      badge: '1,899+ Trusted Members',
      color: 'from-blue-600 to-indigo-600',
      actionText: 'Explore Community',
      colIndex: 0
    },
    {
      id: 'mentorship',
      title: 'Transform Your Career',
      subtitle: 'Mentorship From Professionals',
      description: 'One-on-one mentorship from seasoned Ambedkarite professionals, scientists at Oxford, civil servants, and tech leaders.',
      icon: GraduationCap,
      badge: '500+ Active Mentors',
      color: 'from-purple-600 to-indigo-600',
      actionText: 'Find a Mentor',
      colIndex: 1
    },
    {
      id: 'alliances',
      title: 'Alliance Seekers (Matrimony)',
      subtitle: 'Find Your Life Partner',
      description: 'A dignified, progressive platform for building strong relationships based on equality, mutual respect, and shared values.',
      icon: Heart,
      badge: '1,416+ Verified Seekers',
      color: 'from-rose-500 to-pink-600',
      actionText: 'Find Life Partner',
      colIndex: 2
    },
    {
      id: 'jobs',
      title: 'Jobs & Economic Growth',
      subtitle: 'Professional Opportunities',
      description: 'Verified job openings, corporate referrals, and career advancement across global tech, law, and research institutions.',
      icon: Briefcase,
      badge: 'Curated Openings',
      color: 'from-emerald-600 to-teal-600',
      actionText: 'Discover Jobs',
      colIndex: 0
    },
    {
      id: 'events',
      title: 'Global Events & Summits',
      subtitle: 'Conferences & Meetups',
      description: 'Discover international Ambedkar Jayanti conventions, scholarship bootcamps, academic symposiums, and local meetups.',
      icon: Calendar,
      badge: '52+ Global Chapters',
      color: 'from-amber-500 to-orange-600',
      actionText: 'Explore Events',
      colIndex: 1
    }
  ];

  // Authentic statistics from original MettaMate platform counter
  const stats = [
    { label: 'Trusted Ambedkarites', value: '1,899+' },
    { label: 'Alliance Seekers', value: '1,416+' },
    { label: 'Community Members', value: '12,500+' },
    { label: 'Global Chapters', value: '52+' }
  ];

  // Original MettaMate tab preview data
  const mockTabContent = {
    community: [
      {
        id: 1,
        name: 'Dr. Pallavi G. K.',
        avatar: '/static/media/dr_pallavi_g_k_1.jpg',
        role: 'Doctor & Healthcare Co-Founder',
        location: 'Bellevue, WA, USA',
        tag: 'Verified Leader',
        recommender: 'Verified by Recommendation'
      },
      {
        id: 2,
        name: 'Vidyasagar Devthade',
        avatar: '/static/media/vidyasagar_devthade_1.jpg',
        role: 'Research Scientist at University of Oxford',
        location: 'Oxford, United Kingdom',
        tag: 'Scholar & Mentor',
        recommender: 'Academic Fellow'
      },
      {
        id: 3,
        name: 'Akshay Mohite',
        avatar: '/static/media/akshay_mohite_1.jpg',
        role: 'Cybersecurity Consultant & Researcher',
        location: 'London, United Kingdom',
        tag: 'Tech Advisor',
        recommender: 'Community Recommender'
      }
    ],
    mentorship: [
      {
        id: 1,
        title: 'Higher Education Abroad: Chevening & Oxford Admissions',
        mentor: 'Vidyasagar Devthade (Oxford University)',
        domain: 'Foreign Scholarships',
        rating: '5.0 ★ (48 reviews)',
        action: 'Request Mentorship'
      },
      {
        id: 2,
        title: 'Career Transformation: Software Engineering & AI Systems',
        mentor: 'Asit Waghmare (Senior Software Engineer)',
        domain: 'Tech Mentorship',
        rating: '4.9 ★ (36 reviews)',
        action: 'Request Mentorship'
      }
    ],
    alliances: [
      {
        id: 1,
        title: 'A Dignified & Progressive Matrimony Network',
        desc: 'Built exclusively for Ambedkarites seeking partners who share mutual equality, progressive social values, and zero caste barriers.',
        cta: 'Browse Verified Alliance Profiles'
      }
    ],
    jobs: [
      {
        id: 1,
        role: 'Staff Machine Learning Engineer',
        company: 'CloudScale Labs',
        location: 'Remote (US / UK)',
        type: 'Full-time',
        salary: '$165k - $210k'
      },
      {
        id: 2,
        role: 'Senior Product Designer',
        company: 'DesignWorks Global',
        location: 'London, UK / Hybrid',
        type: 'Full-time',
        salary: '£75k - £95k'
      }
    ],
    events: [
      {
        id: 1,
        title: 'Global Ambedkar Jayanti Tech & Leadership Summit',
        date: 'April 14 • 10:00 AM EST',
        location: 'Virtual Broadcast & 52 Global Hubs',
        attendees: '2,400+ Attending'
      }
    ],
    discussions: [
      {
        id: 1,
        author: 'Dr. Pallavi G. K.',
        avatar: '/static/media/dr_pallavi_g_k_1.jpg',
        badge: 'Verified Solution',
        title: 'Roadmap for applying to Commonwealth, Chevening, and JN Tata Scholarships',
        category: 'Scholarships & Higher Ed',
        upvotes: 68,
        replies: 32,
        time: '3 hours ago'
      },
      {
        id: 2,
        author: 'Vidyasagar Devthade',
        avatar: '/static/media/vidyasagar_devthade_1.jpg',
        badge: 'Featured Discussion',
        title: 'Building community-backed research labs for AI and biotechnology',
        category: 'Tech & Research',
        upvotes: 42,
        replies: 17,
        time: '5 hours ago'
      }
    ]
  };

  return (
    <div className="relative w-full min-h-screen bg-white select-none overflow-x-clip flex flex-col">
      
      {/* -------------------------------------------------------------
          BACKGROUND AMBIENT ORBS
          Drift subtly at distinct speeds across page scrolls
          ------------------------------------------------------------- */}
      <motion.div
        style={{ y: yOrb1 }}
        className="pointer-events-none fixed -top-40 right-[5%] w-[500px] h-[500px] rounded-full bg-gradient-to-br from-blue-300/12 via-indigo-200/10 to-transparent blur-3xl z-0"
      />
      <motion.div
        style={{ y: yOrb2 }}
        className="pointer-events-none fixed top-[45%] -left-32 w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-orange-200/10 via-rose-200/10 to-transparent blur-3xl z-0"
      />

      {/* =========================================================================
          TOP NAVIGATION BAR (MINDLY° SEGMENTED PILL NAVBAR EVERYWHERE)
          ========================================================================= */}
      <Navbar 
        activeTab="landing"
        onTabChange={onNavigate}
        onOpenAuth={onOpenAuth}
      />

      {/* =========================================================================
          HERO SECTION: MULTI-TRACK ORBITAL CONSTELLATION
          Layered scroll transforms create 3D dispersing constellation depth
          ========================================================================= */}
      <section 
        ref={heroRef}
        className="relative w-full min-h-[calc(100vh-64px)] lg:min-h-[920px] flex items-center justify-center overflow-hidden bg-white px-4 sm:px-6 py-12 lg:py-20"
      >
        
        {/* -------------------------------------------------------------
            DECORATIVE LAYER 1: LUMINOUS BREATHING HALO GLOW
            ------------------------------------------------------------- */}
        <motion.div
          style={{ y: yGlow, scale: scaleGlow, opacity: opacityGlow }}
          className="absolute w-[680px] h-[440px] sm:w-[920px] sm:h-[600px] rounded-[50%] bg-gradient-to-tr from-blue-400/15 via-indigo-400/10 to-orange-300/12 blur-3xl pointer-events-none"
          animate={{
            scale: [1, 1.15, 1],
            opacity: [0.35, 0.65, 0.35]
          }}
          transition={{
            duration: 4.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        {/* -------------------------------------------------------------
            DECORATIVE LAYER 2: MULTI-TRACK ORBITAL GYROSCOPE RINGS
            ------------------------------------------------------------- */}
        <motion.div 
          style={{ y: yRings, scale: scaleRings, opacity: opacityRings }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
        >
          <svg 
            className="w-full h-full max-w-[1700px] max-h-[960px]" 
            viewBox="0 0 1600 900" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <filter id="glowCyan" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="0" stdDeviation="3" floodColor="#0EA5E9" floodOpacity="0.8" />
              </filter>
              <filter id="glowOrange" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="0" stdDeviation="3" floodColor="#FF7F00" floodOpacity="0.8" />
              </filter>
              <filter id="glowIndigo" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="0" stdDeviation="3" floodColor="#6366F1" floodOpacity="0.8" />
              </filter>
              <filter id="glowEmerald" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="0" stdDeviation="3" floodColor="#10B981" floodOpacity="0.8" />
              </filter>
            </defs>

            {/* TRACK 1: OUTER ELLIPSE */}
            <g transform="translate(800, 450)">
              <ellipse 
                cx="0" 
                cy="0" 
                rx="730" 
                ry="415" 
                stroke="#E2E8F0" 
                strokeWidth="1.2" 
                strokeOpacity="0.8" 
              />
            </g>

            {/* TRACK 2: MIDDLE ELLIPSE */}
            <g transform="translate(800, 450)">
              <ellipse 
                cx="0" 
                cy="0" 
                rx="545" 
                ry="310" 
                stroke="#E2E8F0" 
                strokeWidth="1.2" 
                strokeOpacity="0.85" 
              />
            </g>

            {/* TRACK 3: INNER ELLIPSE */}
            <g transform="translate(800, 450)">
              <ellipse 
                cx="0" 
                cy="0" 
                rx="370" 
                ry="210" 
                stroke="#E2E8F0" 
                strokeWidth="1.2" 
                strokeOpacity="0.9" 
              />
            </g>

            {/* TRAVELING DATA BEACONS ON CONTINUOUS ORBITAL TRACKS (Closed dual-half ellipse paths with zero seam/singularity) */}
            {/* Outer Orbit Beacon 1 (Clockwise Cyan) */}
            <circle r="3.5" fill="#0EA5E9" filter="url(#glowCyan)">
              <animateMotion
                path="M 800 35 A 730 415 0 1 1 800 865 A 730 415 0 1 1 800 35"
                dur="34s"
                repeatCount="indefinite"
              />
            </circle>

            {/* Outer Orbit Beacon 2 (Counter-Clockwise Amber) */}
            <circle r="3" fill="#FF7F00" filter="url(#glowOrange)">
              <animateMotion
                path="M 800 865 A 730 415 0 1 1 800 35 A 730 415 0 1 1 800 865"
                dur="38s"
                repeatCount="indefinite"
              />
            </circle>

            {/* Middle Orbit Beacon (Counter-Clockwise Indigo) */}
            <circle r="3" fill="#6366F1" filter="url(#glowIndigo)">
              <animateMotion
                path="M 800 140 A 545 310 0 1 0 800 760 A 545 310 0 1 0 800 140"
                dur="26s"
                repeatCount="indefinite"
              />
            </circle>

            {/* Inner Orbit Beacon (Clockwise Emerald) */}
            <circle r="2.5" fill="#10B981" filter="url(#glowEmerald)">
              <animateMotion
                path="M 800 240 A 370 210 0 1 1 800 660 A 370 210 0 1 1 800 240"
                dur="18s"
                repeatCount="indefinite"
              />
            </circle>
          </svg>
        </motion.div>

        {/* -------------------------------------------------------------
            DECORATIVE LAYER 3: MULTI-DEPTH SATELLITE NODES & FLOATING BADGES
            Floating satellite nodes and badges
            Repositioned outward around the headline, subtitle and buttons
            ------------------------------------------------------------- */}
        <div className="hidden lg:block absolute inset-0 pointer-events-none">
          
          {/* TIER 3 (Inner / Core Orbit: subtle float) */}
          {/* NODE 1: Top-Left Shoulder - Avatar (Dr. Pallavi) */}
          <motion.div
            style={{ y: yTier3, opacity: opacityTier3 }}
            className="absolute top-[13%] left-[17%]"
          >
            <motion.div
              className="pointer-events-auto cursor-pointer group"
              animate={{ 
                y: [0, -7, 3, 0],
                x: [0, 2, -2, 0]
              }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
              whileHover={{ scale: 1.22, y: -4, transition: { type: 'spring', stiffness: 400, damping: 15 } }}
              onClick={() => onNavigate('community')}
            >
              <div className="relative">
                <img
                  src="/static/media/dr_pallavi_g_k_1.jpg"
                  alt="Dr. Pallavi"
                  className="w-10 h-10 rounded-full object-cover ring-2 ring-white shadow-md border border-slate-200 transition-all duration-300 group-hover:ring-blue-400 group-hover:shadow-lg"
                />
                <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-500 ring-2 ring-white animate-pulse" />
              </div>

              <div className="absolute left-1/2 -translate-x-1/2 -top-12 opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none z-50 whitespace-nowrap">
                <div className="px-3 py-1.5 rounded-xl bg-slate-900 text-white text-[11px] font-semibold shadow-lg flex items-center gap-1.5 border border-slate-800">
                  <span>Dr. Pallavi G. K.</span>
                  <span className="text-emerald-400 text-[10px] font-mono">• Doctor & Co-Founder</span>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* TIER 2 (Midground Orbit: moderate drift) */}
          {/* NODE 2: Top-Left - Chat bubble (💬 10 Mentorships) */}
          <motion.div
            style={{ y: yTier2, x: xTier2L, opacity: opacityTier2 }}
            className="absolute top-[25%] left-[12%]"
          >
            <motion.div
              className="pointer-events-auto cursor-pointer"
              animate={{ 
                y: [0, -8, 2, 0],
                x: [0, -2, 1, 0]
              }}
              transition={{ duration: 5.0, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
              whileHover={{ scale: 1.15, rotate: -3 }}
              onClick={() => onNavigate('mentorship')}
            >
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold bg-white border border-slate-200 text-slate-700 shadow-xs hover:border-slate-300 hover:shadow-md transition-all">
                <MessageSquare size={12} className="text-blue-500 fill-blue-500/20" />
                <span>10 Mentorships</span>
              </div>
            </motion.div>
          </motion.div>

          {/* TIER 1 (Outer Orbit / Foreground: fastest drift + outward dispersion) */}
          {/* NODE 3: Mid-Left Outer Ring - Scholar Cap (🎓 500+ Mentors) */}
          <motion.div
            style={{ y: yTier1, x: xTier1L, opacity: opacityTier1 }}
            className="absolute top-[16%] left-[6%]"
          >
            <motion.div
              className="pointer-events-auto cursor-pointer"
              animate={{ 
                y: [0, -9, 4, 0],
                x: [0, 2, -1, 0]
              }}
              transition={{ duration: 5.6, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
              whileHover={{ scale: 1.18, rotate: 4 }}
              onClick={() => onNavigate('mentorship')}
            >
              <div className="flex flex-col items-center gap-1">
                <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700 shadow-xs hover:shadow-md transition-all">
                  <GraduationCap size={18} className="text-purple-600" />
                </div>
                <span className="text-[10px] font-bold text-slate-600 bg-white px-2 py-0.5 rounded-md border border-slate-200 shadow-2xs">
                  500+ Mentors
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* TIER 3 */}
          {/* NODE 4: Mid-Left Inner Ring - Avatar (Soham Sarvade) */}
          <motion.div
            style={{ y: yTier3, opacity: opacityTier3 }}
            className="absolute top-[37%] left-[15%]"
          >
            <motion.div
              className="pointer-events-auto cursor-pointer group"
              animate={{ 
                y: [0, -6, 3, 0],
                x: [0, -2, 2, 0]
              }}
              transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
              whileHover={{ scale: 1.22, y: -4, transition: { type: 'spring', stiffness: 400, damping: 15 } }}
              onClick={() => onNavigate('community')}
            >
              <img
                src="/static/media/soham_sarvade_1.jpg"
                alt="Soham Sarvade"
                className="w-9 h-9 rounded-full object-cover ring-2 ring-white shadow-md border border-slate-200 group-hover:ring-indigo-400 group-hover:shadow-lg transition-all"
              />
              <div className="absolute left-1/2 -translate-x-1/2 -top-11 opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none z-50 whitespace-nowrap">
                <div className="px-2.5 py-1 rounded-xl bg-slate-900 text-white text-[10px] font-semibold shadow-lg">
                  Soham Sarvade • Scholar
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* TIER 2 */}
          {/* NODE 5: Left Middle - "Verified Ambedkarite" Green Pill */}
          <motion.div
            style={{ y: yTier2, x: xTier2L, opacity: opacityTier2 }}
            className="absolute top-[48%] left-[4%]"
          >
            <motion.div
              className="pointer-events-auto cursor-pointer"
              animate={{ 
                y: [0, -7, 4, 0],
                scale: [1, 1.02, 1]
              }}
              transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
              whileHover={{ scale: 1.12, y: -2 }}
              onClick={() => onNavigate('community')}
            >
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-white text-emerald-800 border border-emerald-300 shadow-xs hover:bg-white hover:shadow-md transition-all">
                <span className="w-4 h-4 rounded-full bg-emerald-600 text-white flex items-center justify-center">
                  <Check size={11} className="stroke-[3]" />
                </span>
                <span>Verified Ambedkarite</span>
              </div>
            </motion.div>
          </motion.div>

          {/* TIER 1 */}
          {/* NODE 6: Lower-Left Outer Ring - Avatar (Asit Waghmare) */}
          <motion.div
            style={{ y: yTier1, x: xTier1L, opacity: opacityTier1 }}
            className="absolute top-[60%] left-[13%]"
          >
            <motion.div
              className="pointer-events-auto cursor-pointer group"
              animate={{ 
                y: [0, -8, 2, 0],
                x: [0, 2, -2, 0]
              }}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
              whileHover={{ scale: 1.22, y: -4, transition: { type: 'spring', stiffness: 400, damping: 15 } }}
              onClick={() => onNavigate('community')}
            >
              <img
                src="/static/media/asit_waghmare_1.jpg"
                alt="Asit Waghmare"
                className="w-9 h-9 rounded-full object-cover ring-2 ring-white shadow-md border border-slate-200 group-hover:ring-blue-400 group-hover:shadow-lg transition-all"
              />
              <div className="absolute left-1/2 -translate-x-1/2 -top-11 opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none z-50 whitespace-nowrap">
                <div className="px-2.5 py-1 rounded-xl bg-slate-900 text-white text-[10px] font-semibold shadow-lg">
                  Asit Waghmare • Senior Software Engineer
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* TIER 2 */}
          {/* NODE 7: Lower-Left Inner Ring - Metta Heart Sticker */}
          <motion.div
            style={{ y: yTier2, opacity: opacityTier2 }}
            className="absolute bottom-[22%] left-[16%]"
          >
            <motion.div
              className="pointer-events-auto cursor-pointer select-none"
              animate={{ 
                y: [0, -10, 4, 0],
                rotate: [-2, 3, -2]
              }}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
              whileHover={{ scale: 1.2, rotate: 0 }}
              onClick={() => onNavigate('alliances')}
              title="Metta - Loving Kindness"
            >
              <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#6366F1] via-[#EC4899] to-[#ff7f00] p-0.5 shadow-lg flex items-center justify-center hover:shadow-xl transition-all">
                <div className="w-full h-full bg-[#1e1b4b] rounded-[14px] flex items-center justify-center text-3xl">
                  🥰
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* TIER 1 */}
          {/* NODE 8: Bottom-Left - Global Summit Announcement */}
          <motion.div
            style={{ y: yTier1, x: xTier1L, opacity: opacityTier1 }}
            className="absolute bottom-[13%] left-[6%]"
          >
            <motion.div
              className="pointer-events-auto cursor-pointer"
              animate={{ 
                y: [0, -7, 2, 0]
              }}
              transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
              whileHover={{ scale: 1.15, rotate: 3 }}
              onClick={() => onNavigate('events')}
            >
              <div className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-full border border-slate-200 shadow-xs hover:shadow-md transition-all">
                <Megaphone size={14} className="text-amber-500 fill-amber-500/20" />
                <span className="text-[11px] font-bold text-slate-700">Jayanti 2027</span>
              </div>
            </motion.div>
          </motion.div>

          {/* TIER 3 */}
          {/* NODE 9: Bottom-Left Base - Alliance Seekers (❤️ 1,416+ Matches) */}
          <motion.div
            style={{ y: yTier3, opacity: opacityTier3 }}
            className="absolute bottom-[8%] left-[17%]"
          >
            <motion.div
              className="pointer-events-auto cursor-pointer"
              animate={{ 
                y: [0, -6, 3, 0]
              }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
              whileHover={{ scale: 1.15 }}
              onClick={() => onNavigate('alliances')}
            >
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold text-rose-600 bg-white border border-rose-200 shadow-xs hover:border-rose-300 hover:shadow-md transition-all">
                <Heart size={12} className="fill-rose-500 text-rose-500" />
                <span>1,416+ Matches</span>
              </div>
            </motion.div>
          </motion.div>

          {/* TIER 3 */}
          {/* NODE 10: Bottom-Left Base - Avatar (Kaushik Bhorjar) */}
          <motion.div
            style={{ y: yTier3, opacity: opacityTier3 }}
            className="absolute bottom-[6%] left-[26%]"
          >
            <motion.div
              className="pointer-events-auto cursor-pointer group"
              animate={{ 
                y: [0, -7, 3, 0],
                x: [0, 2, -1, 0]
              }}
              transition={{ duration: 5.0, repeat: Infinity, ease: 'easeInOut', delay: 0.9 }}
              whileHover={{ scale: 1.22, y: -4, transition: { type: 'spring', stiffness: 400, damping: 15 } }}
              onClick={() => onNavigate('community')}
            >
              <img
                src="/static/media/kaushik_bhorjar_1.jpg"
                alt="Kaushik Bhorjar"
                className="w-8 h-8 rounded-full object-cover ring-2 ring-white shadow-md border border-slate-200 group-hover:ring-teal-400 group-hover:shadow-lg transition-all"
              />
              <div className="absolute left-1/2 -translate-x-1/2 -top-11 opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none z-50 whitespace-nowrap">
                <div className="px-2.5 py-1 rounded-xl bg-slate-900 text-white text-[10px] font-semibold shadow-lg">
                  Kaushik Bhorjar • Manchester, UK
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* TIER 3 */}
          {/* NODE 11: Top-Right Shoulder - Avatar (Vidyasagar Devthade) */}
          <motion.div
            style={{ y: yTier3, opacity: opacityTier3 }}
            className="absolute top-[13%] right-[17%]"
          >
            <motion.div
              className="pointer-events-auto cursor-pointer group"
              animate={{ 
                y: [0, -7, 3, 0],
                x: [0, -2, 1, 0]
              }}
              transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut', delay: 0.1 }}
              whileHover={{ scale: 1.22, y: -4, transition: { type: 'spring', stiffness: 400, damping: 15 } }}
              onClick={() => onNavigate('community')}
            >
              <div className="relative">
                <img
                  src="/static/media/vidyasagar_devthade_1.jpg"
                  alt="Vidyasagar Devthade"
                  className="w-10 h-10 rounded-full object-cover ring-2 ring-white shadow-md border border-slate-200 group-hover:ring-blue-500 group-hover:shadow-lg transition-all"
                />
                <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-blue-500 ring-2 ring-white animate-pulse" />
              </div>
              <div className="absolute left-1/2 -translate-x-1/2 -top-12 opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none z-50 whitespace-nowrap">
                <div className="px-3 py-1.5 rounded-xl bg-slate-900 text-white text-[11px] font-semibold shadow-lg flex items-center gap-1.5 border border-slate-800">
                  <span>Vidyasagar Devthade</span>
                  <span className="text-blue-400 text-[10px] font-mono">• Oxford Scientist</span>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* TIER 2 */}
          {/* NODE 12: Top-Right Middle Ring - Avatar (Siddardha Nelapudi) */}
          <motion.div
            style={{ y: yTier2, x: xTier2R, opacity: opacityTier2 }}
            className="absolute top-[25%] right-[12%]"
          >
            <motion.div
              className="pointer-events-auto cursor-pointer group"
              animate={{ 
                y: [0, -8, 2, 0],
                x: [0, 2, -2, 0]
              }}
              transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              whileHover={{ scale: 1.22, y: -4, transition: { type: 'spring', stiffness: 400, damping: 15 } }}
              onClick={() => onNavigate('community')}
            >
              <img
                src="/static/media/siddardha_1.jpg"
                alt="Siddardha Nelapudi"
                className="w-9 h-9 rounded-full object-cover ring-2 ring-white shadow-md border border-slate-200 group-hover:ring-indigo-400 group-hover:shadow-lg transition-all"
              />
              <div className="absolute left-1/2 -translate-x-1/2 -top-11 opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none z-50 whitespace-nowrap">
                <div className="px-2.5 py-1 rounded-xl bg-slate-900 text-white text-[10px] font-semibold shadow-lg">
                  Siddardha Nelapudi • Financial Analyst
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* TIER 1 */}
          {/* NODE 13: Top-Right Outer Ring - HotSpot Community */}
          <motion.div
            style={{ y: yTier1, x: xTier1R, opacity: opacityTier1 }}
            className="absolute top-[15%] right-[6%]"
          >
            <motion.div
              className="pointer-events-auto cursor-pointer"
              animate={{ 
                y: [0, -7, 4, 0]
              }}
              transition={{ duration: 5.0, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
              whileHover={{ scale: 1.15 }}
              onClick={() => onNavigate('hotspot')}
            >
              <div className="flex items-center gap-1.5">
                <div className="w-9 h-9 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-500 shadow-xs hover:shadow-md transition-all">
                  <MessageSquare size={14} className="text-blue-500" />
                </div>
                <span className="text-[11px] font-bold text-slate-700 bg-white px-2.5 py-1 rounded-full border border-slate-200 shadow-xs flex items-center gap-1 hover:border-blue-200 transition-all">
                  HotSpot Community
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* TIER 3 */}
          {/* NODE 14: Mid-Right Inner Ring - Discussion Answers (💬 32 Answers) */}
          <motion.div
            style={{ y: yTier3, opacity: opacityTier3 }}
            className="absolute top-[37%] right-[15%]"
          >
            <motion.div
              className="pointer-events-auto cursor-pointer"
              animate={{ 
                y: [0, -8, 3, 0],
                x: [0, -2, 1, 0]
              }}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
              whileHover={{ scale: 1.15, rotate: 2 }}
              onClick={() => onNavigate('hotspot')}
            >
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold bg-white border border-slate-200 text-slate-700 shadow-xs hover:border-slate-300 hover:shadow-md transition-all">
                <MessageSquare size={13} className="text-slate-400" />
                <span>32 Answers</span>
              </div>
            </motion.div>
          </motion.div>

          {/* TIER 2 */}
          {/* NODE 15: Mid-Right Middle Ring - Lightbulb & Upvote (💡 Ideas ↑ 68) */}
          <motion.div
            style={{ y: yTier2, x: xTier2R, opacity: opacityTier2 }}
            className="absolute top-[48%] right-[4%]"
          >
            <motion.div
              className="pointer-events-auto cursor-pointer"
              animate={{ 
                y: [0, -7, 4, 0]
              }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
              whileHover={{ scale: 1.15, rotate: -2 }}
              onClick={() => onNavigate('mentorship')}
            >
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 flex flex-col items-center justify-center text-slate-700 shadow-xs hover:shadow-md transition-all">
                  <Lightbulb size={17} className="text-amber-500 fill-amber-500/20" />
                  <span className="text-[9px] font-mono text-slate-400 -mt-0.5 font-bold">Ideas</span>
                </div>
                <span className="text-[11px] font-bold text-slate-600 bg-white px-2.5 py-1 rounded-full border border-slate-200 shadow-xs">
                  ↑ 68
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* TIER 3 */}
          {/* NODE 16: Right Node - Avatar Thread 1 (Dr. Aarti Pagare) */}
          <motion.div
            style={{ y: yTier3, opacity: opacityTier3 }}
            className="absolute top-[60%] right-[13%]"
          >
            <motion.div
              className="pointer-events-auto cursor-pointer group"
              animate={{ 
                y: [0, -6, 3, 0],
                x: [0, 2, -2, 0]
              }}
              transition={{ duration: 4.7, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
              whileHover={{ scale: 1.22, y: -4, transition: { type: 'spring', stiffness: 400, damping: 15 } }}
              onClick={() => onNavigate('community')}
            >
              <img
                src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80"
                alt="Dr. Aarti Pagare"
                className="w-8 h-8 rounded-full object-cover ring-2 ring-white shadow-md border border-slate-200 group-hover:ring-purple-400 group-hover:shadow-lg transition-all"
              />
              <div className="absolute left-1/2 -translate-x-1/2 -top-11 opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none z-50 whitespace-nowrap">
                <div className="px-2.5 py-1 rounded-xl bg-slate-900 text-white text-[10px] font-semibold shadow-lg">
                  Dr. Aarti Pagare • Senior Scientist
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* TIER 2 */}
          {/* NODE 17: Right Node - Avatar Thread 2 (Akshay Mohite) */}
          <motion.div
            style={{ y: yTier2, x: xTier2R, opacity: opacityTier2 }}
            className="absolute top-[72%] right-[8%]"
          >
            <motion.div
              className="pointer-events-auto cursor-pointer group"
              animate={{ 
                y: [0, -8, 2, 0],
                x: [0, -2, 2, 0]
              }}
              transition={{ duration: 5.1, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
              whileHover={{ scale: 1.22, y: -4, transition: { type: 'spring', stiffness: 400, damping: 15 } }}
              onClick={() => onNavigate('community')}
            >
              <img
                src="/static/media/akshay_mohite_1.jpg"
                alt="Akshay Mohite"
                className="w-9 h-9 rounded-full object-cover ring-2 ring-white shadow-md border border-slate-200 group-hover:ring-blue-400 group-hover:shadow-lg transition-all"
              />
              <div className="absolute left-1/2 -translate-x-1/2 -top-11 opacity-0 group-hover:opacity-100 transition-all duration-200 pointer-events-none z-50 whitespace-nowrap">
                <div className="px-2.5 py-1 rounded-xl bg-slate-900 text-white text-[10px] font-semibold shadow-lg">
                  Akshay Mohite • Cybersecurity Consultant
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* TIER 2 */}
          {/* NODE 18: Lower-Right - Green Checkmark Circle Badge */}
          <motion.div
            style={{ y: yTier2, x: xTier2R, opacity: opacityTier2 }}
            className="absolute bottom-[20%] right-[16%]"
          >
            <motion.div
              className="pointer-events-auto cursor-pointer"
              animate={{ 
                y: [0, -6, 3, 0]
              }}
              transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
              whileHover={{ scale: 1.2, rotate: 6 }}
              onClick={() => onNavigate('community')}
            >
              <div className="w-9 h-9 rounded-full bg-white border border-emerald-300 text-emerald-600 flex items-center justify-center shadow-xs hover:bg-white hover:shadow-md transition-all">
                <Check size={18} className="stroke-[3]" />
              </div>
            </motion.div>
          </motion.div>

          {/* TIER 1 */}
          {/* NODE 19: Lower-Right - Community Award Badge */}
          <motion.div
            style={{ y: yTier1, x: xTier1R, opacity: opacityTier1 }}
            className="absolute bottom-[13%] right-[6%]"
          >
            <motion.div
              className="pointer-events-auto cursor-pointer select-none p-2.5 rounded-2xl bg-white/95 backdrop-blur-md shadow-md border border-slate-200/80 text-amber-500 flex items-center justify-center hover:shadow-lg transition-shadow"
              animate={{ 
                y: [0, -8, 2, 0],
                rotate: [0, 8, 0]
              }}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
              whileHover={{ scale: 1.15, rotate: 10 }}
              onClick={() => onNavigate('community')}
              title="Verified Community Recognition"
            >
              <Award className="w-6 h-6 text-amber-500" />
            </motion.div>
          </motion.div>

          {/* TIER 3 */}
          {/* NODE 20: Bottom-Right Base - Upvote Pill (↑ 17 Upvotes) */}
          <motion.div
            style={{ y: yTier3, opacity: opacityTier3 }}
            className="absolute bottom-[7%] right-[22%]"
          >
            <motion.div
              className="pointer-events-auto cursor-pointer"
              animate={{ 
                y: [0, -7, 3, 0]
              }}
              transition={{ duration: 5.0, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
              whileHover={{ scale: 1.15 }}
              onClick={() => onNavigate('hotspot')}
            >
              <div className="flex flex-col items-center gap-1.5">
                <span className="text-[10px] font-bold text-slate-600 bg-white px-2.5 py-0.5 rounded-full border border-slate-200 shadow-xs hover:border-slate-300">
                  ↑ 17 Upvotes
                </span>
                <MessageSquare size={13} className="text-slate-400" />
              </div>
            </motion.div>
          </motion.div>

        </div>

        {/* -------------------------------------------------------------
            DECORATIVE LAYER 4: CENTER HERO CONTENT
            Slides up and scales down slightly with high-end scroll damping
            ------------------------------------------------------------- */}
        <motion.div 
          style={{ y: yHeroContent, opacity: opacityHeroContent, scale: scaleHeroContent }}
          className="relative z-10 text-center max-w-4xl mx-auto px-4 sm:px-6 space-y-6"
          initial="hidden"
          animate="show"
          variants={{
            hidden: { opacity: 0 },
            show: {
              opacity: 1,
              transition: {
                staggerChildren: 0.12,
                delayChildren: 0.1
              }
            }
          }}
        >
          
          {/* Top Eyebrow: Movement for Ambedkarites (clean text, no box, no dot) */}
          <motion.div 
            className="inline-block"
            variants={{
              hidden: { opacity: 0, y: -18, scale: 0.95 },
              show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
            }}
          >
            <span className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[#ff7f00]">
              Movement for Ambedkarites
            </span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1 
            className="text-4xl sm:text-6xl lg:text-7xl xl:text-8xl font-extrabold tracking-tight text-slate-900 leading-[1.05] max-w-4xl mx-auto"
            variants={{
              hidden: { opacity: 0, y: 25 },
              show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
            }}
          >
            Connecting Minds &<br />
            Uniting Hearts at<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-[#ff7f00]">
              MettaMate
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p 
            className="text-sm sm:text-base lg:text-lg text-slate-600 font-normal leading-relaxed max-w-2xl mx-auto"
            variants={{
              hidden: { opacity: 0, y: 20 },
              show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } }
            }}
          >
            Explore the platform crafted by the community for the community. Join this unique community-built network and transform yourself — connect with verified Ambedkarites worldwide, find life partners, mentors, jobs, and events.
          </motion.p>

          {/* CTAs */}
          <motion.div 
            className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-3"
            variants={{
              hidden: { opacity: 0, scale: 0.94 },
              show: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
            }}
          >
            <button
              onClick={() => onNavigate('community')}
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-slate-900 hover:bg-black text-white text-sm font-semibold flex items-center justify-center gap-2 shadow-sm hover:shadow-lg transition-all active:scale-95 group"
            >
              <span>Explore Members</span>
              <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => onNavigate('mentorship')}
              className="w-full sm:w-auto px-6 py-3.5 text-sm font-semibold text-slate-700 hover:text-slate-900 flex items-center justify-center gap-1.5 transition-all hover:underline"
            >
              <span>Find a Mentor</span>
              <ChevronRight size={15} />
            </button>
          </motion.div>

        </motion.div>

      </section>

      {/* =========================================================================
          SECTION 2: "See everything about your MettaMate"
          ========================================================================= */}
      <section 
        ref={s2Ref}
        className="relative z-10 w-full bg-slate-50/70 py-16 sm:py-24 border-t border-b border-slate-100"
      >
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          
          <motion.div 
            style={{ y: yS2Header, opacity: opacityS2Header }}
            className="text-center space-y-2 max-w-2xl mx-auto"
          >
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              See everything about your <span className="text-blue-600">MettaMate</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              Lets build the strong Ambedkarites community through <span className="text-blue-600 font-bold">MettaMate</span> that can provide everything !
            </p>
          </motion.div>

          {/* Platform App Showcase */}
          <motion.div 
            style={{ y: yS2Card, scale: scaleS2Card }}
            className="bg-white rounded-3xl border border-slate-200/90 shadow-xl overflow-hidden"
          >
            
            {/* Interactive Navigation Tabs */}
            <div className="flex items-center gap-1 sm:gap-2 px-6 pt-2 overflow-x-auto border-b border-slate-100 text-xs font-semibold text-slate-600 scrollbar-none bg-slate-50/30">
              {[
                { id: 'community', label: 'Community Members', icon: Users, count: '12.5k' },
                { id: 'mentorship', label: 'Mentorship', icon: GraduationCap, count: '500+' },
                { id: 'alliances', label: 'Alliance Seekers', icon: Heart, count: '1,416+' },
                { id: 'jobs', label: 'Jobs & Careers', icon: Briefcase },
                { id: 'events', label: 'Events & Summits', icon: Calendar },
                { id: 'discussions', label: 'HotSpot Discussions', icon: MessageSquare }
              ].map((tab) => {
                const Icon = tab.icon;
                const isActive = activeMockTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveMockTab(tab.id)}
                    className={`relative flex items-center gap-1.5 px-4 py-3 transition-all shrink-0 cursor-pointer ${
                      isActive 
                        ? 'text-blue-600 font-bold border-b-2 border-blue-600' 
                        : 'text-slate-600 hover:text-slate-900 hover:border-slate-300 border-b-2 border-transparent'
                    }`}
                  >
                    <Icon size={15} className={isActive ? 'text-blue-600' : 'text-slate-400'} />
                    <span>{tab.label}</span>
                    {tab.count && (
                      <span className="px-1.5 py-0.2 bg-slate-100 text-slate-600 rounded-full text-[10px]">
                        {tab.count}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Tab Content Display Area with Smooth AnimatePresence */}
            <div className="p-6 sm:p-8 bg-white min-h-[300px]">
              <AnimatePresence mode="wait">
                {activeMockTab === 'community' && (
                  <motion.div
                    key="community"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
                  >
                    {mockTabContent.community.map((m, idx) => (
                      <MemberCard
                        key={m.id}
                        member={{
                          memberuuid: `landing-mock-${m.id}`,
                          firstname: m.name.split(' ')[0],
                          lastname: m.name.split(' ').slice(1).join(' '),
                          profession: m.role,
                          companyname: idx === 0 ? 'MettaMate' : idx === 1 ? 'Oxford University' : 'CyberSec',
                          degreecollegename: idx === 0 ? 'Rajiv Gandhi University of Health Sciences' : idx === 1 ? 'University of Oxford' : "King's College London",
                          city: m.location.split(',')[0],
                          country: m.location.split(',').pop().trim(),
                          photos: idx === 0 
                            ? ['/static/media/dr_pallavi_g_k_1.jpg', '/static/media/dr_pallavi_g_k_2.jpg']
                            : [m.avatar],
                          age: idx === 0 ? 31 : idx === 1 ? 34 : 29,
                          isOnline: true,
                          ismentor: idx < 2,
                          ismentee: idx === 2
                        }}
                        variant="light"
                        onCardClick={() => onNavigate('community')}
                        onToggleConnect={() => onNavigate('community')}
                        onToggleLike={() => onNavigate('community')}
                      />
                    ))}
                  </motion.div>
                )}

                {activeMockTab === 'mentorship' && (
                  <motion.div
                    key="mentorship"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-3"
                  >
                    {mockTabContent.mentorship.map((item) => (
                      <div 
                        key={item.id}
                        onClick={() => onNavigate('mentorship')}
                        className="p-5 rounded-2xl border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:border-purple-300 hover:shadow-xs transition-all cursor-pointer"
                      >
                        <div className="space-y-1">
                          <h4 className="text-sm font-bold text-slate-900">{item.title}</h4>
                          <div className="text-xs text-slate-500 flex items-center gap-2">
                            <span>Mentor: {item.mentor}</span>
                            <span>•</span>
                            <span className="text-purple-600 font-semibold">{item.domain}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 self-end sm:self-center">
                          <span className="text-xs font-bold text-amber-600">{item.rating}</span>
                          <button className="px-4 py-2 rounded-xl bg-purple-600 text-white text-xs font-semibold hover:bg-purple-700 transition-colors shadow-xs">
                            {item.action}
                          </button>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                )}

                {activeMockTab === 'alliances' && (
                  <motion.div
                    key="alliances"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="p-8 text-center space-y-4"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto border border-rose-200">
                      <Heart size={26} className="fill-rose-500 text-rose-500" />
                    </div>
                    <h4 className="text-base font-bold text-slate-900 max-w-md mx-auto">
                      {mockTabContent.alliances[0].title}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 max-w-lg mx-auto">
                      {mockTabContent.alliances[0].desc}
                    </p>
                    <button 
                      onClick={() => onNavigate('alliances')}
                      className="px-6 py-3 rounded-xl bg-rose-600 text-white text-xs font-semibold hover:bg-rose-700 shadow-sm"
                    >
                      {mockTabContent.alliances[0].cta}
                    </button>
                  </motion.div>
                )}

                {activeMockTab === 'jobs' && (
                  <motion.div
                    key="jobs"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-3"
                  >
                    {mockTabContent.jobs.map((job) => (
                      <div 
                        key={job.id}
                        onClick={() => onNavigate('jobs')}
                        className="p-5 rounded-2xl border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:border-emerald-300 hover:shadow-xs transition-all cursor-pointer"
                      >
                        <div className="space-y-1">
                          <h4 className="text-sm font-bold text-slate-900">{job.role}</h4>
                          <div className="text-xs text-slate-500 flex items-center gap-2">
                            <span>{job.company}</span>
                            <span>•</span>
                            <span>{job.location}</span>
                            <span>•</span>
                            <span className="text-emerald-700 font-semibold">{job.type}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 self-end sm:self-center">
                          <span className="text-xs font-bold text-slate-900">{job.salary}</span>
                          <button className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 transition-colors shadow-xs">
                            Apply Now
                          </button>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                )}

                {activeMockTab === 'events' && (
                  <motion.div
                    key="events"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="p-6 rounded-2xl border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1.5">
                      <span className="text-[10px] font-bold text-amber-600 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200 uppercase tracking-wider">
                        Upcoming Summit
                      </span>
                      <h4 className="text-base font-bold text-slate-900">{mockTabContent.events[0].title}</h4>
                      <p className="text-xs text-slate-500">{mockTabContent.events[0].date} • {mockTabContent.events[0].location}</p>
                    </div>
                    <button 
                      onClick={() => onNavigate('events')}
                      className="px-5 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-black transition-all shrink-0 shadow-xs"
                    >
                      RSVP to Event
                    </button>
                  </motion.div>
                )}

                {activeMockTab === 'discussions' && (
                  <motion.div
                    key="discussions"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-3"
                  >
                    {mockTabContent.discussions.map((d) => (
                      <div 
                        key={d.id}
                        onClick={() => onNavigate('hotspot')}
                        className="group flex flex-col sm:flex-row sm:items-center justify-between p-5 rounded-2xl border border-slate-200/80 hover:border-blue-300 hover:bg-blue-50/20 transition-all cursor-pointer shadow-2xs hover:shadow-xs gap-3"
                      >
                        <div className="flex items-start gap-3.5">
                          <img 
                            src={d.avatar} 
                            alt={d.author}
                            className="w-10 h-10 rounded-full object-cover ring-1 ring-slate-200 shrink-0 mt-0.5" 
                          />
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                                {d.title}
                              </span>
                              <span className="px-2 py-0.2 text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full flex items-center gap-1">
                                <CheckCircle2 size={10} /> {d.badge}
                              </span>
                            </div>
                            <div className="text-xs text-slate-500 flex items-center gap-2">
                              <span>{d.author}</span>
                              <span>•</span>
                              <span>{d.category}</span>
                              <span>•</span>
                              <span>{d.time}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-4 text-xs font-semibold text-slate-500 shrink-0 self-end sm:self-center">
                          <span className="flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 group-hover:border-blue-200">
                            <ThumbsUp size={12} className="text-blue-600" /> {d.upvotes}
                          </span>
                          <span className="flex items-center gap-1">
                            <MessageSquare size={13} className="text-slate-400" /> {d.replies}
                          </span>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: "MettaMate Solves Critical Social Challenges"
          ========================================================================= */}
      <section 
        ref={s3Ref}
        data-nav-theme="dark"
        className="relative z-10 w-full py-24 sm:py-32 border-t border-b border-blue-400/30 overflow-hidden text-white"
        style={{
          background: "linear-gradient(180deg, #0d69b9 0%, #1a83e0 26%, #369ff4 56%, #60b6f9 82%, #85cafd 100%)"
        }}
      >
        {/* Real Sky Gradient Image Overlay with subtle atmospheric depth */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-85 pointer-events-none mix-blend-multiply"
          style={{ backgroundImage: "url('/static/media/sky_gradient.png')" }}
        />

        {/* Ambient atmospheric highlights */}
        <div className="pointer-events-none absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full bg-blue-300/30 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -right-32 w-[500px] h-[500px] rounded-full bg-sky-200/40 blur-3xl" />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <motion.div 
            style={{ y: yS3Header }}
            className="text-center max-w-2xl mx-auto space-y-2.5"
          >
            <span className="text-xs font-bold uppercase tracking-wider text-amber-300 drop-shadow-xs">
              Our Platform Solutions
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight drop-shadow-sm">
              MettaMate Solves Critical Social Challenges
            </h2>
            <p className="text-xs sm:text-base text-blue-50 font-medium drop-shadow-xs">
              A trusted platform crafted by the community for the community — unifying personal, educational, and professional growth.
            </p>
          </motion.div>

          {/* Community Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              const columnParallaxY = pillar.colIndex === 0 ? yCol1 : pillar.colIndex === 1 ? yCol2 : yCol3;
              return (
                <motion.div
                  key={pillar.id}
                  style={{ y: columnParallaxY }}
                  onClick={() => onNavigate(pillar.id)}
                  whileHover={{ y: -8, transition: { duration: 0.2 } }}
                  className="group bg-white rounded-3xl border border-white/80 p-7 shadow-lg hover:shadow-2xl transition-all duration-200 cursor-pointer flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className={`w-12 h-12 rounded-2xl bg-gradient-to-tr ${pillar.color} text-white flex items-center justify-center shadow-xs`}>
                        <Icon size={22} />
                      </div>
                      <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-200/80">
                        {pillar.badge}
                      </span>
                    </div>

                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        {pillar.subtitle}
                      </span>
                      <h3 className="text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors mt-0.5">
                        {pillar.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-2 font-normal">
                        {pillar.description}
                      </p>
                    </div>
                  </div>

                  <div className="pt-5 mt-4 border-t border-slate-100 flex items-center gap-1.5 text-xs font-bold text-slate-900 group-hover:text-blue-600">
                    <span>{pillar.actionText}</span>
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: ORIGINAL STATS COUNTER BAR
          ========================================================================= */}
      <section 
        ref={s4Ref}
        data-nav-theme="dark"
        className="relative z-10 w-full bg-slate-900 py-16 text-white shadow-xl"
      >
        <motion.div 
          style={{ y: yStats, opacity: opacityStats }}
          className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center"
        >
          {stats.map((s, idx) => (
            <div key={idx} className="space-y-1.5">
              <div className="text-3xl sm:text-5xl font-black text-white">
                {s.value}
              </div>
              <div className=" text-xs sm:text-sm text-slate-400 font-semibold tracking-wide">
                {s.label}
              </div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* =========================================================================
          SECTION 5: "Connecting on a Safe Platform"
          ========================================================================= */}
      <section 
        ref={s5Ref}
        className="relative z-10 w-full py-16 sm:py-24 bg-gradient-to-b from-white to-blue-50/40"
      >
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            style={{ y: ySafeCard, scale: scaleSafeCard }}
            className="bg-white rounded-3xl border border-blue-100 p-8 sm:p-14 shadow-xl text-center space-y-8"
          >
            
            <div className="max-w-2xl mx-auto space-y-2">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-blue-100/80 text-blue-800">
                <ShieldCheck size={14} className="text-blue-600" />
                Safety First
              </span>
              <h3 className="text-2xl sm:text-4xl font-extrabold text-slate-900">
                Connecting on a Safe Platform
              </h3>
              <p className="text-xs sm:text-sm text-slate-600">
                MettaMate prioritizes your safety and security with industry-leading features.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              <div className="bg-slate-50/70 rounded-2xl p-6 border border-slate-200/70 shadow-2xs space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center font-bold">
                  <UserCheck size={20} />
                </div>
                <h4 className="text-base font-bold text-slate-900">Recommendation Only</h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Each member is verified and known using trusted community recommendations — ensuring zero fake accounts.
                </p>
              </div>

              <div className="bg-slate-50/70 rounded-2xl p-6 border border-slate-200/70 shadow-2xs space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center font-bold">
                  <Lock size={20} />
                </div>
                <h4 className="text-base font-bold text-slate-900">100% Ad-Free & Private</h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  MettaMate does not run advertisements or sell personal data. Your privacy is fundamental to our movement.
                </p>
              </div>

              <div className="bg-slate-50/70 rounded-2xl p-6 border border-slate-200/70 shadow-2xs space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center font-bold">
                  <Compass size={20} />
                </div>
                <h4 className="text-base font-bold text-slate-900">Rooted in Ambedkarite Values</h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  Guided by Babasaheb's vision of Educate, Agitate, Organize and Buddhist principles of Metta (loving kindness).
                </p>
              </div>
            </div>

          </motion.div>
        </div>
      </section>

      {/* =========================================================================
          FOOTER (FULL-WIDTH)
          ========================================================================= */}
      <Footer onTabChange={onNavigate} />

    </div>
  );
}
