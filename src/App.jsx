import React, { useState, useMemo, useEffect } from 'react';
import Navbar from './components/Navbar';
import SideNavbar from './components/SideNavbar';
import LandingPage from './components/LandingPage';
import FindPeopleHeader from './components/FindPeopleHeader';
import SearchFilterBar from './components/SearchFilterBar';
import MemberCard from './components/MemberCard';
import FilterModal from './components/FilterModal';
import MemberProfileModal from './components/MemberProfileModal';
import MemberProfileView from './components/MemberProfileView';
import MentorshipView from './components/MentorshipView';
import AllianceSeekerView from './components/AllianceSeekerView';
import JobsView from './components/JobsView';
import EventsView from './components/EventsView';
import HotSpotView from './components/HotSpotView';
import AboutUsView from './components/AboutUsView';
import AuthModal from './components/AuthModal';
import ChatDrawer from './components/ChatDrawer';
import Pagination from './components/Pagination';
import Footer from './components/Footer';
import {
  INITIAL_MEMBERS,
  CURRENT_USER,
  MOCK_JOBS,
  MOCK_EVENTS,
  MENTORSHIP_DOMAINS
} from './data/mockMembers';
import { Users } from 'lucide-react';

export default function App() {
  const getInitialRoute = () => {
    if (typeof window === 'undefined') return { tab: 'landing', uuid: null };
    const pathname = window.location.pathname;
    if (pathname.startsWith('/member/')) {
      const uuid = pathname.replace('/member/', '').split('/')[0];
      return { tab: 'profile', uuid };
    }
    if (pathname === '/community' || pathname === '/cmmembers') {
      return { tab: 'community', uuid: null };
    }
    return { tab: 'landing', uuid: null };
  };

  const initialRoute = getInitialRoute();
  const [activeTab, setActiveTab] = useState(initialRoute.tab); // 'landing' | 'community' | 'alliances' | 'mentorship' | 'jobs' | 'events' | 'hotspot' | 'about' | 'profile'
  const [viewingMemberUuid, setViewingMemberUuid] = useState(initialRoute.uuid);
  const [fetchedMember, setFetchedMember] = useState(null);
  const [currentUser, setCurrentUser] = useState(CURRENT_USER);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [chatDrawerOpen, setChatDrawerOpen] = useState(false);
  const [chatTargetMember, setChatTargetMember] = useState(null);

  // Data states
  const [members, setMembers] = useState(INITIAL_MEMBERS);
  const [jobs] = useState(MOCK_JOBS);
  const [events] = useState(MOCK_EVENTS);
  const [domains] = useState(MENTORSHIP_DOMAINS);

  // Handle browser back/forward buttons
  useEffect(() => {
    const handlePopState = () => {
      const route = getInitialRoute();
      setActiveTab(route.tab);
      setViewingMemberUuid(route.uuid);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Sync member details for profile view (fetches live public data from MettaMate API)
  useEffect(() => {
    if (!viewingMemberUuid) {
      setFetchedMember(null);
      return;
    }
    const local = members.find((m) => m.memberuuid === viewingMemberUuid);
    if (local) {
      setFetchedMember(local);
    }

    // Always fetch live profile from official MettaMate API so exact schema & photos load
    fetch(`https://api.mettamate.ai/share/member/${viewingMemberUuid}/public`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && data.memberuuid) {
          const apiPhotos = [data.photothumb1, data.photothumb2, data.photothumb3].filter(Boolean);
          const normalized = {
            ...(local || {}),
            ...data,
            memberuuid: data.memberuuid,
            firstname: data.firstname || local?.firstname || '',
            lastname: data.lastname || local?.lastname || '',
            member_name: data.member_name || `${data.firstname || ''} ${data.lastname || ''}`.trim() || local?.member_name,
            membertype: data.membertype || local?.membertype || 'Community Member',
            membertypeid: data.membertypeid || local?.membertypeid || 4,
            gender: data.gender || local?.gender,
            gendercode: data.gendercode || local?.gendercode,
            dob: data.dob || local?.dob || '',
            currentage: data.currentage || local?.age || 0,
            height: data.height || local?.height || '',
            weight: data.weight && data.weight !== '0' ? data.weight : (local?.weight || ''),
            complexion: data.complexion || local?.complexion || '',
            bloodgroup: data.bloodgroup || local?.bloodgroup || '',
            haircolor: data.haircolor || local?.haircolor || '',
            eyecolor: data.eyecolor || local?.eyecolor || '',
            jobtitle: data.jobtitle || local?.jobtitle || data.jobprofession || local?.profession || '',
            jobprofession: data.jobprofession || local?.jobprofession || local?.profession || '',
            profession: data.jobprofession || data.jobtitle || local?.profession || 'Professional Member',
            companyname: data.companyname || local?.companyname || '',
            companylocationname: data.companylocationname || local?.companylocationname || '',
            currentlocationname: data.currentlocationname || local?.currentlocationname || '',
            nativelocationname: data.nativelocationname || local?.nativelocationname || '',
            city: data.currentlocationname ? data.currentlocationname.split(',')[0].trim() : (local?.city || ''),
            country: data.currentlocationname ? data.currentlocationname.split(',').pop().trim() : (local?.country || ''),
            salctc: data.salctc || local?.salctc || '',
            skillset: Array.isArray(data.skillset) && data.skillset.length > 0 ? data.skillset : (local?.skills || []),
            degreelevel: data.degreelevel || local?.degreelevel || '',
            degreename: data.degreename || local?.degreename || '',
            degreecollege: data.degreecollege || data.degreecollegename || local?.degreecollege || '',
            degreecollegename: data.degreecollege || data.degreecollegename || local?.degreecollegename || '',
            yearofgraduation: data.yearofgraduation || local?.yearofgraduation || '',
            mothertongue: data.mothertongue || local?.mothertongue || '',
            diet: data.diet || local?.diet || '',
            smokinghabit: data.smokinghabit || local?.smokinghabit || '',
            drinkinghabit: data.drinkinghabit || local?.drinkinghabit || '',
            exerciseroutine: data.exerciseroutine || local?.exerciseroutine || '',
            gameList: data.gameList || local?.gameList || '',
            hobbies: data.hobbies || local?.hobbies || '',
            petpreference: data.petpreference || local?.petpreference || '',
            partofngo: data.partofngo || local?.partofngo || '',
            currentreligion: data.currentreligion || local?.currentreligion || '',
            caste: data.caste || local?.caste || '',
            noofvipassana: data.noofvipassana || local?.noofvipassana || '',
            othermeditation: data.othermeditation || local?.othermeditation || '',
            familytype: data.familytype || local?.familytype || '',
            father: data.father || local?.father || '',
            mother: data.mother || local?.mother || '',
            noofsibling: data.noofsibling || local?.noofsibling || '',
            yourposition: data.yourposition || local?.yourposition || '',
            geneticdiseases: data.geneticdiseases || local?.geneticdiseases || '',
            photothumb1: (data.memberuuid === '568196ae-001b-414f-b9dc-09e34751a5c9' ? '/static/media/pallavi_forbes.png' : (data.photothumb1 || local?.photothumb1)),
            photothumb2: (data.memberuuid === '568196ae-001b-414f-b9dc-09e34751a5c9' ? (data.photothumb1 || local?.photothumb2) : (data.photothumb2 || local?.photothumb2)),
            photothumb3: data.photothumb3 || local?.photothumb3,
            photos: data.memberuuid === '568196ae-001b-414f-b9dc-09e34751a5c9'
              ? ['/static/media/pallavi_forbes.png', ...(apiPhotos.filter(p => !p.includes('pallavi_forbes')))]
              : (apiPhotos.length > 0 ? apiPhotos : (local?.photos || [])),
            linkedin: data.linkedin || local?.social?.linkedin || '',
            instagram: data.instagram || local?.social?.instagram || '',
            twitter: data.twitter || local?.social?.twitter || '',
            facebook: data.facebook || local?.social?.facebook || '',
            youtube: data.youtube || local?.social?.youtube || '',
            emailid: data.emailid || local?.emailid || 'Subscription_Required',
            phonenumber: data.phonenumber || local?.phonenumber || 'Subscription_Required',
            phonecountrycode: data.phonecountrycode || local?.phonecountrycode || '91',
            ismentor: data.membertype === 'Mentor' || (local && local.ismentor) || false,
            isOnline: true
          };
          setFetchedMember(normalized);
        }
      })
      .catch((err) => {
        console.warn('MettaMate live profile fetch error:', err);
      });
  }, [viewingMemberUuid, members]);

  // Search & Filter State for Community Directory
  const [searchText, setSearchText] = useState('');
  const [selectedRole, setSelectedRole] = useState('all');
  const [filters, setFilters] = useState({
    professions: [],
    countries: [],
    gender: '',
    roleAtMetta: '',
    companyName: '',
    degreecollege: '',
    minAge: '',
    maxAge: ''
  });
  const [filterModalOpen, setFilterModalOpen] = useState(false);

  // Selected Member for Profile Modal
  const [selectedMember, setSelectedMember] = useState(null);

  // Pagination State for Community Directory (12 cards = 3 full rows on desktop)
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 12;

  // Filter computation for Community Members
  const filteredMembers = useMemo(() => {
    return members.filter((member) => {
      if (searchText.trim()) {
        const query = searchText.toLowerCase().trim();
        const matchesName = `${member.firstname} ${member.lastname}`.toLowerCase().includes(query);
        const matchesProf = member.profession?.toLowerCase().includes(query);
        const matchesCompany = member.companyname?.toLowerCase().includes(query);
        const matchesCity = member.city?.toLowerCase().includes(query);
        const matchesCountry = member.country?.toLowerCase().includes(query);
        const matchesCollege = member.degreecollegename?.toLowerCase().includes(query);

        if (!matchesName && !matchesProf && !matchesCompany && !matchesCity && !matchesCountry && !matchesCollege) {
          return false;
        }
      }

      if (selectedRole === 'mentor' && !member.ismentor) return false;
      if (selectedRole === 'mentee' && !member.ismentee) return false;

      if (filters.roleAtMetta) {
        if (filters.roleAtMetta === 'mentor' && !member.ismentor) return false;
        if (filters.roleAtMetta === 'mentee' && !member.ismentee) return false;
      }

      if (filters.gender && String(member.gender) !== String(filters.gender)) return false;

      if (filters.professions.length > 0) {
        const hasProf = filters.professions.some(p =>
          member.profession?.toLowerCase().includes(p.toLowerCase())
        );
        if (!hasProf) return false;
      }

      if (filters.countries.length > 0) {
        const hasCountry = filters.countries.some(c =>
          member.country?.toLowerCase().includes(c.toLowerCase())
        );
        if (!hasCountry) return false;
      }

      if (filters.companyName.trim()) {
        const q = filters.companyName.toLowerCase().trim();
        if (!member.companyname?.toLowerCase().includes(q)) return false;
      }

      if (filters.degreecollege.trim()) {
        const q = filters.degreecollege.toLowerCase().trim();
        if (!member.degreecollegename?.toLowerCase().includes(q)) return false;
      }

      if (filters.minAge && member.age < Number(filters.minAge)) return false;
      if (filters.maxAge && member.age > Number(filters.maxAge)) return false;

      return true;
    });
  }, [members, searchText, selectedRole, filters]);

  const totalPages = Math.ceil(filteredMembers.length / pageSize) || 1;
  const paginatedMembers = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredMembers.slice(start, start + pageSize);
  }, [filteredMembers, currentPage, pageSize]);

  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (filters.professions.length > 0) count++;
    if (filters.countries.length > 0) count++;
    if (filters.gender) count++;
    if (filters.roleAtMetta) count++;
    if (filters.companyName) count++;
    if (filters.degreecollege) count++;
    if (filters.minAge || filters.maxAge) count++;
    return count;
  }, [filters]);

  const handleToggleLike = (memberuuid) => {
    setMembers((prev) =>
      prev.map((m) =>
        m.memberuuid === memberuuid ? { ...m, likedstatus: !m.likedstatus } : m
      )
    );
    if (selectedMember && selectedMember.memberuuid === memberuuid) {
      setSelectedMember((prev) => ({ ...prev, likedstatus: !prev.likedstatus }));
    }
  };

  const handleToggleConnect = (memberuuid) => {
    setMembers((prev) =>
      prev.map((m) => {
        if (m.memberuuid !== memberuuid) return m;
        const newStatus =
          m.connectionstatus === 'connected'
            ? 'connect'
            : m.connectionstatus === 'pending'
              ? 'connect'
              : 'connected';
        return { ...m, connectionstatus: newStatus };
      })
    );
    if (selectedMember && selectedMember.memberuuid === memberuuid) {
      setSelectedMember((prev) => ({
        ...prev,
        connectionstatus:
          prev.connectionstatus === 'connected' ? 'connect' : 'connected'
      }));
    }
  };

  const handleOpenChat = (member) => {
    setChatTargetMember(member || members[0]);
    setChatDrawerOpen(true);
  };

  const handleRemoveFilter = (key, value) => {
    setFilters((prev) => {
      if (Array.isArray(prev[key])) {
        return { ...prev, [key]: prev[key].filter((item) => item !== value) };
      }
      return { ...prev, [key]: '' };
    });
    setCurrentPage(1);
  };

  const handleViewMemberProfile = (member) => {
    setViewingMemberUuid(member.memberuuid);
    setFetchedMember(member);
    setActiveTab('profile');
    window.history.pushState({}, '', `/member/${member.memberuuid}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentMemberIndex = useMemo(() => {
    if (!viewingMemberUuid) return -1;
    return members.findIndex((m) => m.memberuuid === viewingMemberUuid);
  }, [viewingMemberUuid, members]);

  const handleNextMember = () => {
    if (currentMemberIndex >= 0 && currentMemberIndex < members.length - 1) {
      handleViewMemberProfile(members[currentMemberIndex + 1]);
    }
  };

  const handlePrevMember = () => {
    if (currentMemberIndex > 0) {
      handleViewMemberProfile(members[currentMemberIndex - 1]);
    }
  };

  const handleBackToDirectory = () => {
    setActiveTab('community');
    setViewingMemberUuid(null);
    window.history.pushState({}, '', '/cmmembers');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetFilters = () => {
    setSearchText('');
    setSelectedRole('all');
    setFilters({
      professions: [],
      countries: [],
      gender: '',
      roleAtMetta: '',
      companyName: '',
      degreecollege: '',
      minAge: '',
      maxAge: ''
    });
    setCurrentPage(1);
  };

  const handleOpenProfile = (memberToView = currentUser) => {
    const target = memberToView || currentUser;
    setFetchedMember(target);
    setViewingMemberUuid(target.memberuuid);
    setActiveTab('profile');
    window.history.pushState({}, '', `/member/${target.memberuuid}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTabChange = (tab) => {
    if (tab === 'profile') {
      handleOpenProfile(currentUser);
      return;
    }
    setActiveTab(tab);
    setViewingMemberUuid(null);
    const pathMap = {
      landing: '/',
      community: '/cmmembers',
      alliances: '/asmembers',
      mentorship: '/mentorship-page',
      jobs: '/job-listing',
      events: '/events',
      hotspot: '/hotspot',
      about: '/aboutus'
    };
    window.history.pushState({}, '', pathMap[tab] || '/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Full-Screen Landing Page View (Edge-to-edge, 100vw, no sidebar or grey margins)
  if (activeTab === 'landing') {
    return (
      <div className="min-h-screen w-full bg-white text-slate-800 font-sans selection:bg-blue-100 selection:text-blue-900">
        <LandingPage
          onNavigate={handleTabChange}
          onOpenAuth={() => setAuthModalOpen(true)}
        />

        {/* Global Modals for Landing Page */}
        <AuthModal
          isOpen={authModalOpen}
          onClose={() => setAuthModalOpen(false)}
          onSuccess={() => setAuthModalOpen(false)}
        />
        <FilterModal
          isOpen={filterModalOpen}
          onClose={() => setFilterModalOpen(false)}
          filters={filters}
          onApplyFilters={(newFilters) => {
            setFilters(newFilters);
            setCurrentPage(1);
          }}
          onResetFilters={handleResetFilters}
        />
        <MemberProfileModal
          member={selectedMember}
          isOpen={!!selectedMember}
          onClose={() => setSelectedMember(null)}
          onOpenChat={handleOpenChat}
        />
        <ChatDrawer
          isOpen={chatDrawerOpen}
          onClose={() => setChatDrawerOpen(false)}
          targetMember={chatTargetMember}
          currentUser={currentUser}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#ebf4fd] text-slate-800 font-sans">
      {/* Top Floating Segmented Capsule Navbar Everywhere */}
      <Navbar
        activeTab={activeTab}
        onTabChange={handleTabChange}
        currentUser={currentUser}
        onOpenAuth={() => setAuthModalOpen(true)}
        onOpenChat={() => handleOpenChat(members[0])}
        onOpenProfile={handleOpenProfile}
      />

      {/* Main Page Area (Full width, no left sidebar margin) */}
      <div className="flex-1 flex flex-col min-w-0 bg-[#ebf4fd]">
        <main className="flex-1 max-w-[1400px] w-full mx-auto px-3 sm:px-6 py-5">

          {/* View 2: Community Members Directory (Exact /cmmembers) */}
          {activeTab === 'community' && (
            <div className="space-y-4">
              <FindPeopleHeader totalCount={filteredMembers.length} />

              <SearchFilterBar
                searchText={searchText}
                onSearchChange={(text) => {
                  setSearchText(text);
                  setCurrentPage(1);
                }}
                selectedRole={selectedRole}
                onRoleSelect={(role) => {
                  setSelectedRole(role);
                  setCurrentPage(1);
                }}
                activeFiltersCount={activeFiltersCount}
                onOpenFilterModal={() => setFilterModalOpen(true)}
                onResetFilters={handleResetFilters}
                filters={filters}
                onRemoveFilter={handleRemoveFilter}
                totalResults={filteredMembers.length}
              />

              {paginatedMembers.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-5">
                  {paginatedMembers.map((member) => (
                    <MemberCard
                      key={member.memberuuid}
                      member={member}
                      onCardClick={(m) => handleViewMemberProfile(m)}
                      onToggleLike={handleToggleLike}
                      onToggleConnect={handleToggleConnect}
                    />
                  ))}
                </div>
              ) : (
                <div className="bg-white rounded-2xl border border-slate-200/80 p-12 text-center my-8 shadow-[0_2px_12px_rgba(0,0,0,0.02)]">
                  <div className="w-14 h-14 rounded-2xl bg-slate-100 text-slate-500 flex items-center justify-center mx-auto mb-4 border border-slate-200/60">
                    <Users size={26} strokeWidth={1.8} />
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-1">
                    No Community Members Found
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 max-w-md mx-auto mb-5 font-normal">
                    We couldn't find any members matching your current filters. Try resetting your search terms or clearing applied filters.
                  </p>
                  <button
                    onClick={handleResetFilters}
                    className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-slate-900 hover:bg-black transition-all shadow-xs"
                  >
                    Reset All Filters
                  </button>
                </div>
              )}

              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                totalResults={filteredMembers.length}
                pageSize={pageSize}
                onPageChange={(page) => {
                  setCurrentPage(page);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            </div>
          )}

          {/* View 3: Alliance Seeker (Matrimony /asmembers) */}
          {activeTab === 'alliances' && (
            <AllianceSeekerView
              members={members}
              onCardClick={(m) => handleViewMemberProfile(m)}
              onToggleLike={handleToggleLike}
              onToggleConnect={handleToggleConnect}
            />
          )}

          {/* View 4: Mentorship Hub (/mentorship-page) */}
          {activeTab === 'mentorship' && (
            <MentorshipView
              mentors={members}
              domains={domains}
              onCardClick={(m) => handleViewMemberProfile(m)}
              onToggleLike={handleToggleLike}
              onToggleConnect={handleToggleConnect}
            />
          )}

          {/* View 5: Jobs Board (/job-listing) */}
          {activeTab === 'jobs' && (
            <JobsView jobs={jobs} />
          )}

          {/* View 6: Events & Summits (/events) */}
          {activeTab === 'events' && (
            <EventsView events={events} />
          )}

          {/* View 7: HotSpot Discussions (/hotspot) */}
          {activeTab === 'hotspot' && (
            <HotSpotView currentUser={currentUser} />
          )}

          {/* View 8: About Us (/aboutus) */}
          {activeTab === 'about' && (
            <AboutUsView />
          )}

          {/* View 9: Dedicated Modern Member Profile (/member/:memberuuid) */}
          {activeTab === 'profile' && (
            <MemberProfileView
              member={fetchedMember || members.find((m) => m.memberuuid === viewingMemberUuid) || members[0]}
              allMembers={members}
              onSelectMember={(m) => handleViewMemberProfile(m)}
              onBack={handleBackToDirectory}
              onToggleLike={handleToggleLike}
              onToggleConnect={handleToggleConnect}
              onOpenChat={handleOpenChat}
              onNextMember={currentMemberIndex < members.length - 1 ? handleNextMember : null}
              onPrevMember={currentMemberIndex > 0 ? handlePrevMember : null}
            />
          )}

        </main>

        {/* Footer */}
        <Footer onTabChange={setActiveTab} />
      </div>

      {/* Global Filter Modal */}
      <FilterModal
        isOpen={filterModalOpen}
        onClose={() => setFilterModalOpen(false)}
        filters={filters}
        onApplyFilters={(newFilters) => {
          setFilters(newFilters);
          setCurrentPage(1);
        }}
        onResetFilters={handleResetFilters}
      />

      {/* Global Member Profile Details Modal */}
      <MemberProfileModal
        member={selectedMember}
        isOpen={!!selectedMember}
        onClose={() => setSelectedMember(null)}
        onToggleLike={handleToggleLike}
        onToggleConnect={handleToggleConnect}
      />

      {/* Global Auth / Login Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onLoginSuccess={(user) => {
          setCurrentUser(user);
          alert(`Welcome back, ${user.firstname}!`);
        }}
      />

      {/* Direct Messaging Drawer */}
      <ChatDrawer
        isOpen={chatDrawerOpen}
        onClose={() => setChatDrawerOpen(false)}
        targetMember={chatTargetMember}
        currentUser={currentUser}
      />
    </div>
  );
}
