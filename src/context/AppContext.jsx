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
  // Parse URL parameters to support separate portal entry points (?portal=admin, ?portal=store)
  const getInitialRoute = () => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const portal = params.get('portal');
      if (portal === 'admin') return { role: 'admin', view: 'app' };
      if (portal === 'store') return { role: 'store', view: 'app' };
    }
    return { role: 'devotee', view: 'launcher' };
  };

  const route = getInitialRoute();
  
  const [activeRole, setActiveRole] = useState(route.role); // devotee, purohit, store, admin
  const [currentLanguage, setCurrentLanguage] = useState('English');
  const [selectedLocation, setSelectedLocation] = useState('Bengaluru, Karnataka');
  const [onboardingStep, setOnboardingStep] = useState('splash'); // splash, language, role, auth, app
  const [viewState, setViewState] = useState(route.view); // launcher, app
  
  // App state
  const [purohits, setPurohits] = useState(initialPurohits);
  const [stores, setStores] = useState(initialStores);
  const [categories, setCategories] = useState(initialCategories);
  
  // Dynamic Highlights (Admin managed)
  const [highlights, setHighlights] = useState([
    {
      id: 'high-1',
      title: 'Ganesh Navaratri Vinayaka Pooja Combo',
      description: 'Get Pt. Anantha Sharma + Complete Samagri kit + Flower altar decoration for the full 9-day festival.',
      price: 11500,
      bannerUrl: 'https://images.unsplash.com/photo-1567591974574-e852636b04a3?w=600',
      active: true
    }
  ]);

  // Bookings collection
  const [bookings, setBookings] = useState([
    {
      id: 'GPK-2026-04821',
      status: 'Booking Created', // Booking Created, Consultation Pending, Consultation Completed, Checklist Generated, Store Selected, Quotation Approved, Advance Paid, Preparing, Out for Delivery, Delivered, Purohit Travelling, Ritual Started, Ritual Completed, Settlement Released, Rating Submitted, Closed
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
      swapRequest: null, // { requestedAt: string, reason: string, targetPurohitId: string, status: 'pending'|'accepted' }
      history: [
        { status: 'Booking Created', timestamp: '2026-07-14 10:15 AM' }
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
          const updatedHistory = [...b.history, { status: newStatus, timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }];
          
          // Role notification triggers
          if (newStatus === 'Consultation Pending') {
            addNotification('purohit', `Consultation requested by ${b.devoteeName}`);
          } else if (newStatus === 'Checklist Generated') {
            addNotification('devotee', `${purohits.find(p => p.id === b.purohitId)?.name} uploaded the pooja material checklist.`);
          } else if (newStatus === 'Quotation Approved') {
            addNotification('purohit', `Devotee approved the material quotation. Awaiting escrow payment.`);
          } else if (newStatus === 'Advance Paid') {
            addNotification('purohit', `Dakshina and material funds secured in escrow! You can now proceed.`);
            addNotification('store', `New order placed for booking ${b.id}. Prepare the samagri.`);
          } else if (newStatus === 'Out for Delivery') {
            addNotification('devotee', `Samagri shipment is out for delivery with partner Ravi.`);
          } else if (newStatus === 'Ritual Completed') {
            addNotification('admin', `Ritual completed for booking ${b.id}. Escrow release pending review.`);
            addNotification('devotee', `Ritual marked complete by Purohit. Please review and submit your rating.`);
          } else if (newStatus === 'Settlement Released') {
            addNotification('purohit', `Dakshina of ₹${b.paymentSplit.purohitDakshina} settled to your bank.`);
            if (b.selectedStoreId) {
              const storeAmt = b.quotations[b.selectedStoreId]?.price || 0;
              addNotification('store', `Material payment of ₹${storeAmt} settled to your bank.`);
            }
          }
          
          return { ...b, status: newStatus, history: updatedHistory };
        }
        return b;
      })
    );
  };

  const bookConsultation = (purohitId, categoryName, date, timeSlot, durationDays = 1, noteText = '') => {
    const newId = `GPK-2026-${Math.floor(10000 + Math.random() * 90000)}`;
    const newBooking = {
      id: newId,
      status: 'Consultation Pending',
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
      history: [
        { status: 'Booking Created', timestamp: 'Just now' },
        { status: 'Consultation Pending', timestamp: 'Just now' }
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
          status: 'Checklist Generated',
          history: [...b.history, { status: 'Checklist Generated', timestamp: 'Just now' }]
        };
      }
      return b;
    }));
    addNotification('devotee', `Pt. Anantha Sharma confirmed your consultation details.`);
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
          status: 'Advance Paid',
          paymentSplit: {
            purohitDakshina: dakshina,
            storeMaterials: storeCost,
            platformFee: platform,
            gst: gst,
            total: dakshina + storeCost + platform + gst
          },
          history: [...b.history, { status: 'Advance Paid', timestamp: 'Just now' }]
        };
      }
      return b;
    }));
    addNotification('purohit', `Escrow payment credited for booking ${bookingId}`);
    addNotification('store', `Order approved and paid in escrow. Package booking ${bookingId}.`);
  };

  const requestEmergencySwap = (bookingId, reason, currentPurohitId) => {
    const target = currentPurohitId === 'pur-1' ? 'pur-2' : 'pur-1'; // suggest alternative
    setBookings(prev => prev.map(b => {
      if (b.id === bookingId) {
        return {
          ...b,
          swapRequest: {
            requestedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            reason: reason,
            targetPurohitId: target,
            status: 'pending'
          }
        };
      }
      return b;
    }));
    
    // Set Purohit status to Emergency Mode
    setPurohits(prev => prev.map(p => {
      if (p.id === currentPurohitId) {
        return { ...p, availability: 'Emergency Mode' };
      }
      return p;
    }));

    addNotification('admin', `Emergency handoff requested by Pt. Anantha Sharma for booking ${bookingId}`);
    addNotification('purohit', `Pt. Anantha Sharma needs an emergency replacement! Check the Emergency Handoff.`);
  };

  const acceptEmergencySwap = (bookingId, acceptingPurohitId) => {
    setBookings(prev => prev.map(b => {
      if (b.id === bookingId) {
        const oldPurohitId = b.purohitId;
        addNotification('devotee', `Emergency Update: ${purohits.find(p => p.id === acceptingPurohitId)?.name} has taken over your ritual booking.`);
        return {
          ...b,
          purohitId: acceptingPurohitId,
          swapRequest: {
            ...b.swapRequest,
            status: 'accepted'
          },
          history: [...b.history, { status: `Swap Accepted by ${purohits.find(p => p.id === acceptingPurohitId)?.name}`, timestamp: 'Just now' }]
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

  return (
    <AppContext.Provider value={{
      activeRole,
      setActiveRole,
      currentLanguage,
      setCurrentLanguage,
      selectedLocation,
      setSelectedLocation,
      onboardingStep,
      setOnboardingStep,
      viewState,
      setViewState,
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
      addCampaignHighlight
    }}>
      {children}
    </AppContext.Provider>
  );
};
