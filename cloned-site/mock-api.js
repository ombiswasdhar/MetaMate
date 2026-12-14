/**
 * MettaMate Comprehensive Local Mock API & Demo Interceptor
 * Intercepts calls to https://api.mettamate.ai in XMLHttpRequest and fetch
 * Provides realistic Ambedkarite community data for all platform pages:
 * - /cmmembers (Community Members Directory - "Find Our People")
 * - /asmembers (Alliance Seekers - Matrimony)
 * - /mentorship (Mentorship Program Hub)
 * - /job-listing (Jobs & Careers)
 * - /events (Events & Webinars)
 * - /hotspot (Community Forum & Discussions)
 * - /my-network (Connections & Network)
 */
(function () {
  console.log('[MettaMate Demo] Initializing local comprehensive mock API interceptor...');

  // 1. Initialize local demo user if not present
  const DEMO_USER = {
    memberid: 999,
    memberuuid: 'demo-user-mettamate-999',
    firstname: 'Dr. Siddharth',
    lastname: 'Kamble',
    email: 'siddharth.kamble@mettamate.org',
    phone: '+91 9823012345',
    gendercode: 1,
    gender: 'Male',
    membertypeid: 4, // 4 = Community Member
    validsubscriber: 1,
    subscription: 'Premium Member',
    role: 'member',
    city: 'Pune',
    state: 'Maharashtra',
    country: 'India',
    profession: 'Senior Research Scientist',
    companyname: 'National Chemical Laboratory',
    degreecollegename: 'IISc Bangalore',
    profilepicture: '/static/media/mentor5n.42ae97529d2079770412.jpg',
    photothumb1: '/static/media/mentor5n.42ae97529d2079770412.jpg'
  };

  if (!localStorage.getItem('configurationData')) {
    localStorage.setItem('configurationData', JSON.stringify(DEMO_USER));
    localStorage.setItem('memberUUID', DEMO_USER.memberuuid);
    localStorage.setItem('token', 'demo-jwt-token-mettamate-local');
    console.log('[MettaMate Demo] Auto-seeded demo session for Community Member.');
  }

  // 2. Comprehensive Community Members & Alliance Seekers dataset
  const COMMUNITY_MEMBERS = [
    {
      memberid: 100,
      memberuuid: '0063d3a3-9d3d-4efa-aac2-d08a166eb2bb',
      firstname: 'Siddardha',
      lastname: 'Nelapudi',
      member_name: 'Siddardha Nelapudi',
      gender: 'Male',
      gendercode: 1,
      height: '5.9',
      weight: '74',
      age: 28,
      currentage: 28,
      dob: '1997-04-14',
      bloodgroup: 3,
      haircolor: 1,
      eyecolor: 1,
      complexion: 'Wheatish',
      complexioncode: '2',
      membertype: 'Community Member',
      membertypeid: 4,
      photothumb1: '/static/media/siddardha_1.jpg',
      photothumb2: '/static/media/siddardha_2.jpg',
      photothumb3: '/static/media/siddardha_3.jpg',
      jobtitle: 'Senior Financial Analyst',
      jobprofession: 'Management',
      jobprofessioncode: 6,
      companyname: 'Amazon',
      companylocationname: 'Bellevue, Washington, United States',
      salctc: '$150,000',
      skillset: ['91', '105'],
      degreelevel: 'Masters',
      degreelevelcode: 2,
      degreecollege: 'Boston University',
      degreecollegename: 'Boston University',
      yearofgraduation: 2025,
      currentlocationname: 'Bellevue, Washington, United States',
      nativelocationname: 'Hyderabad, Telangana, India',
      city: 'Bellevue',
      state: 'Washington',
      country: 'United States',
      mothertongue: 'English',
      mothertonguecode: 1,
      familytype: 'Nuclear',
      diet: 'Vegetarian',
      smokinghabit: 'Non-smoker',
      drinkinghabit: 'Social / Occasional',
      exerciseroutine: 'Regular Running & Gym',
      hobbies: 'Ambedkarite Literature, Chess, Hiking',
      currentreligion: 'Buddhist',
      caste: 'Ambedkarite',
      noofvipassana: 1,
      othermeditation: 'Mindfulness & Metta Bhavana',
      partofngo: 'Ambedkarite Global Fellowship',
      linkedin: 'https://linkedin.com/in/nelapudi',
      emailid: 'siddardha.nelapudi@mettamate.ai',
      phonenumber: '+1 (425) 555-0194',
      likedstatus: 0,
      connectionstatus: 'connect',
      ismentor: true,
      mentorstatus: 'APPROVED',
      ismentee: false,
      menteestatus: '',
      profession: 'Senior Financial Analyst',
      viewedTimeAgo: 'Just now',
      isOnline: true,
      lastSeenAt: 'Online now',
      bio: 'Senior Financial Analyst at Amazon based in Bellevue, WA. Passionate about community economic empowerment, financial literacy mentoring, and building strong Ambedkarite networks globally. Alum of Boston University.'
    },
    {
      memberid: 101,
      memberuuid: 'mem-101-anand-teltumbde',
      firstname: 'Anand',
      lastname: 'Gaikwad',
      gender: 1,
      gendercode: 1,
      height: 5.9,
      age: 33,
      photothumb1: '/static/media/mentor1.1e6dfc53d62020a67142.jpg',
      photothumb2: '/static/media/mentor3.bead5718bd1f21023085.jpg',
      photothumb3: '/static/media/mentor4.ec4c8028b646d109b83f.jpg',
      likedstatus: 0,
      connectionstatus: 'connect',
      ismentor: true,
      mentorstatus: 'APPROVED',
      ismentee: false,
      menteestatus: '',
      profession: 'Staff Software Engineer',
      companyname: 'Google India',
      degreecollegename: 'IIT Bombay',
      degreelevel: 'Master of Technology',
      city: 'Bengaluru',
      state: 'Karnataka',
      country: 'India',
      viewedTimeAgo: '15m ago',
      isOnline: true,
      lastSeenAt: 'Online now',
      bio: 'Staff engineer working on large-scale distributed systems and cloud infrastructure. Passionate about mentoring Dalit-Bahujan youth in engineering and competitive programming.'
    },
    {
      memberid: 102,
      memberuuid: 'mem-102-pallavi-k',
      firstname: 'Dr. Pallavi',
      lastname: 'G. K.',
      member_name: 'Dr. Pallavi G. K.',
      membertype: 'Community Member',
      membertypeid: 4,
      gender: 2,
      gendercode: 2,
      height: 5.6,
      age: 31,
      dob: null,
      photothumb1: '/static/media/pallaviGK2.fe8261187ffa888a8744.png',
      photothumb2: '/static/media/DrPallaviCutHead.9c96c70601e8ce9a8ec6.jpg',
      photothumb3: '/static/media/about2.0a1a4666c800af9af558.png',
      photos: [
        '/static/media/pallaviGK2.fe8261187ffa888a8744.png',
        '/static/media/DrPallaviCutHead.9c96c70601e8ce9a8ec6.jpg',
        '/static/media/about2.0a1a4666c800af9af558.png'
      ],
      likedstatus: 0,
      connectionstatus: 'connect',
      ismentor: true,
      mentorstatus: 'ACTIVE',
      ismentee: false,
      menteestatus: '',
      profession: 'Doctor',
      jobprofession: 'Doctor',
      jobtitle: 'Co-Founder, MettaMate',
      companyname: 'MettaMate',
      companylocationname: 'Not Specified',
      degreecollegename: 'Raghiv Gandhi University of health sciences',
      degreecollege: 'Raghiv Gandhi University of health sciences',
      degreelevel: 'Masters',
      degreename: 'Masters',
      salctc: 'Not Specified',
      city: 'Mysuru',
      state: 'Karnataka',
      country: 'India',
      currentlocationname: 'Mysuru, Karnataka, India',
      nativelocationname: 'Mysuru, Karnataka, India',
      complexion: 'Wheatish',
      weight: '65',
      bloodgroup: 'O+',
      haircolor: 'Brown',
      eyecolor: 'Black',
      languages: 'English',
      mothertongue: 'English',
      currentreligion: 'No Religion',
      caste: 'Not Specified',
      noofvipassana: 0,
      othermeditation: 'Not Specified',
      partofngo: 'Not Associated Yet',
      familytype: 'Not Specified',
      father: 'Not Specified',
      mother: 'Not Specified',
      noofsibling: 0,
      yourposition: 0,
      geneticdiseases: 'Not Specified',
      diet: 'Not Specified',
      smokinghabit: 'NA',
      drinkinghabit: 'NA',
      exerciseroutine: 'Not Specified',
      gameList: 'Not Specified',
      hobbies: 'Not Specified',
      petpreference: 'Not Specified',
      emailid: 'Connect First',
      phonenumber: 'Connect First',
      phonecountrycode: '91',
      facebook: 'https://www.facebook.com',
      instagram: 'https://www.instagram.com',
      twitter: 'https://x.com',
      linkedin: 'https://www.linkedin.com',
      youtube: 'https://www.youtube.com',
      viewedTimeAgo: '1h ago',
      isOnline: true,
      lastSeenAt: 'Online now',
      bio: 'Co-Founder at MettaMate. Doctor dedicated to community health education, preventive healthcare, and empowering individuals through holistic wellness and meaningful connections.'
    },
    {
      memberid: 103,
      memberuuid: 'mem-103-rohit-meshram',
      firstname: 'Rohit',
      lastname: 'Meshram',
      gender: 1,
      gendercode: 1,
      height: 5.11,
      age: 28,
      photothumb1: '/static/media/mentor4.ec4c8028b646d109b83f.jpg',
      photothumb2: '/static/media/maleAIIamge1.47d4cc351a9109a6ba81.png',
      photothumb3: '/static/media/mentor1.1e6dfc53d62020a67142.jpg',
      likedstatus: 0,
      connectionstatus: 'connect',
      ismentor: false,
      mentorstatus: '',
      ismentee: true,
      menteestatus: 'APPROVED',
      profession: 'Product Designer (UI/UX)',
      companyname: 'Swiggy',
      degreecollegename: 'NID Ahmedabad',
      degreelevel: 'B.Des',
      city: 'Hyderabad',
      state: 'Telangana',
      country: 'India',
      viewedTimeAgo: '3h ago',
      isOnline: false,
      lastSeenAt: '2 hours ago',
      bio: 'Product designer focusing on user research, design systems, and inclusive design principles. Learning full-stack design engineering.'
    },
    {
      memberid: 104,
      memberuuid: 'mem-104-prachi-sonar',
      firstname: 'Adv. Prachi',
      lastname: 'Thorat',
      gender: 2,
      gendercode: 2,
      height: 5.5,
      age: 35,
      photothumb1: '/static/media/femaleAIImage3D.0d4b02a1efa7fcc54745.jpg',
      photothumb2: '/static/media/DrPallaviCutHead.9c96c70601e8ce9a8ec6.jpg',
      photothumb3: '/static/media/about2.0a1a4666c800af9af558.png',
      likedstatus: 0,
      connectionstatus: 'pending',
      ismentor: true,
      mentorstatus: 'APPROVED',
      ismentee: false,
      menteestatus: '',
      profession: 'Constitutional Lawyer',
      companyname: 'High Court of Bombay',
      degreecollegename: 'NLSIU Bengaluru',
      degreelevel: 'LL.M Constitutional Law',
      city: 'Nagpur',
      state: 'Maharashtra',
      country: 'India',
      viewedTimeAgo: '5h ago',
      isOnline: true,
      lastSeenAt: 'Online now',
      bio: 'Constitutional law advocate defending human rights, civil liberties, and labor laws. Regular contributor to legal aid societies.'
    },
    {
      memberid: 105,
      memberuuid: 'mem-105-amit-bhadke',
      firstname: 'Amit',
      lastname: 'Bhadke',
      gender: 1,
      gendercode: 1,
      height: 5.8,
      age: 32,
      photothumb1: '/static/media/mentor3.bead5718bd1f21023085.jpg',
      photothumb2: '/static/media/mentor5n.42ae97529d2079770412.jpg',
      photothumb3: '/static/media/mentor1.1e6dfc53d62020a67142.jpg',
      likedstatus: 1,
      connectionstatus: 'connect',
      ismentor: true,
      mentorstatus: 'ACTIVE',
      ismentee: false,
      menteestatus: '',
      profession: 'VP of Engineering',
      companyname: 'Fintech Unicorn (Stripe Alumni)',
      degreecollegename: 'IIT Delhi',
      degreelevel: 'B.Tech Computer Science',
      city: 'London',
      state: 'England',
      country: 'United Kingdom',
      viewedTimeAgo: '1d ago',
      isOnline: false,
      lastSeenAt: 'Yesterday',
      bio: 'Engineering leader based in London. Passionate about building global tech networks and funding scholarships for first-generation scholars.'
    },
    {
      memberid: 106,
      memberuuid: 'mem-106-deepali-wankhede',
      firstname: 'Deepali',
      lastname: 'Wankhede',
      gender: 2,
      gendercode: 2,
      height: 5.6,
      age: 29,
      photothumb1: '/static/media/about2.0a1a4666c800af9af558.png',
      photothumb2: '/static/media/DrPallaviCutHead.9c96c70601e8ce9a8ec6.jpg',
      photothumb3: '/static/media/femaleAIImage3D.0d4b02a1efa7fcc54745.jpg',
      likedstatus: 0,
      connectionstatus: 'connect',
      ismentor: false,
      mentorstatus: '',
      ismentee: true,
      menteestatus: 'ACTIVE',
      profession: 'Data Analyst & BI Consultant',
      companyname: 'Deloitte',
      degreecollegename: 'Pune University',
      degreelevel: 'M.Sc Statistics',
      city: 'Pune',
      state: 'Maharashtra',
      country: 'India',
      viewedTimeAgo: '2d ago',
      isOnline: true,
      lastSeenAt: 'Online now',
      bio: 'Data analyst specialized in financial forecasting and predictive analytics. Looking to collaborate on social data science initiatives.'
    },
    {
      memberid: 107,
      memberuuid: 'mem-107-milind-sasane',
      firstname: 'Milind',
      lastname: 'Sasane',
      gender: 1,
      gendercode: 1,
      height: 6.0,
      age: 38,
      photothumb1: '/static/media/datasahebTandale2.80ee50d85881d3bded8a.png',
      photothumb2: '/static/media/mentor1.1e6dfc53d62020a67142.jpg',
      photothumb3: '/static/media/mentor5n.42ae97529d2079770412.jpg',
      likedstatus: 0,
      connectionstatus: 'connected',
      ismentor: true,
      mentorstatus: 'APPROVED',
      ismentee: false,
      menteestatus: '',
      profession: 'Civil Servant (IAS)',
      companyname: 'Government of India',
      degreecollegename: 'Jawaharlal Nehru University',
      degreelevel: 'M.A. Economics',
      city: 'New Delhi',
      state: 'Delhi',
      country: 'India',
      viewedTimeAgo: '6h ago',
      isOnline: false,
      lastSeenAt: '3 hours ago',
      bio: 'Civil servant working on public policy, rural development, and education reforms. Active mentor for UPSC and public administration aspirants.'
    },
    {
      memberid: 108,
      memberuuid: 'mem-108-snehal-more',
      firstname: 'Snehal',
      lastname: 'More',
      gender: 2,
      gendercode: 2,
      height: 5.3,
      age: 27,
      photothumb1: '/static/media/DrPallaviCutHead.9c96c70601e8ce9a8ec6.jpg',
      photothumb2: '/static/media/femaleAIImage3D.0d4b02a1efa7fcc54745.jpg',
      photothumb3: '/static/media/about2.0a1a4666c800af9af558.png',
      likedstatus: 1,
      connectionstatus: 'connect',
      ismentor: false,
      mentorstatus: '',
      ismentee: true,
      menteestatus: 'APPROVED',
      profession: 'Machine Learning Engineer',
      companyname: 'Amazon Web Services (AWS)',
      degreecollegename: 'Carnegie Mellon University',
      degreelevel: 'M.S. in Computer Science',
      city: 'Seattle',
      state: 'Washington',
      country: 'United States',
      viewedTimeAgo: '4h ago',
      isOnline: true,
      lastSeenAt: 'Online now',
      bio: 'Working on LLM fine-tuning and natural language processing at AWS. Passionate about empowering women in STEM and community mentorship.'
    },
    {
      memberid: 109,
      memberuuid: 'mem-109-vikram-sawant',
      firstname: 'Prof. Vikram',
      lastname: 'Sawant',
      gender: 1,
      gendercode: 1,
      height: 5.10,
      age: 36,
      photothumb1: '/static/media/mentor5n.42ae97529d2079770412.jpg',
      photothumb2: '/static/media/mentor3.bead5718bd1f21023085.jpg',
      photothumb3: '/static/media/mentor4.ec4c8028b646d109b83f.jpg',
      likedstatus: 0,
      connectionstatus: 'connect',
      ismentor: true,
      mentorstatus: 'APPROVED',
      ismentee: false,
      menteestatus: '',
      profession: 'Professor of Sociology',
      companyname: 'Columbia University',
      degreecollegename: 'Oxford University',
      degreelevel: 'Ph.D. in Social Sciences',
      city: 'New York',
      state: 'New York',
      country: 'United States',
      viewedTimeAgo: '8h ago',
      isOnline: false,
      lastSeenAt: '5 hours ago',
      bio: 'Author and academic researcher focusing on Dr. B.R. Ambedkar’s philosophical legacy, global caste studies, and civil rights movements.'
    },
    {
      memberid: 110,
      memberuuid: 'mem-110-sunita-kharat',
      firstname: 'Sunita',
      lastname: 'Kharat',
      gender: 2,
      gendercode: 2,
      height: 5.5,
      age: 34,
      photothumb1: '/static/media/femaleAIImage3D.0d4b02a1efa7fcc54745.jpg',
      photothumb2: '/static/media/DrPallaviCutHead.9c96c70601e8ce9a8ec6.jpg',
      photothumb3: '/static/media/about2.0a1a4666c800af9af558.png',
      likedstatus: 0,
      connectionstatus: 'connect',
      ismentor: true,
      mentorstatus: 'ACTIVE',
      ismentee: true,
      menteestatus: 'ACTIVE',
      profession: 'Chartered Accountant (FCA)',
      companyname: 'KPMG',
      degreecollegename: 'ICAI',
      degreelevel: 'Fellow Chartered Accountant',
      city: 'Mumbai',
      state: 'Maharashtra',
      country: 'India',
      viewedTimeAgo: '12h ago',
      isOnline: true,
      lastSeenAt: 'Online now',
      bio: 'Audit partner advising Fortune 500 enterprises. Financial literacy advocate conducting free tax and investment workshops for startups and students.'
    },
    {
      memberid: 111,
      memberuuid: 'mem-111-prakash-ingale',
      firstname: 'Prakash',
      lastname: 'Ingale',
      gender: 1,
      gendercode: 1,
      height: 5.7,
      age: 30,
      photothumb1: '/static/media/mentor1.1e6dfc53d62020a67142.jpg',
      photothumb2: '/static/media/mentor4.ec4c8028b646d109b83f.jpg',
      photothumb3: '/static/media/mentor3.bead5718bd1f21023085.jpg',
      likedstatus: 0,
      connectionstatus: 'connect',
      ismentor: false,
      mentorstatus: '',
      ismentee: true,
      menteestatus: 'APPROVED',
      profession: 'Principal Cloud Architect',
      companyname: 'Microsoft Azure',
      degreecollegename: 'COEP Pune',
      degreelevel: 'B.E. Computer Engineering',
      city: 'San Jose',
      state: 'California',
      country: 'United States',
      viewedTimeAgo: '1d ago',
      isOnline: true,
      lastSeenAt: 'Online now',
      bio: 'Cloud architecture expert helping enterprises modernize legacy monoliths to Kubernetes and serverless frameworks.'
    },
    {
      memberid: 112,
      memberuuid: 'mem-112-aarti-pagare',
      firstname: 'Dr. Aarti',
      lastname: 'Pagare',
      gender: 2,
      gendercode: 2,
      height: 5.4,
      age: 32,
      photothumb1: '/static/media/about2.0a1a4666c800af9af558.png',
      photothumb2: '/static/media/femaleAIImage3D.0d4b02a1efa7fcc54745.jpg',
      photothumb3: '/static/media/DrPallaviCutHead.9c96c70601e8ce9a8ec6.jpg',
      likedstatus: 1,
      connectionstatus: 'connected',
      ismentor: true,
      mentorstatus: 'APPROVED',
      ismentee: false,
      menteestatus: '',
      profession: 'Biotech Research Scientist',
      companyname: 'Novartis',
      degreecollegename: 'ETH Zurich',
      degreelevel: 'Ph.D. Molecular Biology',
      city: 'Basel',
      state: 'Basel-Stadt',
      country: 'Switzerland',
      viewedTimeAgo: '2h ago',
      isOnline: false,
      lastSeenAt: '4 hours ago',
      bio: 'Oncology therapeutics researcher. Dedicated to connecting diaspora researchers with institutions across the global south.'
    }
  ];

  // 3. Jobs Dataset
  const MOCK_JOBS = [
    {
      jobuuid: 'job-001',
      title: 'Senior Frontend Engineer (React/TypeScript)',
      companyname: 'MettaTech Global',
      companylogo: '/static/media/FinalLogoMM.14c968b5e9dcc9c0b6ca6feafb487dfc.svg',
      location: 'Bengaluru / Remote',
      salary: '₹28,00,000 - ₹38,00,000',
      experience: '4-7 years',
      type: 'Full-time',
      postedAgo: '2 days ago',
      description: 'Looking for a passionate frontend engineer to build next-generation community tools for millions of users worldwide.'
    },
    {
      jobuuid: 'job-002',
      title: 'AI / LLM Research Engineer',
      companyname: 'Cognitive Nexus',
      companylogo: '/static/media/scientist.d66292ee0b0230fa887b.png',
      location: 'Pune / Hybrid',
      salary: '₹35,00,000 - ₹50,00,000',
      experience: '3-6 years',
      type: 'Full-time',
      postedAgo: '3 days ago',
      description: 'Train and fine-tune open weights models for multilingual semantic understanding and agentic workflows.'
    },
    {
      jobuuid: 'job-003',
      title: 'Associate Counsel (Intellectual Property & Contracts)',
      companyname: 'Ambedkar Legal Associates',
      companylogo: '/static/media/lawyer.758ba1604332a06d8c57.png',
      location: 'New Delhi / On-site',
      salary: '₹18,00,000 - ₹24,00,000',
      experience: '2-5 years',
      type: 'Full-time',
      postedAgo: '5 days ago',
      description: 'Draft commercial agreements, manage IP registrations, and support litigation matters across India.'
    }
  ];

  // 4. Events Dataset
  const MOCK_EVENTS = [
    {
      eventuuid: 'event-001',
      title: 'Global Ambedkarite Leaders Summit 2026',
      date: 'April 14, 2026',
      time: '10:00 AM IST',
      location: 'Hybrid / Online & Constitution Club, New Delhi',
      organizer: 'MettaMate Movement & International Ambedkarite Forum',
      category: 'Conference',
      thumbnail: '/static/media/defaultEvent1.e29f135abb2f8c0f39fa.png',
      seatsLeft: 120,
      description: 'Annual gathering of scholars, scientists, entrepreneurs, and policy leaders addressing education and economic empowerment.'
    },
    {
      eventuuid: 'event-002',
      title: 'Masterclass: Securing Prestigious Scholarships Abroad',
      date: 'May 10, 2026',
      time: '6:30 PM IST',
      location: 'Online Webinar (Zoom)',
      organizer: 'MettaMate Mentorship Wing',
      category: 'Education & Mentorship',
      thumbnail: '/static/media/postAnEventPoster.6dac1888c55b4059aa99.png',
      seatsLeft: 45,
      description: 'Comprehensive guide to winning Chevening, Fulbright, DAAD, and Commonwealth scholarships by alumni scholars.'
    }
  ];

  // 5. Search and filter logic for members
  function filterMembers(criteria, pageNo = 1, pageSize = 20) {
    let filtered = [...COMMUNITY_MEMBERS];

    if (criteria) {
      if (criteria.searchText) {
        const query = criteria.searchText.toLowerCase().trim();
        filtered = filtered.filter(m =>
          (m.firstname && m.firstname.toLowerCase().includes(query)) ||
          (m.lastname && m.lastname.toLowerCase().includes(query)) ||
          (m.profession && m.profession.toLowerCase().includes(query)) ||
          (m.companyname && m.companyname.toLowerCase().includes(query)) ||
          (m.city && m.city.toLowerCase().includes(query)) ||
          (m.country && m.country.toLowerCase().includes(query)) ||
          (m.degreecollegename && m.degreecollegename.toLowerCase().includes(query))
        );
      }

      if (criteria.gender !== undefined && criteria.gender !== null && criteria.gender !== '') {
        const g = Number(criteria.gender);
        filtered = filtered.filter(m => m.gender === g || m.gendercode === g);
      }

      if (criteria.professions && criteria.professions.length > 0) {
        filtered = filtered.filter(m =>
          criteria.professions.some(p => m.profession.toLowerCase().includes(p.toLowerCase()))
        );
      }

      if (criteria.countries && criteria.countries.length > 0) {
        filtered = filtered.filter(m =>
          criteria.countries.some(c => m.country.toLowerCase().includes(c.toLowerCase()))
        );
      }

      if (criteria.roleAtMetta) {
        const role = criteria.roleAtMetta.toLowerCase();
        if (role === 'mentor') {
          filtered = filtered.filter(m => m.ismentor);
        } else if (role === 'mentee') {
          filtered = filtered.filter(m => m.ismentee);
        }
      }

      if (criteria.companyName) {
        const c = criteria.companyName.toLowerCase();
        filtered = filtered.filter(m => m.companyname && m.companyname.toLowerCase().includes(c));
      }

      if (criteria.degreecollege) {
        const col = criteria.degreecollege.toLowerCase();
        filtered = filtered.filter(m => m.degreecollegename && m.degreecollegename.toLowerCase().includes(col));
      }

      if (criteria.minAge) {
        filtered = filtered.filter(m => m.age >= Number(criteria.minAge));
      }
      if (criteria.maxAge) {
        filtered = filtered.filter(m => m.age <= Number(criteria.maxAge));
      }
    }

    const totalRecords = filtered.length;
    const totalPages = Math.max(1, Math.ceil(totalRecords / pageSize));
    const start = (pageNo - 1) * pageSize;
    const pageMembers = filtered.slice(start, start + pageSize);

    return {
      members: pageMembers,
      pagination: {
        totalRecords,
        totalPages,
        currentPage: pageNo,
        pageSize
      }
    };
  }

  // 6. API Mock Router
  function handleApiRequest(url, method, body) {
    const cleanUrl = url.replace(/^https?:\/\/api\.mettamate\.ai\/?/, '');
    console.log(`[MettaMate Mock API] ${method} ${cleanUrl}`, body || '');

    // Community Members
    if (cleanUrl.includes('membersmgmt/getCommunityMembers')) {
      const data = typeof body === 'string' ? JSON.parse(body || '{}') : (body || {});
      const result = filterMembers(data.searchCriteria, data.pageNo || 1, data.pageSize || 20);
      return { status: 200, data: result };
    }

    // Alliance Seekers (Matrimony)
    if (cleanUrl.includes('membersmgmt/getAllianceSeekers') || cleanUrl.includes('members/new_getAllianceSeekers')) {
      const data = typeof body === 'string' ? JSON.parse(body || '{}') : (body || {});
      const result = filterMembers(data.searchCriteria, data.pageNo || 1, data.pageSize || 20);
      return { 
        status: 200, 
        data: {
          ...result,
          details: result.members,
          totalCount: result.pagination.totalRecords
        } 
      };
    }

    // Member public share profile
    if (cleanUrl.includes('share/member/')) {
      const parts = cleanUrl.split('share/member/')[1]?.split('/');
      const uuid = parts ? parts[0] : '';
      const member = COMMUNITY_MEMBERS.find(m => m.memberuuid === uuid) || COMMUNITY_MEMBERS[0];
      return { 
        status: 200, 
        data: { 
          ...member, 
          is_public_preview: true,
          member_name: `${member.firstname} ${member.lastname}`
        } 
      };
    }

    // Member profile details
    if (cleanUrl.match(/^members\/(?:fulldetails\/)?([^/?#]+)/)) {
      const match = cleanUrl.match(/^members\/(?:fulldetails\/)?([^/?#]+)/);
      const uuid = match[1];
      const member = COMMUNITY_MEMBERS.find(m => m.memberuuid === uuid) || COMMUNITY_MEMBERS[0];
      return { status: 200, data: { ...member, details: member } };
    }

    // Auth
    if (cleanUrl.includes('auth/authenticatetoken') || cleanUrl.includes('auth/verify')) {
      return { status: 200, data: { success: true, user: DEMO_USER } };
    }

    // Profile Visits
    if (cleanUrl.includes('profilevisit/profilevisits')) {
      return { status: 200, data: { success: true, message: 'Profile visit recorded' } };
    }

    // Connections List
    if (cleanUrl.includes('connection/list') || cleanUrl.includes('getConnectedMembers')) {
      return { status: 200, data: { connections: [COMMUNITY_MEMBERS[1], COMMUNITY_MEMBERS[6]] } };
    }

    // Favourites List
    if (cleanUrl.includes('members/favourites/list')) {
      return { status: 200, data: { favourites: [COMMUNITY_MEMBERS[1], COMMUNITY_MEMBERS[4]] } };
    }

    // Unread messages
    if (cleanUrl.includes('messages/unread')) {
      return { status: 200, data: { unreadCount: 2 } };
    }

    // Jobs
    if (cleanUrl.includes('jobmgmt/fetchCategories')) {
      return {
        status: 200,
        data: [
          { categoryid: 1, categoryname: 'Software & Technology' },
          { categoryid: 2, categoryname: 'Data Science & AI' },
          { categoryid: 3, categoryname: 'Healthcare & Life Sciences' },
          { categoryid: 4, categoryname: 'Legal & Compliance' },
          { categoryid: 5, categoryname: 'Finance & Banking' },
          { categoryid: 6, categoryname: 'Education & Research' }
        ]
      };
    }

    if (cleanUrl.includes('jobmgmt/fetchJobPostings')) {
      return {
        status: 200,
        data: {
          jobs: MOCK_JOBS,
          totalCount: MOCK_JOBS.length
        }
      };
    }

    // Events
    if (cleanUrl.includes('eb/getebcategories')) {
      return {
        status: 200,
        data: [
          { categoryid: 1, categoryname: 'Conferences & Summits' },
          { categoryid: 2, categoryname: 'Higher Education & Scholarships' },
          { categoryid: 3, categoryname: 'Mentorship & Career Webinars' },
          { categoryid: 4, categoryname: 'Cultural & Commemoration Meetups' }
        ]
      };
    }

    if (cleanUrl.includes('eb/fetchEbPost') || cleanUrl.includes('eb/events')) {
      return {
        status: 200,
        data: {
          events: MOCK_EVENTS,
          totalCount: MOCK_EVENTS.length
        }
      };
    }

    // Mentorship
    if (cleanUrl.includes('mentorship/categories')) {
      return {
        status: 200,
        data: [
          { categoryid: 1, categoryname: 'Software & Cloud Engineering' },
          { categoryid: 2, categoryname: 'Civil Services (UPSC / State PSC)' },
          { categoryid: 3, categoryname: 'Medicine & Clinical Research' },
          { categoryid: 4, categoryname: 'Law, Judiciary & Human Rights' },
          { categoryid: 5, categoryname: 'Higher Education Abroad' }
        ]
      };
    }

    if (cleanUrl.includes('mentorship/fetch-mentors-categories')) {
      return {
        status: 200,
        data: {
          mentors: COMMUNITY_MEMBERS.filter(m => m.ismentor),
          totalCount: COMMUNITY_MEMBERS.filter(m => m.ismentor).length
        }
      };
    }

    // Hotspot (Community Forums)
    if (cleanUrl.includes('hotspot/categories')) {
      return {
        status: 200,
        data: [
          { categoryid: 1, name: 'General Discussions' },
          { categoryid: 2, name: 'Career & Mentorship Advice' },
          { categoryid: 3, name: 'Higher Education Abroad' },
          { categoryid: 4, name: 'Social Movements & History' }
        ]
      };
    }

    // Standard codes (gender, marital status, etc.)
    if (cleanUrl.includes('codes/gender')) {
      return { status: 200, data: [{ code: 1, name: 'Male' }, { code: 2, name: 'Female' }, { code: 3, name: 'Other' }] };
    }
    if (cleanUrl.includes('codes/maritalstatus')) {
      return { status: 200, data: [{ code: 1, name: 'Never Married' }, { code: 2, name: 'Divorced' }, { code: 3, name: 'Widowed' }] };
    }
    if (cleanUrl.includes('codes/religion')) {
      return { status: 200, data: [{ code: 1, name: 'Buddhism' }, { code: 2, name: 'Any / Progressive' }] };
    }

    // Default fallback
    return { status: 200, data: { success: true, message: 'Mock response OK' } };
  }

  // 7. Hook XMLHttpRequest
  const originalXHR = window.XMLHttpRequest;
  function MockXMLHttpRequest() {
    const xhr = new originalXHR();
    let _url = '';
    let _method = 'GET';
    let _headers = {};

    const open = xhr.open;
    xhr.open = function (method, url, ...args) {
      _method = method.toUpperCase();
      _url = url;
      return open.apply(xhr, [method, url, ...args]);
    };

    const send = xhr.send;
    xhr.send = function (body) {
      if (_url.includes('api.mettamate.ai') || _url.startsWith('/membersmgmt/') || _url.startsWith('/jobmgmt/') || _url.startsWith('/eb/')) {
        setTimeout(() => {
          try {
            const resp = handleApiRequest(_url, _method, body);
            const responseText = JSON.stringify(resp.data);

            Object.defineProperty(xhr, 'readyState', { value: 4, writable: false });
            Object.defineProperty(xhr, 'status', { value: resp.status, writable: false });
            Object.defineProperty(xhr, 'statusText', { value: 'OK', writable: false });
            Object.defineProperty(xhr, 'response', { value: responseText, writable: false });
            Object.defineProperty(xhr, 'responseText', { value: responseText, writable: false });
            Object.defineProperty(xhr, 'responseType', { value: 'json', writable: false });

            if (typeof xhr.onreadystatechange === 'function') {
              xhr.onreadystatechange();
            }
            if (typeof xhr.onload === 'function') {
              xhr.onload();
            }
            const evt = new Event('load');
            xhr.dispatchEvent(evt);
          } catch (err) {
            console.error('[MettaMate Mock API] XHR intercept error:', err);
            send.apply(xhr, [body]);
          }
        }, 50);
        return;
      }
      return send.apply(xhr, [body]);
    };

    return xhr;
  }

  MockXMLHttpRequest.prototype = originalXHR.prototype;
  Object.keys(originalXHR).forEach(k => {
    try { MockXMLHttpRequest[k] = originalXHR[k]; } catch (_) {}
  });
  window.XMLHttpRequest = MockXMLHttpRequest;

  // 8. Hook Fetch
  const originalFetch = window.fetch;
  window.fetch = async function (input, init = {}) {
    const url = typeof input === 'string' ? input : (input ? input.url : '');
    if (url && (url.includes('api.mettamate.ai') || url.startsWith('/membersmgmt/') || url.startsWith('/jobmgmt/'))) {
      const method = (init.method || 'GET').toUpperCase();
      const body = init.body;
      const resp = handleApiRequest(url, method, body);
      return new Response(JSON.stringify(resp.data), {
        status: resp.status,
        headers: { 'Content-Type': 'application/json' }
      });
    }
    return originalFetch.apply(window, [input, init]);
  };

  // 9. Inject visual indicator / helper banner
  window.addEventListener('DOMContentLoaded', () => {
    const banner = document.createElement('div');
    banner.id = 'mm-demo-banner';
    banner.style.cssText = `
      position: fixed;
      bottom: 14px;
      right: 14px;
      z-index: 999999;
      background: rgba(15, 23, 42, 0.95);
      color: #fff;
      padding: 10px 16px;
      border-radius: 10px;
      box-shadow: 0 8px 24px rgba(0,0,0,0.3);
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      font-size: 13px;
      display: flex;
      align-items: center;
      gap: 12px;
      backdrop-filter: blur(8px);
      border: 1px solid rgba(255,255,255,0.15);
    `;
    banner.innerHTML = `
      <span style="display:flex;align-items:center;gap:6px;">
        <span style="width:8px;height:8px;border-radius:50%;background:#10b981;display:inline-block;box-shadow:0 0 8px #10b981;"></span>
        <strong>MettaMate Cloned Site</strong> (Full Offline Mock Active)
      </span>
      <a href="/cmmembers" style="color:#60a5fa;text-decoration:none;font-weight:600;padding:4px 8px;background:rgba(255,255,255,0.1);border-radius:6px;">/cmmembers</a>
      <a href="/asmembers" style="color:#f472b6;text-decoration:none;font-weight:600;padding:4px 8px;background:rgba(255,255,255,0.1);border-radius:6px;">/asmembers</a>
      <button id="mm-dismiss" style="background:none;border:none;color:#94a3b8;cursor:pointer;font-size:16px;padding:0 4px;">&times;</button>
    `;
    document.body.appendChild(banner);
    document.getElementById('mm-dismiss').onclick = () => banner.remove();
  });

  console.log('[MettaMate Demo] Mock API interceptor successfully active across all routes.');
})();
