import React, { createContext, useState, useContext, useEffect } from 'react';

const AppContext = createContext();

export const useApp = () => useContext(AppContext);

// Initial Static Data
const initialPurohits = [
  {
    id: 'pur-1',
    name: 'Pt. Anantha Sharma',
    experience: 22,
    rating: 4.9,
    reviewsCount: 1240,
    education: 'Rig Veda, Veda Pathashala, Varanasi',
    languages: ['Sanskrit', 'Kannada', 'Hindi', 'English'],
    expertise: ['Gruhapravesham', 'Ganapathi Homam', 'Satyanarayana Vratham', 'Navaratri Pujas'],
    basePrice: 3500,
    availability: 'Available', // Available, Busy, On Ritual, Emergency Mode, Offline
    avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=Pt%20Anantha&backgroundColor=ffb300&textColor=3e0c05&bold=true&fontSize=42',
    kycStatus: 'Verified', // Pending, Unsubmitted, Verified
    bankVerified: true,
    guruParampara: 'Sringeri Peetham Shishya',
    templeAssociation: 'Gavi Gangadhareshwara Temple',
    emergencyDaysUsed: 1, // out of 3 allowed per month before it impacts rating/discoverability
  },
  {
    id: 'pur-2',
    name: 'Pt. Vaidyanatha Iyer',
    experience: 18,
    rating: 4.8,
    reviewsCount: 890,
    education: 'Yajur Veda, Sanskrit Academy, Madurai',
    languages: ['Sanskrit', 'Tamil', 'Telugu', 'English'],
    expertise: ['Vastu Shanti', 'Sudarshana Homam', 'Daily Pooja', 'Aparam/Funeral Services'],
    basePrice: 5500,
    availability: 'Available',
    avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=Pt%20Vaidya&backgroundColor=ff9100&textColor=3e0c05&bold=true&fontSize=42',
    kycStatus: 'Verified',
    bankVerified: true,
    guruParampara: 'Kanchi Kamakoti Peetham',
    templeAssociation: 'Sri Meenakshi Amman Temple',
    emergencyDaysUsed: 0,
  },
  {
    id: 'pur-3',
    name: 'Pt. Krishnamurthy',
    experience: 12,
    rating: 4.7,
    reviewsCount: 310,
    education: 'Sama Veda Gurukulam, Gokarna',
    languages: ['Sanskrit', 'Telugu', 'Kannada', 'Hindi'],
    expertise: ['Ganapathi Homam', 'Lakshmi Pooja', 'Office Pooja', 'Navaratri Pujas'],
    basePrice: 2800,
    availability: 'Available',
    avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=Pt%20Krishna&backgroundColor=d4af37&textColor=3e0c05&bold=true&fontSize=42',
    kycStatus: 'Pending',
    bankVerified: false,
    guruParampara: 'Gokarna Gurukula tradition',
    templeAssociation: 'Mahabaleshwar Temple, Gokarna',
    emergencyDaysUsed: 0,
  }
];

const initialStores = [
  {
    id: 'store-1',
    name: 'Shri Krishna Samagri',
    rating: 4.8,
    distance: '2.4 km',
    deliveryTime: '20-30 min',
    isBoosted: true, // Marketplace subscription boost
    subscriptionExpires: '2026-08-14',
    categories: ['Pooja Samagri', 'Flowers', 'Brass Items'],
    image: 'https://api.dicebear.com/7.x/initials/svg?seed=Shri%20Krishna&backgroundColor=0288d1&textColor=ffffff&bold=true&fontSize=42'
  },
  {
    id: 'store-2',
    name: 'Om Shanti Stores',
    rating: 4.4,
    distance: '5.1 km',
    deliveryTime: '45-60 min',
    isBoosted: false,
    subscriptionExpires: null,
    categories: ['Flowers', 'Coconut & Fruits', 'Silver & Gold Items'],
    image: 'https://api.dicebear.com/7.x/initials/svg?seed=Om%20Shanti&backgroundColor=7b1fa2&textColor=ffffff&bold=true&fontSize=42'
  },
  {
    id: 'store-3',
    name: 'Ganga Flowers & Decors',
    rating: 4.7,
    distance: '1.2 km',
    deliveryTime: '15-20 min',
    isBoosted: false,
    subscriptionExpires: null,
    categories: ['Flowers', 'Decoration', 'Coconut & Fruits'],
    image: 'https://api.dicebear.com/7.x/initials/svg?seed=Ganga%20Flowers&backgroundColor=2e7d32&textColor=ffffff&bold=true&fontSize=42'
  }
];

const initialCategories = [
  { id: 'cat-1', name: 'Gruhapravesham', icon: '🏡', description: 'Ganapathi Homam, Lakshmi Pooja, Vastu Shanti' },
  { id: 'cat-2', name: 'Satyanarayana', icon: '✨', description: 'Swamy Vratham, Katha & Pooja' },
  { id: 'cat-3', name: 'Daily Pooja', icon: '🌸', description: 'Regular home prayers & Abhishekams' },
  { id: 'cat-4', name: 'Office / Shop', icon: '💼', description: 'Business opening, Fridays special prayers' },
  { id: 'cat-5', name: 'Navaratri Special', icon: '🔥', description: '9-days continuous bookings and chants' },
  { id: 'cat-6', name: 'Funeral & Aparam', icon: '🙏', description: 'Respectful, solemn Vedic transition rituals' },
  { id: 'cat-7', name: 'Custom Ritual', icon: '✍️', description: 'Free-text request + consultation booking' }
];

export const AppProvider = ({ children }) => {
  // Helper to retrieve persisted storage values
  const getStoredVal = (key, fallback) => {
    if (typeof window !== 'undefined') {
      try {
        const val = sessionStorage.getItem(key) || localStorage.getItem(key);
        if (val !== null && val !== undefined) return val;
      } catch (e) {}
    }
    return fallback;
  };

  // Parse URL parameters and storage to persist portal view & onboarding steps across page refreshes
  const getInitialRoute = () => {
    if (typeof window !== 'undefined') {
      const pathname = window.location.pathname.toLowerCase();
      const params = new URLSearchParams(window.location.search);
      const portal = params.get('portal') || params.get('role');
      
      if (pathname === '/admin' || pathname.startsWith('/admin') || portal === 'admin' || window.location.search.includes('admin')) {
        return { role: 'admin', view: 'app', step: 'app' };
      }
      if (pathname === '/store' || pathname.startsWith('/store') || portal === 'store' || window.location.search.includes('store')) {
        return { role: 'store', view: 'app', step: 'app' };
      }
      if (pathname === '/purohit' || pathname.startsWith('/purohit') || portal === 'purohit' || window.location.search.includes('purohit')) {
        return { role: 'purohit', view: 'app', step: 'app' };
      }
      if (pathname === '/devotee' || pathname.startsWith('/devotee') || portal === 'devotee' || window.location.search.includes('devotee')) {
        return { role: 'devotee', view: 'app', step: 'app' };
      }

      // Check persistent storage so browser refresh stays on active portal or onboarding step
      try {
        const savedRole = sessionStorage.getItem('gurupadakam_active_role') || localStorage.getItem('gurupadakam_active_role');
        const savedView = sessionStorage.getItem('gurupadakam_view_state') || localStorage.getItem('gurupadakam_view_state');
        const savedStep = sessionStorage.getItem('gurupadakam_onboarding_step') || localStorage.getItem('gurupadakam_onboarding_step');

        if (savedView) {
          return { role: savedRole || 'devotee', view: savedView, step: savedStep || (savedView === 'app' ? 'app' : 'splash') };
        }
      } catch (e) {
        console.error('Storage route parsing error:', e);
      }
    }
    return { role: 'devotee', view: 'launcher', step: 'role' };
  };

  const route = getInitialRoute();
  
  const [activeRole, setActiveRole] = useState(() => getStoredVal('gurupadakam_active_role', route.role));
  const [currentLanguage, setCurrentLanguage] = useState(() => getStoredVal('gurupadakam_current_language', 'English'));
  const [userAgeGroup, setUserAgeGroup] = useState(() => getStoredVal('gurupadakam_user_age', '26-40 Yrs'));
  const [selectedLocation, setSelectedLocation] = useState(() => getStoredVal('gurupadakam_selected_location', 'Bengaluru, Karnataka'));
  const [onboardingStep, setOnboardingStep] = useState(() => getStoredVal('gurupadakam_onboarding_step', route.step));
  const [viewState, setViewState] = useState(() => getStoredVal('gurupadakam_view_state', route.view));

  // Persist all onboarding steps and app view state across browser refreshes
  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        sessionStorage.setItem('gurupadakam_active_role', activeRole);
        sessionStorage.setItem('gurupadakam_view_state', viewState);
        sessionStorage.setItem('gurupadakam_onboarding_step', onboardingStep);
        sessionStorage.setItem('gurupadakam_current_language', currentLanguage);
        sessionStorage.setItem('gurupadakam_user_age', userAgeGroup);
        sessionStorage.setItem('gurupadakam_selected_location', selectedLocation);

        localStorage.setItem('gurupadakam_active_role', activeRole);
        localStorage.setItem('gurupadakam_view_state', viewState);
        localStorage.setItem('gurupadakam_onboarding_step', onboardingStep);
        localStorage.setItem('gurupadakam_current_language', currentLanguage);
        localStorage.setItem('gurupadakam_user_age', userAgeGroup);
        localStorage.setItem('gurupadakam_selected_location', selectedLocation);
      } catch (e) {
        console.error('Storage sync error:', e);
      }
    }
  }, [activeRole, viewState, onboardingStep, currentLanguage, userAgeGroup, selectedLocation]);
  
  const logoutUser = () => {
    try {
      if (typeof window !== 'undefined') {
        sessionStorage.setItem('gurupadakam_view_state', 'launcher');
        sessionStorage.setItem('gurupadakam_onboarding_step', 'role');
        sessionStorage.removeItem('gurupadakam_active_role');

        localStorage.setItem('gurupadakam_view_state', 'launcher');
        localStorage.setItem('gurupadakam_onboarding_step', 'role');
        localStorage.removeItem('gurupadakam_active_role');
      }
    } catch (e) {}
    setActiveRole('devotee');
    setOnboardingStep('role');
    setViewState('launcher');
  };

  // App state
  const [purohits, setPurohits] = useState(initialPurohits);
  const [stores, setStores] = useState(initialStores);
  const [categories, setCategories] = useState(initialCategories);
  
  // Dynamic Highlights (Admin managed)
  const [highlights, setHighlights] = useState([
    {
      id: 'high-1',
      title: 'Ganesh Navaratri Vinayaka Combo',
      description: 'Get Pt. Anantha Sharma + Complete Samagri kit + Flower altar decoration for the full 9-day festival.',
      price: 11500,
      bannerUrl: 'https://images.unsplash.com/photo-1567591974574-e852636b04a3?w=600',
      active: true
    }
  ]);

  // Viewport Sizing Tracker
  const [viewportMode, setViewportMode] = useState('auto'); // auto, desktop, tablet, mobile
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1024);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const deviceType = viewportMode !== 'auto' ? viewportMode : (
    windowWidth >= 1024 ? 'desktop' : (windowWidth >= 600 ? 'tablet' : 'mobile')
  );

  const isDesktop = deviceType === 'desktop';
  const isTablet = deviceType === 'tablet';
  const isMobile = deviceType === 'mobile';

  // Support Tickets collection
  const [tickets, setTickets] = useState([
    {
      id: 'GTK-9021',
      raised_by: { id: 'dev-1', role: 'devotee', name: 'Ramesh Kumar' },
      category: 'Booking & coordination',
      priority: 'Normal',
      status: 'Open',
      sla_due_at: '2 hours remaining',
      assigned_admin: 'Admin Preethi',
      messages: [
        { sender: 'Devotee Ramesh', text: 'My Pandit is not answering my call for the Satyanarayana Pooja tomorrow.', timestamp: '1 hour ago' }
      ]
    }
  ]);

  // Bookings collection
  const [bookings, setBookings] = useState([
    {
      id: 'GPK-2026-04821',
      status: 'Requested', // Requested, Under review, Confirmed, In progress, Completed, Swapped, Cancelled
      ritualCategory: 'Satyanarayana Swamy Vratham',
      devoteeName: 'Ramesh Kumar',
      devoteePhone: '+91 98450 12345',
      devoteeAddress: '42, 5th Block, Jayanagar, Bengaluru',
      date: '2026-07-16',
      timeSlot: '08:30 AM',
      durationDays: 1,
      purohitId: 'pur-1',
      notes: 'Pooja for new home anniversary. Family of 6 participating.',
      panchangDetails: {
        tithi: 'Dwitiya',
        nakshatra: 'Pushya',
        rashi: 'Karka',
        auspiciousTime: '08:15 AM - 09:45 AM'
      },
      checklist: [
        { item: 'Haldi (Turmeric) - 50g', quantity: '1 packet', checked: false },
        { item: 'Kumkum - 50g', quantity: '1 packet', checked: false },
        { item: 'Coconuts', quantity: '3 pieces', checked: false },
        { item: 'Mango Leaves', quantity: '1 bunch', checked: false },
        { item: 'Betel Leaves & Nuts', quantity: '15 leaves, 10 nuts', checked: false },
        { item: 'Rice - 1kg', quantity: '1 kg', checked: false },
        { item: 'Ghee - 250g', quantity: '1 jar', checked: false },
        { item: 'Panchapatra & Uddharini (Brass)', quantity: '1 set', checked: false }
      ],
      quotations: {
        'store-1': { price: 1100, deliveryFee: 50, eta: '25 mins', submitted: true, itemized: { 'Haldi': 40, 'Kumkum': 40, 'Coconuts': 120, 'Mango Leaves': 30, 'Betel Leaves': 50, 'Rice': 80, 'Ghee': 240, 'Panchapatra': 490 } },
        'store-2': { price: 1250, deliveryFee: 0, eta: '50 mins', submitted: true, itemized: { 'Haldi': 50, 'Kumkum': 45, 'Coconuts': 150, 'Mango Leaves': 25, 'Betel Leaves': 60, 'Rice': 90, 'Ghee': 260, 'Panchapatra': 570 } },
        'store-3': { price: 1050, deliveryFee: 90, eta: '18 mins', submitted: true, itemized: { 'Haldi': 35, 'Kumkum': 35, 'Coconuts': 110, 'Mango Leaves': 40, 'Betel Leaves': 45, 'Rice': 75, 'Ghee': 230, 'Panchapatra': 480 } }
      },
      selectedStoreId: null,
      escrowPaid: false,
      paymentSplit: {
        purohitDakshina: 3500,
        storeMaterials: 0,
        platformFee: 200,
        gst: 180,
        total: 3880
      },
      swapRequest: null,
      audit_log: [
        { timestamp: '2026-07-14 10:15 AM', actor: 'Devotee Ramesh', action: 'Requested', note: 'Booking requested for Satyanarayana Vratham' }
      ],
      history: [
        { status: 'Booking Created', timestamp: '2026-07-14 10:15 AM' }
      ]
    },
    // Demo: an incoming emergency broadcast from a peer Purohit (pur-2), addressed to
    // pur-1 (the logged-in Purohit persona), so the "Peer Accepts Swap" screen has a
    // live example to show without needing a second real user in this prototype.
    {
      id: 'GPK-2026-05512',
      status: 'Confirmed',
      ritualCategory: 'Griha Pravesh',
      devoteeName: 'Rajesh & Anitha Rao',
      devoteePhone: '+91 98450 77123',
      devoteeAddress: 'Jayanagar 4th Block, Bengaluru',
      date: 'Today',
      timeSlot: '07:15 AM',
      durationDays: 1,
      purohitId: 'pur-2',
      language: 'Kannada',
      verifiedDevotee: true,
      previouslyBooked: 2,
      notes: 'Griha Pravesh in Kannada.',
      panchangDetails: {
        tithi: 'Panchami',
        nakshatra: 'Uttara',
        rashi: 'Simha',
        auspiciousTime: '07:00 AM - 08:30 AM'
      },
      checklist: [],
      quotations: {},
      selectedStoreId: null,
      escrowPaid: true,
      paymentSplit: {
        purohitDakshina: 4500,
        storeMaterials: 0,
        platformFee: 200,
        gst: 180,
        total: 4880
      },
      swapRequest: {
        requestedAt: '06:10 AM',
        reason: 'Sudden fever — unable to travel this morning.',
        reasonCategory: 'Medical',
        targetPurohitId: 'pur-1',
        status: 'pending',
        broadcastRadiusKm: 8,
        matchedPurohitsCount: 14
      },
      audit_log: [
        { timestamp: '06:10 AM', actor: 'Pt. Vaidyanatha Iyer', action: 'Swap Broadcasted', note: 'Emergency swap broadcast: Sudden fever, unable to travel' }
      ],
      history: [
        { status: 'Booking Created', timestamp: '2026-07-10 09:00 AM' }
      ]
    }
  ]);

  // Notifications system
  const [notifications, setNotifications] = useState([
    { id: 'not-1', targetRole: 'purohit', message: 'New consultation request from Ramesh Kumar for Satyanarayana Vratham', read: false },
    { id: 'not-2', targetRole: 'devotee', message: 'Welcome to GuruPadukam. Complete your profile to get matches.', read: true }
  ]);

  // Actions
  const addNotification = (targetRole, message) => {
    setNotifications(prev => [
      { id: `not-${Date.now()}`, targetRole, message, read: false },
      ...prev
    ]);
  };

  const updateBookingStatus = (bookingId, newStatus) => {
    setBookings(prevBookings =>
      prevBookings.map(b => {
        if (b.id === bookingId) {
          const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
          const actor = activeRole === 'devotee' ? 'Devotee Ramesh' : (activeRole === 'purohit' ? 'Pt. Anantha Sharma' : 'System');
          const updatedHistory = [...b.history, { status: newStatus, timestamp }];
          const updatedAuditLog = [...b.audit_log, { timestamp, actor, action: newStatus, note: `Status updated to ${newStatus}` }];
          
          return { ...b, status: newStatus, history: updatedHistory, audit_log: updatedAuditLog };
        }
        return b;
      })
    );
  };

  const markBookingUnderReview = (bookingId) => {
    setBookings(prev => prev.map(b => {
      if (b.id === bookingId && b.status === 'Requested') {
        const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        return {
          ...b,
          status: 'Under review',
          audit_log: [...b.audit_log, { timestamp, actor: 'Pt. Anantha Sharma', action: 'Under review', note: 'Inbox opened, review started' }],
          history: [...b.history, { status: 'Under review', timestamp }]
        };
      }
      return b;
    }));
    addNotification('devotee', 'Pt. Anantha Sharma is currently reviewing your puja request.');
  };

  const confirmBookingPrice = (bookingId, finalPrice) => {
    setBookings(prev => prev.map(b => {
      if (b.id === bookingId) {
        const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const priceNum = parseInt(finalPrice) || 3500;
        const total = priceNum + b.paymentSplit.storeMaterials + b.paymentSplit.platformFee + b.paymentSplit.gst;
        return {
          ...b,
          status: 'Confirmed',
          paymentSplit: {
            ...b.paymentSplit,
            purohitDakshina: priceNum,
            total
          },
          audit_log: [...b.audit_log, { timestamp, actor: 'Pt. Anantha Sharma', action: 'Confirmed', note: `Final Dakshina price agreed at ₹${priceNum}` }],
          history: [...b.history, { status: 'Confirmed', timestamp }]
        };
      }
      return b;
    }));
    addNotification('devotee', `Price finalized! Please pay the advance Dakshina to proceed.`);
  };

  const updateStoreOrderStatus = (bookingId, storeId, status) => {
    setBookings(prev => prev.map(b => {
      if (b.id === bookingId) {
        const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        return {
          ...b,
          status: status,
          audit_log: [...b.audit_log, { timestamp, actor: 'Store Partner', action: status, note: `Store order marked as ${status}` }],
          history: [...b.history, { status, timestamp }]
        };
      }
      return b;
    }));
  };

  const toggleChecklistItem = (bookingId, itemIndex) => {
    setBookings(prev => prev.map(b => {
      if (b.id === bookingId) {
        const updatedChecklist = b.checklist.map((item, idx) => {
          if (idx === itemIndex) {
            return { ...item, checked: !item.checked };
          }
          return item;
        });
        const targetItem = b.checklist[itemIndex];
        const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const actor = activeRole === 'devotee' ? 'Devotee Ramesh' : 'Pt. Anantha Sharma';
        const action = targetItem.checked ? 'Unchecked Item' : 'Checked Item';
        const note = `${actor} marked ${targetItem.item} as ${targetItem.checked ? 'missing' : 'ready'}`;
        return {
          ...b,
          checklist: updatedChecklist,
          audit_log: [...b.audit_log, { timestamp, actor, action, note }]
        };
      }
      return b;
    }));
  };

  const bookConsultation = (purohitId, categoryName, date, timeSlot, durationDays = 1, noteText = '') => {
    const newId = `GPK-2026-${Math.floor(10000 + Math.random() * 90000)}`;
    const newBooking = {
      id: newId,
      status: 'Requested',
      ritualCategory: categoryName,
      devoteeName: 'Ramesh Kumar',
      devoteePhone: '+91 98450 12345',
      devoteeAddress: '42, 5th Block, Jayanagar, Bengaluru',
      date: date,
      timeSlot: timeSlot,
      durationDays: durationDays,
      purohitId: purohitId,
      notes: noteText || 'Standard puja preparation.',
      panchangDetails: {
        tithi: 'Shasti',
        nakshatra: 'Rohini',
        rashi: 'Vrishabha',
        auspiciousTime: '09:00 AM - 10:30 AM'
      },
      checklist: [
        { item: 'Haldi (Turmeric) - 50g', quantity: '1 packet', checked: false },
        { item: 'Kumkum - 50g', quantity: '1 packet', checked: false },
        { item: 'Coconuts', quantity: '2 pieces', checked: false }
      ],
      quotations: {
        'store-1': { price: 450, deliveryFee: 50, eta: '20 mins', submitted: false, itemized: {} },
        'store-2': { price: 500, deliveryFee: 0, eta: '45 mins', submitted: false, itemized: {} },
        'store-3': { price: 420, deliveryFee: 70, eta: '15 mins', submitted: false, itemized: {} }
      },
      selectedStoreId: null,
      escrowPaid: false,
      paymentSplit: {
        purohitDakshina: purohits.find(p => p.id === purohitId)?.basePrice * durationDays || 3000,
        storeMaterials: 0,
        platformFee: 200,
        gst: 180,
        total: (purohits.find(p => p.id === purohitId)?.basePrice * durationDays || 3000) + 380
      },
      swapRequest: null,
      audit_log: [
        { timestamp: 'Just now', actor: 'Devotee Ramesh', action: 'Requested', note: `Booking requested for ${categoryName}` }
      ],
      history: [
        { status: 'Booking Created', timestamp: 'Just now' }
      ]
    };
    
    setBookings(prev => [newBooking, ...prev]);
    addNotification('purohit', `New consultation requested for ${categoryName}`);
    return newId;
  };

  const updateConsultationDetails = (bookingId, updatedNotes, updatedPanchang, updatedChecklist) => {
    setBookings(prev => prev.map(b => {
      if (b.id === bookingId) {
        return {
          ...b,
          notes: updatedNotes || b.notes,
          panchangDetails: updatedPanchang || b.panchangDetails,
          checklist: updatedChecklist || b.checklist,
          status: 'Under review',
          history: [...b.history, { status: 'Under review', timestamp: 'Just now' }]
        };
      }
      return b;
    }));
    addNotification('devotee', `Pt. Anantha Sharma updated details and materials checklist.`);
  };

  const submitQuotation = (bookingId, storeId, itemPrices, deliveryFee) => {
    setBookings(prev => prev.map(b => {
      if (b.id === bookingId) {
        const sum = Object.values(itemPrices).reduce((a, b) => a + b, 0);
        const updatedQuotes = {
          ...b.quotations,
          [storeId]: {
            price: sum,
            deliveryFee: deliveryFee,
            eta: b.quotations[storeId]?.eta || '30 mins',
            submitted: true,
            itemized: itemPrices
          }
        };
        return { ...b, quotations: updatedQuotes };
      }
      return b;
    }));
    addNotification('devotee', `Store owner submitted quotation for booking ${bookingId}`);
  };

  const selectStoreAndPay = (bookingId, storeId) => {
    setBookings(prev => prev.map(b => {
      if (b.id === bookingId) {
        const storeCost = b.quotations[storeId] ? (b.quotations[storeId].price + b.quotations[storeId].deliveryFee) : 0;
        const dakshina = b.paymentSplit.purohitDakshina;
        const platform = 200;
        const gst = Math.round((dakshina + storeCost) * 0.05); // 5% GST representation
        
        return {
          ...b,
          selectedStoreId: storeId,
          escrowPaid: true,
          status: 'Confirmed', // moves to Confirmed state once escrow funds are clear
          paymentSplit: {
            purohitDakshina: dakshina,
            storeMaterials: storeCost,
            platformFee: platform,
            gst: gst,
            total: dakshina + storeCost + platform + gst
          },
          audit_log: [...b.audit_log, { timestamp: 'Just now', actor: 'Devotee Ramesh', action: 'Escrow Paid', note: `Funded ₹${dakshina + storeCost + platform + gst} in platform escrow` }],
          history: [...b.history, { status: 'Confirmed', timestamp: 'Just now' }]
        };
      }
      return b;
    }));
    addNotification('purohit', `Escrow payment credited for booking ${bookingId}`);
    addNotification('store', `Order approved and paid in escrow. Package booking ${bookingId}.`);
  };

  const requestEmergencySwap = (bookingId, reason, currentPurohitId, reasonCategory = 'Other ritual', broadcastRadiusKm = 8, matchedPurohitsCount = 14) => {
    const target = currentPurohitId === 'pur-1' ? 'pur-2' : 'pur-1'; // suggest alternative
    const actingPurohit = purohits.find(p => p.id === currentPurohitId);
    const actorName = actingPurohit?.name || 'Purohit';
    const daysUsed = (actingPurohit?.emergencyDaysUsed || 0) + 1;

    setBookings(prev => prev.map(b => {
      if (b.id === bookingId) {
        const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        return {
          ...b,
          swapRequest: {
            requestedAt: timestamp,
            reason: reason,
            reasonCategory,
            targetPurohitId: target,
            status: 'pending',
            broadcastRadiusKm,
            matchedPurohitsCount
          },
          audit_log: [...b.audit_log, { timestamp, actor: actorName, action: 'Swap Broadcasted', note: `Swap broadcast requested due to: ${reason} (${reasonCategory})` }]
        };
      }
      return b;
    }));

    // Set Purohit status to Emergency Mode and tick up their monthly emergency-day counter
    setPurohits(prev => prev.map(p => {
      if (p.id === currentPurohitId) {
        return { ...p, availability: 'Emergency Mode', emergencyDaysUsed: daysUsed };
      }
      return p;
    }));

    addNotification('admin', `Emergency handoff requested by ${actorName} for booking ${bookingId}`);
    addNotification('purohit', `${actorName} needs an emergency replacement! Check the Emergency Handoff.`);
    return daysUsed;
  };

  const acceptEmergencySwap = (bookingId, acceptingPurohitId) => {
    setBookings(prev => prev.map(b => {
      if (b.id === bookingId) {
        const oldPurohitId = b.purohitId;
        const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const name = purohits.find(p => p.id === acceptingPurohitId)?.name || 'Pt. Vaidyanatha Iyer';
        addNotification('devotee', `Emergency Update: ${name} has taken over your ritual booking.`);
        return {
          ...b,
          purohitId: acceptingPurohitId,
          status: 'Swapped',
          swapRequest: {
            ...b.swapRequest,
            status: 'accepted'
          },
          audit_log: [...b.audit_log, { timestamp, actor: name, action: 'Swapped', note: `Emergency swap accepted. ${name} took over from Pt. Anantha Sharma` }],
          history: [...b.history, { status: `Swapped to ${name}`, timestamp }]
        };
      }
      return b;
    }));

    // Revert original Purohit availability to Emergency Mode, but mark the new one as Busy
    setPurohits(prev => prev.map(p => {
      if (p.id === acceptingPurohitId) {
        return { ...p, availability: 'On Ritual' };
      }
      return p;
    }));
  };

  const verifyBankPennyDrop = (purohitId) => {
    setPurohits(prev => prev.map(p => {
      if (p.id === purohitId) {
        return { ...p, bankVerified: true };
      }
      return p;
    }));
    return true;
  };

  const approveKYCOverride = (userId, role) => {
    if (role === 'purohit') {
      setPurohits(prev => prev.map(p => {
        if (p.id === userId) {
          return { ...p, kycStatus: 'Verified' };
        }
        return p;
      }));
      addNotification('purohit', `Your KYC registration has been approved by Admin! Your profile is now live.`);
    } else if (role === 'store') {
      setStores(prev => prev.map(s => {
        if (s.id === userId) {
          return { ...s, kycStatus: 'Verified' };
        }
        return s;
      }));
      addNotification('store', `Your Store Partner KYC has been approved by Admin! Your store is now live.`);
    }
  };

  const toggleStoreBoost = (storeId) => {
    setStores(prev => prev.map(s => {
      if (s.id === storeId) {
        const currentlyBoosted = s.isBoosted;
        return {
          ...s,
          isBoosted: !currentlyBoosted,
          subscriptionExpires: !currentlyBoosted ? '2026-08-14' : null
        };
      }
      return s;
    }));
  };

  const addCampaignHighlight = (title, description, price) => {
    const newCampaign = {
      id: `high-${Date.now()}`,
      title,
      description,
      price: parseInt(price) || 2999,
      bannerUrl: 'https://images.unsplash.com/photo-1609137144814-63309a633190?w=600',
      active: true
    };
    setHighlights(prev => [newCampaign, ...prev]);
    addNotification('devotee', `New Campaign Launched: ${title}! Book now.`);
  };

  // Support Ticketing logic
  const createSupportTicket = (category, priority, initialMsg) => {
    const tId = `GTK-${Math.floor(1000 + Math.random() * 9000)}`;
    const newTicket = {
      id: tId,
      raised_by: { id: 'dev-1', role: activeRole, name: activeRole === 'devotee' ? 'Ramesh Kumar' : (activeRole === 'purohit' ? 'Pt. Anantha Sharma' : 'Store Partner') },
      category,
      priority,
      status: 'Open',
      sla_due_at: '4 hours remaining',
      assigned_admin: 'Unassigned',
      messages: [
        { sender: activeRole === 'devotee' ? 'Devotee Ramesh' : (activeRole === 'purohit' ? 'Pt. Anantha Sharma' : 'Store Partner'), text: initialMsg, timestamp: 'Just now' }
      ]
    };
    setTickets(prev => [newTicket, ...prev]);
    addNotification('admin', `New high-priority ticket ${tId} raised in ${category}`);
    return tId;
  };

  const respondToTicket = (ticketId, senderName, replyText) => {
    setTickets(prev => prev.map(t => {
      if (t.id === ticketId) {
        return {
          ...t,
          status: 'In progress',
          messages: [...t.messages, { sender: senderName, text: replyText, timestamp: 'Just now' }]
        };
      }
      return t;
    }));
  };

  const closeTicket = (ticketId, actor) => {
    setTickets(prev => prev.map(t => {
      if (t.id === ticketId) {
        return {
          ...t,
          status: 'Closed',
          messages: [...t.messages, { sender: actor, text: 'Ticket resolved & closed.', timestamp: 'Just now' }]
        };
      }
      return t;
    }));
  };

  const logoutUser = () => {
    if (typeof window !== 'undefined') {
      try {
        sessionStorage.clear();
        localStorage.removeItem('gurupadakam_active_role');
        localStorage.removeItem('gurupadakam_view_state');
        localStorage.removeItem('gurupadakam_onboarding_step');
        if (window.location.pathname !== '/' || window.location.search !== '') {
          window.history.replaceState({}, document.title, '/');
        }
      } catch (e) {
        console.error(e);
      }
    }
    setActiveRole('devotee');
    setOnboardingStep('role');
    setViewState('launcher');
  };

  return (
    <AppContext.Provider value={{
      activeRole,
      setActiveRole,
      currentLanguage,
      setCurrentLanguage,
      userAgeGroup,
      setUserAgeGroup,
      selectedLocation,
      setSelectedLocation,
      onboardingStep,
      setOnboardingStep,
      viewState,
      setViewState,
      logoutUser,
      purohits,
      setPurohits,
      stores,
      setStores,
      categories,
      setCategories,
      highlights,
      bookings,
      setBookings,
      notifications,
      setNotifications,
      updateBookingStatus,
      bookConsultation,
      updateConsultationDetails,
      submitQuotation,
      selectStoreAndPay,
      requestEmergencySwap,
      acceptEmergencySwap,
      verifyBankPennyDrop,
      approveKYCOverride,
      toggleStoreBoost,
      addCampaignHighlight,

      // Viewport tracking context
      viewportMode,
      setViewportMode,
      deviceType,
      isDesktop,
      isTablet,
      isMobile,

      // Ticketing system context
      tickets,
      createSupportTicket,
      respondToTicket,
      closeTicket,

      // Booking custom actions
      markBookingUnderReview,
      confirmBookingPrice,
      updateStoreOrderStatus,
      toggleChecklistItem,
      logoutUser
    }}>
      {children}
    </AppContext.Provider>
  );
};
