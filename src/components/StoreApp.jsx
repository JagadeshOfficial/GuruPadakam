import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Store, ShoppingBag, ListChecks, CheckCircle, ArrowRight,
  TrendingUp, Award, Clock, MapPin, Tag, Plus, Camera, Send, X,
  FileText, MessageSquare, Laptop, Smartphone, Settings, Trash, Check, Bell
} from 'lucide-react';

export default function StoreApp() {
  const {
    activeRole, setActiveRole, setViewState, bookings, setBookings, stores, isDesktop, isTablet, isMobile, deviceType,
    notifications, setNotifications, updateStoreOrderStatus,
    tickets, createSupportTicket, submitTicketMessage, toggleStoreBoost
  } = useApp();

  const [activeTab, setActiveTab] = useState('home'); // home, orders, inventory, boost, you
  const [storeSubScreen, setStoreSubScreen] = useState('main'); // main, order-detail, edit-product
  const [selectedOrderId, setSelectedOrderId] = useState('ST-4491');
  const [orderFilter, setOrderFilter] = useState('new'); // new, preparing, out, delivered
  const [catalogFilter, setCatalogFilter] = useState('all'); // all, flowers, kits, idols, oils
  const [storeActive, setStoreActive] = useState(true);
  const [editProductModalOpen, setEditProductModalOpen] = useState(false);
  const [notificationsModalOpen, setNotificationsModalOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState({ id: 1, name: 'Ganesh Puja Kit', category: 'Kits', price: 450, stockQty: 5, inBundle: true });

  // Handle Browser Back & Mobile Swipe-Back Navigation
  React.useEffect(() => {
    if (typeof window === 'undefined') return;
    if (activeTab !== 'home' || storeSubScreen !== 'main') {
      try {
        window.history.pushState({ tab: activeTab, screen: storeSubScreen }, '');
      } catch (e) {}
    }

    const handlePopState = () => {
      if (storeSubScreen !== 'main') {
        setStoreSubScreen('main');
      } else if (activeTab !== 'home') {
        setActiveTab('home');
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [activeTab, storeSubScreen]);

  // Inventory catalog state with high quality images & delete capability
  const [catalogItems, setCatalogItems] = useState([
    { id: 1, name: 'Marigold Garland', category: 'Flowers', price: 80, stockStatus: 'ok', stockLabel: 'In stock', img: 'https://images.unsplash.com/photo-1592729645009-b96d1e63d14b?w=300&auto=format&fit=crop' },
    { id: 2, name: 'Ganesh Puja Kit', category: 'Kits', price: 450, stockStatus: 'low', stockLabel: '5 left', img: 'https://images.unsplash.com/photo-1609357605129-26f69add5d6e?w=300&auto=format&fit=crop' },
    { id: 3, name: 'Til Oil 500ml', category: 'Oils', price: 220, stockStatus: 'ok', stockLabel: 'In stock', img: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=300&auto=format&fit=crop' },
    { id: 4, name: 'Camphor Pack', category: 'Kits', price: 60, stockStatus: 'off', stockLabel: 'Out of stock', img: 'https://images.unsplash.com/photo-1615397349754-cfa2066a298e?w=300&auto=format&fit=crop' },
    { id: 5, name: 'Brass Panchapatra', category: 'Idols', price: 490, stockStatus: 'ok', stockLabel: 'In stock', img: 'https://images.unsplash.com/photo-1567000409123-266fdb885826?w=300&auto=format&fit=crop' }
  ]);
  const [newItem, setNewItem] = useState({ name: '', category: 'Pooja Samagri', price: 100, stock: true });

  const handleDeleteProduct = (itemId) => {
    if (window.confirm('Are you sure you want to delete this product from inventory?')) {
      setCatalogItems(prev => prev.filter(item => item.id !== itemId));
      if (editProductModalOpen) setEditProductModalOpen(false);
    }
  };

  const handleSaveProduct = () => {
    if (!editingItem.name.trim()) {
      alert('Please enter a product name');
      return;
    }
    const exists = catalogItems.find(i => i.id === editingItem.id);
    if (exists) {
      setCatalogItems(prev => prev.map(item => item.id === editingItem.id ? {
        ...item,
        name: editingItem.name,
        category: editingItem.category,
        price: editingItem.price,
        stockStatus: editingItem.stockQty > 5 ? 'ok' : editingItem.stockQty > 0 ? 'low' : 'off',
        stockLabel: editingItem.stockQty > 5 ? 'In stock' : editingItem.stockQty > 0 ? `${editingItem.stockQty} left` : 'Out of stock',
        img: editingItem.img || 'https://images.unsplash.com/photo-1609357605129-26f69add5d6e?w=300&auto=format&fit=crop'
      } : item));
    } else {
      setCatalogItems(prev => [
        {
          id: editingItem.id,
          name: editingItem.name,
          category: editingItem.category,
          price: editingItem.price,
          stockStatus: 'ok',
          stockLabel: 'In stock',
          img: editingItem.img || 'https://images.unsplash.com/photo-1609357605129-26f69add5d6e?w=300&auto=format&fit=crop'
        },
        ...prev
      ]);
    }
    setEditProductModalOpen(false);
  };

  // Orders queue state matching spec
  const [ordersList, setOrdersList] = useState([
    { id: 'ST-4491', customer: 'Ramesh Kumar', items: '2 items', total: 530, time: 'Placed 6 min ago', location: 'Jayanagar 4th Block', status: 'new', linkedBooking: 'GPK-2026-04821 · Satyanarayana Pooja, Sat 12 Jul' },
    { id: 'ST-4488', customer: 'Meera R.', items: '4 items', total: 910, time: 'Placed 24 min ago', location: 'JP Nagar 2nd Phase', status: 'preparing', linkedBooking: 'GPK-2026-04821' },
    { id: 'ST-4482', customer: 'Suresh K.', items: '1 item', total: 220, time: 'Out 12 min away', location: 'HSR Layout', status: 'out', deliveryPartner: 'Ravi' }
  ]);

  // Billing state
  const [invoices] = useState([
    { month: 'Dec 2026', amount: '₹4,200', status: 'Paid' },
    { month: 'Nov 2026', amount: '₹3,800', status: 'Paid' }
  ]);

  // Support state
  const [viewingSupportSection, setViewingSupportSection] = useState('chat'); // chat, tickets
  const [selectedTicketId, setSelectedTicketId] = useState(null);
  const [supportInput, setSupportInput] = useState('');
  const [supportMessages, setSupportMessages] = useState([
    { sender: 'bot', text: 'Namaste Store Partner! I am GuruAI support. You can file support tickets here.', timestamp: 'Just now' }
  ]);
  const [chatTicketCreated, setChatTicketCreated] = useState(null);

  const myStore = stores.find(s => s.id === 'store-1') || stores[0];
  
  const storeOrders = bookings.filter(b => b.selectedStoreId === myStore.id);
  const pendingOrders = storeOrders.filter(b => b.status === 'Confirmed' || b.status === 'Preparing');
  const activeOrder = storeOrders.find(b => b.id === selectedOrderId) || storeOrders[0];

  const handleAddInventoryItem = (e) => {
    e.preventDefault();
    if (!newItem.name.trim()) return;
    setCatalogItems([...catalogItems, { id: Date.now(), name: newItem.name, category: newItem.category, price: newItem.price, stockStatus: 'ok', stockLabel: 'In stock' }]);
    setNewItem({ name: '', category: 'Pooja Samagri', price: 100, stock: true });
    alert('Item added to catalogue!');
  };

  const handleToggleStock = (itemId) => {
    setCatalogItems(prev => prev.map(item => item.id === itemId ? {
      ...item,
      stockStatus: item.stockStatus === 'off' ? 'ok' : 'off',
      stockLabel: item.stockStatus === 'off' ? 'In stock' : 'Out of stock'
    } : item));
  };

  const handleUpdatePrice = (itemId, newPrice) => {
    setCatalogItems(prev => prev.map(item => item.id === itemId ? { ...item, price: parseInt(newPrice) || item.price } : item));
  };

  const handleSupportSubmit = (e) => {
    e.preventDefault();
    if (!supportInput.trim()) return;

    const userMsg = supportInput;
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setSupportMessages(prev => [...prev, { sender: 'user', text: userMsg, timestamp }]);
    setSupportInput('');

    setTimeout(() => {
      let reply = "";
      const lower = userMsg.toLowerCase();
      if (lower.includes('emergency') || lower.includes('payment') || lower.includes('failed')) {
        const tId = createSupportTicket('Payment & refund', 'High', userMsg);
        setChatTicketCreated(tId);
        reply = `⚠️ Ticket **${tId}** filed. Escalated to billing queue.`;
      } else {
        reply = "I've received your request. Type 'emergency' if you need human help immediately.";
      }
      setSupportMessages(prev => [...prev, { sender: 'bot', text: reply, timestamp }]);
    }, 1000);
  };

  // DESKTOP LAYOUT
  const storeTabTitles = {
    home: 'Store Dashboard',
    orders: 'Orders Queue',
    inventory: 'Inventory & Catalog',
    billing: 'Boost & Billing',
    support: 'HelpDesk Support',
    profile: 'Store Profile & Settings'
  };
  const storeUnreadNotifCount = notifications.filter(n => n.targetRole === 'store' && !n.read).length;

  const renderDesktop = () => {
    return (
      <div style={{ display: 'flex', height: '100vh', overflow: 'hidden', backgroundColor: '#faf6f0', color: '#2b2620', fontFamily: 'var(--font-body)' }}>

        {/* Left Sidebar — Light Sand Theme */}
        <div style={{ width: '260px', minWidth: '220px', flexShrink: 0, height: '100%', overflowY: 'auto', backgroundColor: '#faf3e4', color: '#2a1a17', borderRight: '1px solid #ebdcd0', padding: '24px 16px', display: 'flex', flexDirection: 'column', gap: '20px', boxSizing: 'border-box' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '28px' }}>🔱</span>
            <div>
              <h2 style={{ fontSize: '15px', color: '#b8894a', margin: 0, fontFamily: 'Playfair Display, serif' }}>Partner Portal</h2>
              <span style={{ fontSize: '10px', color: '#70665c' }}>{myStore.name}</span>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', flex: 1 }}>
            {[
              { id: 'home', label: '🏠 Store Dashboard' },
              { id: 'orders', label: '📦 Orders Queue' },
              { id: 'inventory', label: '📋 Inventory & Catalog' },
              { id: 'billing', label: '🚀 Boost & Billing' },
              { id: 'support', label: '❓ HelpDesk Support' },
              { id: 'profile', label: '👤 Store Profile' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: '12px 16px',
                  borderRadius: '10px',
                  border: activeTab === tab.id ? '1px solid #e2cfb0' : '1px solid transparent',
                  backgroundColor: activeTab === tab.id ? '#f3e6d0' : 'transparent',
                  color: activeTab === tab.id ? '#4a231d' : '#70665c',
                  fontWeight: 'bold',
                  fontSize: '13px',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'all 0.2s'
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Store profile segment */}
          <div style={{ borderTop: '1px solid #ebdcd0', paddingTop: '16px', display: 'flex', gap: '10px', alignItems: 'center' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#b8894a', color: '#fffdf8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>{(myStore.name || 'S').charAt(0)}</div>
            <div>
              <strong style={{ fontSize: '12px', display: 'block', color: '#2a1a17' }}>{myStore.name}</strong>
              <span style={{ fontSize: '10px', color: '#70665c' }}>Store Partner</span>
            </div>
          </div>
        </div>

        {/* Main Panel — its own independent scroll area */}
        <div style={{ flex: 1, minWidth: 0, height: '100%', overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>

          {/* Top Header Bar — sticky within the panel, profile + notifications */}
          <div style={{ position: 'sticky', top: 0, zIndex: 10, backgroundColor: '#faf6f0', borderBottom: '1px solid #ebdcd0', padding: '16px 24px', display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h1 style={{ fontSize: '18px', fontWeight: 'bold', margin: 0, color: '#2b1c12' }}>{storeTabTitles[activeTab] || 'Store Dashboard'}</h1>
              <span style={{ fontSize: '11px', color: '#70665c', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '2px' }}>
                ★ {myStore.rating} · {storeActive ? 'Open for orders' : 'Closed'}
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <button
                onClick={() => setNotificationsModalOpen(true)}
                style={{ position: 'relative', width: '38px', height: '38px', borderRadius: '50%', border: '1px solid #ebdcd0', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
              >
                <Bell size={16} color="#2b1c12" />
                {storeUnreadNotifCount > 0 && (
                  <span style={{ position: 'absolute', top: '-2px', right: '-2px', background: '#d32f2f', color: 'white', fontSize: '9px', fontWeight: 'bold', borderRadius: '10px', minWidth: '16px', height: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 3px', border: '1.5px solid #faf6f0' }}>
                    {storeUnreadNotifCount}
                  </span>
                )}
              </button>
              <button
                onClick={() => setProfileModalOpen(true)}
                style={{ display: 'flex', alignItems: 'center', gap: '8px', border: '1px solid #ebdcd0', background: 'white', borderRadius: '24px', padding: '4px 14px 4px 4px', cursor: 'pointer' }}
              >
                <div style={{ width: '30px', height: '30px', borderRadius: '50%', backgroundColor: '#ff6f00', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '12px', flexShrink: 0 }}>{(myStore.name || 'S').charAt(0)}</div>
                <span style={{ fontSize: '12px', fontWeight: 600, color: '#2b1c12' }}>{myStore.name}</span>
              </button>
            </div>
          </div>

          <div style={{ padding: '24px', flex: 1 }}>

          {activeTab === 'home' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {/* Stat Cards */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '16px' }}>
                <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '16px', padding: '16px', boxShadow: 'var(--shadow-sm)' }}>
                  <span style={{ fontSize: '11px', color: '#70665c', fontWeight: 'bold' }}>TODAY'S ORDERS</span>
                  <div style={{ fontSize: '24px', fontWeight: '800', color: '#ff6f00', marginTop: '4px' }}>{storeOrders.length}</div>
                </div>
                <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '16px', padding: '16px', boxShadow: 'var(--shadow-sm)' }}>
                  <span style={{ fontSize: '11px', color: '#70665c', fontWeight: 'bold' }}>REVENUE</span>
                  <div style={{ fontSize: '24px', fontWeight: '800', color: '#ff6f00', marginTop: '4px' }}>₹5,082</div>
                </div>
                <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '16px', padding: '16px', boxShadow: 'var(--shadow-sm)' }}>
                  <span style={{ fontSize: '11px', color: '#70665c', fontWeight: 'bold' }}>STORE RATING</span>
                  <div style={{ fontSize: '24px', fontWeight: '800', color: '#ffb300', marginTop: '4px' }}>★ {myStore.rating}</div>
                </div>
                <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '16px', padding: '16px', boxShadow: 'var(--shadow-sm)' }}>
                  <span style={{ fontSize: '11px', color: '#70665c', fontWeight: 'bold' }}>SPONSORED BOOST</span>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '4px' }}>
                    <span style={{ fontWeight: 'bold', color: myStore.isBoosted ? '#2e7d32' : '#70665c' }}>{myStore.isBoosted ? 'Active ✓' : 'Inactive'}</span>
                    <button 
                      onClick={() => { toggleStoreBoost(myStore.id); alert('Boost toggled!'); }}
                      style={{ padding: '4px 8px', borderRadius: '6px', fontSize: '10px', backgroundColor: '#ff6f00', color: 'white', border: 'none', cursor: 'pointer' }}
                    >
                      Toggle
                    </button>
                  </div>
                </div>
              </div>

              {/* Order alerts */}
              <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '16px', padding: '20px', boxShadow: 'var(--shadow-sm)' }}>
                <h3 style={{ fontSize: '15px', fontWeight: 'bold', marginBottom: '12px' }}>Order Processing Queue</h3>
                {pendingOrders.length === 0 ? (
                  <p style={{ color: '#70665c', fontSize: '12px' }}>No active orders needing preparation.</p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {pendingOrders.map(order => (
                      <div key={order.id} style={{ border: '1px solid #ebdcd0', padding: '12px', borderRadius: '12px', display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div>
                          <strong>{order.id}</strong> • {order.ritualCategory}
                          <span style={{ display: 'block', fontSize: '11px', color: '#70665c' }}>Deliver to: {order.devoteeAddress}</span>
                        </div>
                        <button onClick={() => { setActiveTab('orders'); setSelectedOrderId(order.id); }} className="btn-primary" style={{ padding: '6px 12px', fontSize: '11px' }}>Process Order</button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px', alignItems: 'flex-start' }}>
              {/* Orders List */}
              <div style={{ flex: '1 1 300px', backgroundColor: 'white', borderRadius: '16px', border: '1px solid #ebdcd0', padding: '16px', boxShadow: 'var(--shadow-sm)' }}>
                <h3 style={{ fontSize: '15px', fontWeight: 'bold', marginBottom: '12px' }}>Incoming Orders</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {storeOrders.map(o => (
                    <div 
                      key={o.id} 
                      onClick={() => setSelectedOrderId(o.id)}
                      style={{
                        padding: '12px', 
                        borderRadius: '10px', 
                        border: activeOrder?.id === o.id ? '2px solid #ff6f00' : '1px solid #ebdcd0',
                        backgroundColor: activeOrder?.id === o.id ? '#fff3e0' : 'white',
                        cursor: 'pointer'
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px' }}>
                        <strong>{o.id}</strong>
                        <span className="pill pill-success">{o.status}</span>
                      </div>
                      <span style={{ display: 'block', fontSize: '12px', marginTop: '4px', fontWeight: '600' }}>{o.ritualCategory}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Order Detail Workspace */}
              <div style={{ flex: '2 1 380px', backgroundColor: 'white', borderRadius: '16px', border: '1px solid #ebdcd0', padding: '20px', boxShadow: 'var(--shadow-sm)' }}>
                {activeOrder ? (
                  <div>
                    <div style={{ borderBottom: '1px solid #ebdcd0', paddingBottom: '12px', marginBottom: '16px' }}>
                      <span style={{ fontSize: '10px', color: '#70665c' }}>ORDER FULFILLMENT WORKSPACE</span>
                      <h2 style={{ fontSize: '16px', fontWeight: 'bold' }}>{activeOrder.id}</h2>
                      <p style={{ fontSize: '12px', color: '#70665c' }}>Devotee: <strong>{activeOrder.devoteeName}</strong> • Address: {activeOrder.devoteeAddress}</p>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                        <span>Samagri Kit Value:</span>
                        <strong>₹{activeOrder.paymentSplit.storeMaterials || 1100}</strong>
                      </div>

                      <div style={{ display: 'flex', gap: '10px' }}>
                        {activeOrder.status === 'Confirmed' && (
                          <button 
                            onClick={() => {
                              updateStoreOrderStatus(activeOrder.id, myStore.id, 'Preparing');
                              setBookings(prev => prev.map(b => b.id === activeOrder.id ? { ...b, status: 'In progress' } : b));
                              alert('Order accepted! Audit log updated.');
                            }}
                            className="btn-primary"
                          >
                            Accept & Start Preparing
                          </button>
                        )}

                        {activeOrder.status === 'In progress' && (
                          <button 
                            onClick={() => {
                              updateStoreOrderStatus(activeOrder.id, myStore.id, 'Packed');
                              alert('Order marked as Packed.');
                            }}
                            className="btn-primary"
                          >
                            Mark as Packed
                          </button>
                        )}
                        
                        <button 
                          onClick={() => {
                            updateStoreOrderStatus(activeOrder.id, myStore.id, 'Out for Delivery');
                            alert('Dispatched with driver!');
                          }}
                          className="btn-secondary"
                        >
                          Dispatch / Out for Delivery
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <p style={{ color: '#70665c', textAlign: 'center', padding: '40px' }}>Select an order from the list to fulfill.</p>
                )}
              </div>
            </div>
          )}

          {activeTab === 'inventory' && (
            <div style={{ backgroundColor: 'white', borderRadius: '16px', border: '1px solid #ebdcd0', padding: '20px', boxShadow: 'var(--shadow-sm)' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <h2 style={{ fontSize: '16px', fontWeight: 'bold' }}>Inventory Catalog</h2>
                <form onSubmit={handleAddInventoryItem} style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                  <input 
                    type="text" 
                    placeholder="Item Name" 
                    required 
                    value={newItem.name} 
                    onChange={e => setNewItem({...newItem, name: e.target.value})}
                    style={{ padding: '6px 10px', borderRadius: '6px', border: '1px solid #ebdcd0', fontSize: '12px' }}
                  />
                  <input 
                    type="number" 
                    placeholder="Price" 
                    required 
                    value={newItem.price} 
                    onChange={e => setNewItem({...newItem, price: parseInt(e.target.value) || 0})}
                    style={{ padding: '6px 10px', borderRadius: '6px', border: '1px solid #ebdcd0', fontSize: '12px', width: '70px' }}
                  />
                  <button type="submit" className="btn-primary" style={{ padding: '6px 12px', borderRadius: '6px', fontSize: '12px' }}>+ Add Item</button>
                </form>
              </div>

              <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', minWidth: '520px', borderCollapse: 'collapse', fontSize: '12px' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid #ebdcd0', textAlign: 'left' }}>
                    <th style={{ padding: '10px' }}>Item Name</th>
                    <th style={{ padding: '10px' }}>Category</th>
                    <th style={{ padding: '10px' }}>Price (₹)</th>
                    <th style={{ padding: '10px' }}>Stock</th>
                    <th style={{ padding: '10px' }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {catalogItems.map(item => (
                    <tr key={item.id} style={{ borderBottom: '1px solid #eee' }}>
                      <td style={{ padding: '10px' }}>{item.name}</td>
                      <td style={{ padding: '10px' }}>{item.category}</td>
                      <td style={{ padding: '10px' }}>
                        <input 
                          type="number" 
                          value={item.price}
                          onChange={e => handleUpdatePrice(item.id, e.target.value)}
                          style={{ width: '70px', padding: '4px', border: '1px solid #eee', borderRadius: '4px' }}
                        />
                      </td>
                      <td style={{ padding: '10px' }}>
                        <span 
                          onClick={() => handleToggleStock(item.id)}
                          style={{ 
                            padding: '4px 8px', 
                            borderRadius: '4px', 
                            backgroundColor: item.stock ? '#e8f5e9' : '#ffebee', 
                            color: item.stock ? '#2e7d32' : '#c62828',
                            fontWeight: 'bold',
                            cursor: 'pointer' 
                          }}
                        >
                          {item.stock ? 'In Stock' : 'Out of Stock'}
                        </span>
                      </td>
                      <td style={{ padding: '10px' }}>
                        <button 
                          onClick={() => setCatalogItems(catalogItems.filter(c => c.id !== item.id))}
                          style={{ color: '#c62828', border: 'none', background: 'none', cursor: 'pointer' }}
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              </div>
            </div>
          )}

          {activeTab === 'billing' && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px', alignItems: 'flex-start' }}>
              {/* Left: Boost status + appearance preview + upgrade */}
              <div style={{ flex: '1 1 300px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ background: 'linear-gradient(135deg, #4a231d, #5b2c22)', color: '#fffdf8', borderRadius: '16px', padding: '18px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: 'var(--shadow-sm)' }}>
                  <div>
                    <strong style={{ fontSize: '14px', display: 'block' }}>{myStore.isBoosted ? 'Boost active' : 'Boost inactive'}</strong>
                    <span style={{ fontSize: '10.5px', color: 'rgba(255,253,248,0.7)', marginTop: '2px', display: 'block' }}>
                      {myStore.isBoosted ? `Until ${myStore.subscriptionExpires || '20 Dec 2026'}` : 'Activate to appear in Sponsored slot'}
                    </span>
                  </div>
                  <button onClick={() => { toggleStoreBoost(myStore.id); alert('Boost toggled!'); }} style={{ padding: '8px 16px', borderRadius: '14px', border: 'none', backgroundColor: '#b8894a', color: '#2a1a17', fontWeight: 'bold', fontSize: '11.5px', cursor: 'pointer' }}>Manage</button>
                </div>

                <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '14px', padding: '14px 16px', boxShadow: 'var(--shadow-sm)' }}>
                  <strong style={{ fontSize: '12.5px', color: '#2b1c12', display: 'block' }}>How you'll appear</strong>
                  <span style={{ fontSize: '11px', color: '#70665c', marginTop: '4px', display: 'block' }}>
                    SPONSORED · {myStore.name} · ★ {myStore.rating} · {myStore.distance}
                  </span>
                </div>

                <button
                  onClick={() => alert('Upgrading boost campaign...')}
                  style={{ width: '100%', padding: '12px', borderRadius: '14px', backgroundColor: '#b8894a', color: '#2a1a17', border: 'none', fontWeight: 'bold', fontSize: '12.5px', cursor: 'pointer' }}
                >
                  Upgrade Boost
                </button>
              </div>

              {/* Right: metrics + invoices */}
              <div style={{ flex: '2 1 380px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px' }}>
                  {[
                    { val: '12.4k', lbl: 'IMPRESSIONS' },
                    { val: '890', lbl: 'CLICKS' },
                    { val: '7.2%', lbl: 'CTR' }
                  ].map((st, idx) => (
                    <div key={idx} style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '14px', padding: '16px 8px', textAlign: 'center', boxShadow: 'var(--shadow-sm)' }}>
                      <strong style={{ fontSize: '18px', color: '#2a1a17', display: 'block' }}>{st.val}</strong>
                      <span style={{ fontSize: '9.5px', fontWeight: 'bold', color: '#8c7e73', marginTop: '2px', display: 'block' }}>{st.lbl}</span>
                    </div>
                  ))}
                </div>

                <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '16px', padding: '20px', boxShadow: 'var(--shadow-sm)' }}>
                  <h3 style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '12px' }}>Billing & Invoices</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {invoices.map((inv, idx) => (
                      <div key={idx} style={{ border: '1px solid #ebdcd0', borderRadius: '12px', padding: '12px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <strong style={{ fontSize: '12.5px', color: '#2a1a17' }}>{inv.month}</strong>
                        <span style={{ fontSize: '10.5px', fontWeight: 'bold', backgroundColor: '#e6f4ee', color: '#0f9d6b', padding: '4px 10px', borderRadius: '12px' }}>
                          {inv.status} · {inv.amount}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'support' && (
            <div style={{ backgroundColor: 'white', borderRadius: '16px', border: '1px solid #ebdcd0', padding: '20px', boxShadow: 'var(--shadow-sm)' }}>
              <h3 style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '12px' }}>GuruAI Support Helpdesk</h3>
              <form onSubmit={handleSupportSubmit} style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                <input 
                  type="text" 
                  value={supportInput} 
                  onChange={e => setSupportInput(e.target.value)} 
                  placeholder="Need help with dispatch?" 
                  style={{ flex: 1, padding: '8px 12px', border: '1px solid #ebdcd0', borderRadius: '8px', fontSize: '12px' }}
                />
                <button type="submit" className="btn-primary">Send</button>
              </form>
            </div>
          )}

          {activeTab === 'profile' && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px', alignItems: 'flex-start' }}>

              {/* Left: Profile hero card */}
              <div style={{ flex: '1 1 300px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '20px', padding: '22px', boxShadow: 'var(--shadow-sm)', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                  <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
                    <div style={{ width: '52px', height: '52px', borderRadius: '14px', background: 'linear-gradient(135deg, #4a231d, #5b2c22)', color: '#fffdf8', fontWeight: 'bold', fontSize: '19px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Playfair Display, serif', flexShrink: 0 }}>
                      {(myStore.name || 'S').charAt(0)}
                    </div>
                    <div style={{ flex: 1 }}>
                      <strong style={{ fontSize: '15px', color: '#2a1a17', display: 'block' }}>{myStore.name}</strong>
                      <span style={{ fontSize: '11px', color: '#70665c', display: 'block' }}>Owner · Suresh Rao</span>
                      <span style={{ fontSize: '10.5px', color: '#70665c', display: 'block', marginTop: '2px' }}>★ {myStore.rating} · {myStore.distance}</span>
                    </div>
                  </div>
                  <button onClick={() => setEditProductModalOpen(true)} style={{ backgroundColor: 'white', border: '1.5px solid #2b1c12', borderRadius: '16px', padding: '9px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', cursor: 'pointer', fontWeight: 'bold', fontSize: '12px', color: '#2b1c12' }}>
                    ✏️ Edit Store Details
                  </button>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
                  {[
                    { label: "Today's Orders", val: String(storeOrders.length) },
                    { label: 'Rating', val: `★ ${myStore.rating}` },
                    { label: 'Boost', val: myStore.isBoosted ? 'Active' : 'Off' }
                  ].map((st, i) => (
                    <div key={i} style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '14px', padding: '12px 6px', textAlign: 'center', boxShadow: 'var(--shadow-sm)' }}>
                      <strong style={{ fontSize: '14px', color: '#2b1c12', display: 'block' }}>{st.val}</strong>
                      <span style={{ fontSize: '9.5px', color: '#8c7e73', marginTop: '2px', display: 'block' }}>{st.label}</span>
                    </div>
                  ))}
                </div>

                <button onClick={() => setViewState('launcher')} style={{ width: '100%', padding: '12px', borderRadius: '14px', backgroundColor: '#fdecea', color: '#c0392b', border: 'none', fontWeight: 'bold', fontSize: '12.5px', cursor: 'pointer' }}>
                  Switch Role / Sign Out
                </button>
              </div>

              {/* Right: Settings grid — mirrors mobile "You" tab rows */}
              <div style={{ flex: '2 1 420px' }}>
                <h3 style={{ fontSize: '13px', fontWeight: 'bold', color: '#2b1c12', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Store Settings</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
                  {[
                    { title: 'Category tabs', desc: 'Pooja Store · Flowers', icon: '🏷' },
                    { title: 'Delivery radius', desc: myStore.deliveryTime || '20–30 min', icon: '🚚' },
                    { title: 'Store hours', desc: 'Mon–Sat, 8am–8pm', icon: '🕒' },
                    { title: 'Payout account', desc: 'HDFC •• 4821', icon: '💳' },
                    { title: 'Orders & invoices', desc: `${storeOrders.length} total orders`, icon: '🧾' },
                    { title: 'Help & support', desc: 'GuruAI', icon: '❓', action: () => setActiveTab('support') },
                    { title: 'KYC & documents', desc: myStore.kycStatus || 'Verified', icon: '🛡', chip: true }
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      onClick={item.action}
                      style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '14px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '10px', cursor: item.action ? 'pointer' : 'default', boxShadow: 'var(--shadow-sm)' }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <span style={{ fontSize: '20px' }}>{item.icon}</span>
                        {item.chip ? (
                          <span style={{ fontSize: '9px', fontWeight: 'bold', backgroundColor: '#e6f4ee', color: '#0f9d6b', padding: '3px 8px', borderRadius: '12px' }}>{item.desc}</span>
                        ) : (
                          <span style={{ fontSize: '13px', color: '#a09488' }}>›</span>
                        )}
                      </div>
                      <div>
                        <strong style={{ fontSize: '12.5px', color: '#2b1c12', display: 'block' }}>{item.title}</strong>
                        {!item.chip && <span style={{ fontSize: '10.5px', color: '#70665c' }}>{item.desc}</span>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          </div>
        </div>
      </div>
    );
  };

  // TABLET LAYOUT
  const renderTablet = () => {
    return (
      <div style={{ display: 'flex', minHeight: '80vh', backgroundColor: '#faf6f0', color: '#2b2620', fontFamily: 'var(--font-body)' }}>
        <div style={{ width: '80px', backgroundColor: '#141a29', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px', padding: '20px 0' }}>
          <span style={{ fontSize: '32px' }}>🔱</span>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', flex: 1 }}>
            {['home', 'orders', 'inventory', 'support'].map(tab => (
              <button 
                key={tab} 
                onClick={() => setActiveTab(tab)} 
                style={{ 
                  width: '44px', 
                  height: '44px', 
                  borderRadius: '10px', 
                  border: 'none', 
                  backgroundColor: activeTab === tab ? '#ff6f00' : 'transparent',
                  color: 'white',
                  cursor: 'pointer' 
                }}
              >
                {tab.substring(0, 2).toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <div style={{ flex: 1, padding: '16px', overflowY: 'auto' }}>
          {activeTab === 'home' && (
            <div>
              <h3 style={{ fontSize: '14px', fontWeight: 'bold' }}>Store Partner Console</h3>
              <p>Welcome to your Store tablet manager. Please check your Orders tab to manage and fulfill incoming pooja samagri shipments.</p>
            </div>
          )}
          {activeTab === 'orders' && (
            <div>
              {storeOrders.map(o => (
                <div key={o.id} style={{ border: '1px solid #ebdcd0', padding: '12px', borderRadius: '12px', marginBottom: '8px', backgroundColor: 'white' }}>
                  <strong>{o.id}</strong> • {o.ritualCategory}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  };

  // MOBILE LAYOUT
  const renderMobile = () => {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%', position: 'relative', backgroundColor: '#fffdf8', fontFamily: "'Public Sans', sans-serif" }}>
        
        {/* Content Container based on Active Tab */}
        <div className="custom-scroll" style={{ flex: 1, overflowY: 'auto', padding: '12px 16px 75px 16px', boxSizing: 'border-box' }}>
          
          {/* TAB 1: STORE DASHBOARD HOME (P3) */}
          {activeTab === 'home' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {/* Top Bar with Avatar, Store Name & Toggle */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '4px' }}>
                <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'linear-gradient(135deg, #4a231d, #5b2c22)', color: '#fffdf8', fontWeight: 'bold', fontSize: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Playfair Display, serif', flexShrink: 0 }}>
                  S
                </div>
                <div style={{ flex: 1 }}>
                  <strong style={{ fontSize: '15px', color: '#2a1a17', fontFamily: 'Playfair Display, serif', display: 'block' }}>Shri Krishna Samagri</strong>
                  <span style={{ fontSize: '10.5px', color: 'rgba(42,26,23,0.6)' }}>4.8★ (612) · Jayanagar</span>
                </div>
                {/* Store ON/OFF Toggle Switch */}
                <div 
                  onClick={() => setStoreActive(!storeActive)}
                  style={{ width: '42px', height: '22px', borderRadius: '999px', backgroundColor: storeActive ? '#0f9d6b' : 'rgba(42,26,23,0.15)', position: 'relative', cursor: 'pointer', flexShrink: 0, transition: 'all 0.2s' }}
                >
                  <div style={{ position: 'absolute', top: '2px', left: storeActive ? '22px' : '2px', width: '18px', height: '18px', borderRadius: '50%', backgroundColor: 'white', transition: 'all 0.2s', boxShadow: '0 1px 3px rgba(0,0,0,0.2)' }}></div>
                </div>
              </div>

              {/* 4 Stat Cards Row */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px' }}>
                {[
                  { val: '₹6.2k', lbl: 'TODAY' },
                  { val: '14', lbl: 'ORDERS' },
                  { val: '4.8★', lbl: 'RATING' },
                  { val: 'Active', lbl: 'BOOST' }
                ].map((st, i) => (
                  <div key={i} style={{ backgroundColor: 'white', border: '1px solid rgba(42,26,23,0.12)', borderRadius: '12px', padding: '8px 4px', textAlign: 'center' }}>
                    <strong style={{ fontSize: '13px', color: '#2a1a17', fontFamily: 'Playfair Display, serif', display: 'block' }}>{st.val}</strong>
                    <span style={{ fontSize: '8px', fontWeight: 'bold', letterSpacing: '0.5px', color: 'rgba(42,26,23,0.5)', marginTop: '2px', display: 'block' }}>{st.lbl}</span>
                  </div>
                ))}
              </div>

              {/* Amber New Orders Notification Banner */}
              <div 
                onClick={() => setActiveTab('orders')}
                style={{ background: 'linear-gradient(135deg, #4a231d, #5b2c22)', color: '#fffdf8', borderRadius: '14px', padding: '12px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', boxShadow: '0 4px 12px rgba(74, 35, 29, 0.2)' }}
              >
                <div>
                  <strong style={{ fontSize: '12px', display: 'block' }}>3 new orders waiting</strong>
                  <span style={{ fontSize: '9.5px', color: 'rgba(255,253,248,0.7)', marginTop: '1px', display: 'block' }}>Oldest placed 6 min ago</span>
                </div>
                <span style={{ fontSize: '11px', color: '#b8894a', fontWeight: 'bold' }}>Review →</span>
              </div>

              {/* 4 Quick Action Buttons Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px' }}>
                {[
                  { icon: '📦', label: 'Orders', tab: 'orders', bg: '#4a231d', color: 'white' },
                  { icon: '🗂', label: 'Inventory', tab: 'inventory', bg: 'white', color: '#4a231d' },
                  { icon: '🚀', label: 'Boost', tab: 'boost', bg: 'white', color: '#4a231d' },
                  { icon: '💳', label: 'Payouts', tab: 'you', bg: 'white', color: '#4a231d' }
                ].map((q, idx) => (
                  <div 
                    key={idx}
                    onClick={() => setActiveTab(q.tab)}
                    style={{ backgroundColor: q.bg, color: q.color, border: '1px solid rgba(42,26,23,0.12)', borderRadius: '11px', padding: '10px 4px', textAlign: 'center', fontSize: '9px', fontWeight: 'bold', cursor: 'pointer' }}
                  >
                    <span style={{ fontSize: '16px', display: 'block', marginBottom: '3px' }}>{q.icon}</span>
                    {q.label}
                  </div>
                ))}
              </div>

              {/* This Week Performance Card */}
              <div style={{ backgroundColor: 'white', border: '1px solid rgba(42,26,23,0.12)', borderRadius: '13px', padding: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong style={{ fontSize: '12px', color: '#2a1a17' }}>This week</strong>
                  <span style={{ fontSize: '9px', fontWeight: 'bold', backgroundColor: '#e6f4ee', color: '#0f9d6b', padding: '3px 8px', borderRadius: '12px' }}>↑ 12%</span>
                </div>
                <span style={{ fontSize: '10px', color: 'rgba(42,26,23,0.6)', marginTop: '4px', display: 'block' }}>₹38,400 revenue · 92 orders · 2 refunds</span>
              </div>

              {/* Low Stock Alert Card */}
              <div style={{ backgroundColor: 'white', border: '1px solid rgba(42,26,23,0.12)', borderRadius: '13px', padding: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong style={{ fontSize: '12px', color: '#2a1a17' }}>Low stock alert</strong>
                  <span style={{ fontSize: '9px', fontWeight: 'bold', backgroundColor: '#fdecea', color: '#c0392b', padding: '3px 8px', borderRadius: '12px' }}>2 items</span>
                </div>
                <span style={{ fontSize: '10px', color: 'rgba(42,26,23,0.6)', marginTop: '4px', display: 'block' }}>Ganesh Puja Kit (5 left) · Camphor Pack (0 left)</span>
              </div>
            </div>
          )}

          {/* TAB 2: ORDERS QUEUE (P4 & P5) */}
          {activeTab === 'orders' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <h2 style={{ fontSize: '18px', fontFamily: 'Playfair Display, serif', fontWeight: 'bold', color: '#2a1a17', margin: '4px 0 0 0' }}>
                Orders
              </h2>

              {/* Order Filter Tabs */}
              <div style={{ display: 'flex', gap: '6px', overflowX: 'auto', paddingBottom: '2px' }} className="custom-scroll">
                {[
                  { id: 'new', label: 'New · 3' },
                  { id: 'preparing', label: 'Preparing · 2' },
                  { id: 'out', label: 'Out for delivery · 1' },
                  { id: 'delivered', label: 'Delivered' }
                ].map(t => {
                  const isActive = orderFilter === t.id;
                  return (
                    <button
                      key={t.id}
                      onClick={() => setOrderFilter(t.id)}
                      style={{
                        padding: '6px 12px',
                        borderRadius: '20px',
                        backgroundColor: isActive ? '#4a231d' : 'white',
                        color: isActive ? '#fffdf8' : 'rgba(42,26,23,0.6)',
                        border: isActive ? 'none' : '1px solid rgba(42,26,23,0.12)',
                        fontWeight: 'bold',
                        fontSize: '10px',
                        whiteSpace: 'nowrap',
                        cursor: 'pointer'
                      }}
                    >
                      {t.label}
                    </button>
                  );
                })}
              </div>

              {/* Orders List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {ordersList.map(ord => (
                  <div key={ord.id} style={{ backgroundColor: 'white', border: '1px solid rgba(42,26,23,0.12)', borderRadius: '14px', padding: '12px', boxShadow: '0 2px 6px rgba(0,0,0,0.02)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <strong style={{ fontSize: '13px', color: '#2a1a17' }}>#{ord.id}</strong>
                      <span style={{ fontSize: '9px', fontWeight: 'bold', backgroundColor: ord.status === 'new' ? '#f3e6d0' : ord.status === 'preparing' ? '#eef2ff' : '#e6f4ee', color: ord.status === 'new' ? '#4a231d' : ord.status === 'preparing' ? '#3b4ba0' : '#0f9d6b', padding: '3px 8px', borderRadius: '12px', textTransform: 'capitalize' }}>
                        {ord.status}
                      </span>
                    </div>

                    <span style={{ fontSize: '11px', color: 'rgba(42,26,23,0.7)', marginTop: '3px', display: 'block' }}>
                      {ord.customer} · {ord.items} · ₹{ord.total}
                    </span>
                    <span style={{ fontSize: '9.5px', color: 'rgba(42,26,23,0.45)', marginTop: '2px', display: 'block' }}>
                      {ord.time} · {ord.location}
                    </span>

                    {ord.linkedBooking && (
                      <div style={{ fontSize: '9.5px', color: '#4a231d', backgroundColor: '#f3e6d0', padding: '4px 8px', borderRadius: '8px', marginTop: '6px' }}>
                        Linked to booking {ord.linkedBooking}
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div style={{ display: 'flex', gap: '6px', marginTop: '10px' }}>
                      {ord.status === 'new' && (
                        <>
                          <button onClick={() => alert(`Accepted order #${ord.id}`)} style={{ flex: 1, padding: '8px', borderRadius: '9px', backgroundColor: '#4a231d', color: '#fffdf8', border: 'none', fontWeight: 'bold', fontSize: '10.5px', cursor: 'pointer' }}>Accept</button>
                          <button onClick={() => alert(`Rejected order #${ord.id}`)} style={{ flex: 1, padding: '8px', borderRadius: '9px', backgroundColor: 'white', color: '#4a231d', border: '1px solid rgba(42,26,23,0.12)', fontWeight: 'bold', fontSize: '10.5px', cursor: 'pointer' }}>Reject</button>
                        </>
                      )}
                      {ord.status === 'preparing' && (
                        <button onClick={() => alert(`Delivery partner assigned for #${ord.id}`)} style={{ width: '100%', padding: '8px', borderRadius: '9px', backgroundColor: '#b8894a', color: '#2a1a17', border: 'none', fontWeight: 'bold', fontSize: '10.5px', cursor: 'pointer' }}>Assign delivery partner</button>
                      )}
                      {ord.status === 'out' && (
                        <button onClick={() => alert(`Tracking delivery partner for #${ord.id}`)} style={{ width: '100%', padding: '8px', borderRadius: '9px', backgroundColor: 'white', color: '#4a231d', border: '1px solid rgba(42,26,23,0.12)', fontWeight: 'bold', fontSize: '10.5px', cursor: 'pointer' }}>Track Delivery Partner</button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: INVENTORY & CATALOGUE MANAGEMENT (P6 & P7) */}
          {activeTab === 'inventory' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {/* Header Title & Add Button */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '4px' }}>
                <div>
                  <h2 style={{ fontSize: '18px', fontFamily: 'Playfair Display, serif', fontWeight: 'bold', color: '#2a1a17', margin: 0 }}>
                    Inventory & Catalog
                  </h2>
                  <span style={{ fontSize: '10.5px', color: 'rgba(42,26,23,0.55)' }}>Manage item pricing, stock & ritual bundles</span>
                </div>
                <button 
                  onClick={() => {
                    setEditingItem({ id: Date.now(), name: '', category: 'Kits', price: 100, stockQty: 10, inBundle: true });
                    setEditProductModalOpen(true);
                  }}
                  style={{
                    padding: '8px 14px',
                    borderRadius: '14px',
                    border: 'none',
                    background: 'linear-gradient(135deg, #b8894a, #d4a359)',
                    color: '#2a1a17',
                    fontWeight: 'bold',
                    fontSize: '11px',
                    cursor: 'pointer',
                    boxShadow: '0 4px 12px rgba(184, 137, 74, 0.35)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}
                >
                  <span>+ Add Product</span>
                </button>
              </div>

              {/* Search Bar Input */}
              <div style={{ position: 'relative' }}>
                <input 
                  type="text" 
                  placeholder="Search products by name or category..." 
                  style={{
                    width: '100%',
                    padding: '10px 14px 10px 36px',
                    borderRadius: '16px',
                    border: '1px solid rgba(42,26,23,0.12)',
                    backgroundColor: 'white',
                    fontSize: '11.5px',
                    boxSizing: 'border-box',
                    outline: 'none',
                    boxShadow: '0 2px 6px rgba(0,0,0,0.02)'
                  }}
                />
                <span style={{ position: 'absolute', left: '12px', top: '10px', fontSize: '13px', color: 'rgba(42,26,23,0.4)' }}>🔍</span>
              </div>

              {/* Quick Inventory Summary Ribbon */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px' }}>
                {[
                  { label: 'TOTAL', val: catalogItems.length, color: '#2a1a17' },
                  { label: 'IN STOCK', val: catalogItems.filter(i => i.stockStatus === 'ok').length, color: '#0f9d6b' },
                  { label: 'LOW STOCK', val: catalogItems.filter(i => i.stockStatus === 'low').length, color: '#d97706' },
                  { label: 'OUT', val: catalogItems.filter(i => i.stockStatus === 'off').length, color: '#dc2626' }
                ].map((m, idx) => (
                  <div key={idx} style={{ backgroundColor: 'white', border: '1px solid rgba(42,26,23,0.12)', borderRadius: '12px', padding: '8px 4px', textAlign: 'center' }}>
                    <strong style={{ fontSize: '14px', color: m.color, fontFamily: 'Playfair Display, serif', display: 'block' }}>{m.val}</strong>
                    <span style={{ fontSize: '7.5px', fontWeight: 'bold', color: 'rgba(42,26,23,0.5)', marginTop: '2px', display: 'block' }}>{m.label}</span>
                  </div>
                ))}
              </div>

              {/* Category Filter Chips */}
              <div style={{ display: 'flex', gap: '6px', overflowX: 'auto', paddingBottom: '2px' }} className="custom-scroll">
                {[
                  { id: 'all', label: '✨ All' },
                  { id: 'flowers', label: '🌸 Flowers' },
                  { id: 'kits', label: '📦 Kits' },
                  { id: 'idols', label: '🛕 Idols' },
                  { id: 'oils', label: '🪔 Oils' }
                ].map(cat => {
                  const isActive = catalogFilter === cat.id;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setCatalogFilter(cat.id)}
                      style={{
                        padding: '6px 14px',
                        borderRadius: '20px',
                        backgroundColor: isActive ? '#4a231d' : 'white',
                        color: isActive ? '#fffdf8' : 'rgba(42,26,23,0.65)',
                        border: isActive ? 'none' : '1px solid rgba(42,26,23,0.12)',
                        fontWeight: 'bold',
                        fontSize: '10.5px',
                        cursor: 'pointer',
                        whiteSpace: 'nowrap',
                        boxShadow: isActive ? '0 2px 8px rgba(74, 35, 29, 0.2)' : 'none'
                      }}
                    >
                      {cat.label}
                    </button>
                  );
                })}
              </div>

              {/* Premium Inventory Product Cards */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {catalogItems
                  .filter(item => catalogFilter === 'all' || item.category.toLowerCase() === catalogFilter)
                  .map(item => (
                    <div 
                      key={item.id} 
                      style={{
                        backgroundColor: 'white',
                        border: '1px solid rgba(42,26,23,0.12)',
                        borderRadius: '16px',
                        padding: '14px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '10px',
                        boxShadow: '0 2px 8px rgba(0,0,0,0.02)'
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                          <img 
                            src={item.img} 
                            alt={item.name} 
                            style={{ width: '52px', height: '52px', borderRadius: '12px', objectFit: 'cover', border: '1px solid #f3e7d0', flexShrink: 0 }}
                            onError={(e) => { e.target.style.display = 'none'; }}
                          />
                          <div>
                            <strong style={{ fontSize: '13.5px', color: '#2a1a17', display: 'block' }}>{item.name}</strong>
                            <span style={{ fontSize: '10.5px', color: 'rgba(42,26,23,0.55)', marginTop: '2px', display: 'block' }}>Category: {item.category}</span>
                          </div>
                        </div>

                        {/* Price Badge */}
                        <strong style={{ fontSize: '15px', color: '#4a231d', fontFamily: 'Playfair Display, serif' }}>
                          ₹{item.price}
                        </strong>
                      </div>

                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(42,26,23,0.08)', paddingTop: '10px' }}>
                        {/* Stock Status Pill */}
                        <span style={{
                          padding: '4px 10px',
                          borderRadius: '12px',
                          fontSize: '9.5px',
                          fontWeight: 'bold',
                          backgroundColor: item.stockStatus === 'ok' ? '#e6f4ee' : item.stockStatus === 'low' ? '#fdecea' : 'rgba(42,26,23,0.08)',
                          color: item.stockStatus === 'ok' ? '#0f9d6b' : item.stockStatus === 'low' ? '#c0392b' : 'rgba(42,26,23,0.5)',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px'
                        }}>
                          {item.stockStatus === 'ok' ? '✓ In Stock' : item.stockStatus === 'low' ? '⚠️ 5 Left' : '✕ Out of Stock'}
                        </span>

                        {/* Card Action Buttons */}
                        <div style={{ display: 'flex', gap: '6px' }}>
                          <button
                            onClick={() => {
                              setEditingItem({ id: item.id, name: item.name, category: item.category, price: item.price, stockQty: item.stockStatus === 'low' ? 5 : 20, inBundle: true, img: item.img });
                              setEditProductModalOpen(true);
                            }}
                            style={{
                              padding: '5px 12px',
                              borderRadius: '10px',
                              backgroundColor: '#faf3e4',
                              border: '1px solid #f3e7d0',
                              color: '#4a231d',
                              fontWeight: 'bold',
                              fontSize: '10px',
                              cursor: 'pointer'
                            }}
                          >
                            ✏️ Edit
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(item.id)}
                            style={{
                              padding: '5px 10px',
                              borderRadius: '10px',
                              backgroundColor: '#fdecea',
                              border: 'none',
                              color: '#c0392b',
                              fontWeight: 'bold',
                              fontSize: '10px',
                              cursor: 'pointer'
                            }}
                          >
                            🗑 Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* TAB 4: BOOST & BILLING (P8) */}
          {activeTab === 'boost' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ marginTop: '4px' }}>
                <h2 style={{ fontSize: '18px', fontFamily: 'Playfair Display, serif', fontWeight: 'bold', color: '#2a1a17', margin: 0 }}>
                  Boost & billing
                </h2>
                <span style={{ fontSize: '10.5px', color: 'rgba(42,26,23,0.55)' }}>Get into the SPONSORED slot on the Stores tab</span>
              </div>

              {/* Active Banner */}
              <div style={{ background: 'linear-gradient(135deg, #4a231d, #5b2c22)', color: '#fffdf8', borderRadius: '14px', padding: '12px 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <strong style={{ fontSize: '12px', display: 'block' }}>Boost active</strong>
                  <span style={{ fontSize: '9.5px', color: 'rgba(255,253,248,0.7)', marginTop: '1px', display: 'block' }}>Until 20 Dec 2026</span>
                </div>
                <span style={{ fontSize: '11px', color: '#b8894a', fontWeight: 'bold', cursor: 'pointer' }}>Manage</span>
              </div>

              {/* How You'll Appear Preview */}
              <div style={{ backgroundColor: 'white', border: '1px solid rgba(42,26,23,0.12)', borderRadius: '13px', padding: '12px' }}>
                <strong style={{ fontSize: '11.5px', color: '#2a1a17', display: 'block' }}>How you'll appear</strong>
                <span style={{ fontSize: '10px', color: 'rgba(42,26,23,0.55)', marginTop: '4px', display: 'block' }}>
                  SPONSORED · Shri Krishna Samagri · 4.8★ · 2.4 km
                </span>
              </div>

              {/* Metrics Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
                {[
                  { val: '12.4k', lbl: 'IMPRESSIONS' },
                  { val: '890', lbl: 'CLICKS' },
                  { val: '7.2%', lbl: 'CTR' }
                ].map((st, idx) => (
                  <div key={idx} style={{ backgroundColor: 'white', border: '1px solid rgba(42,26,23,0.12)', borderRadius: '12px', padding: '10px 4px', textAlign: 'center' }}>
                    <strong style={{ fontSize: '14px', color: '#2a1a17', fontFamily: 'Playfair Display, serif', display: 'block' }}>{st.val}</strong>
                    <span style={{ fontSize: '8px', fontWeight: 'bold', color: 'rgba(42,26,23,0.5)', marginTop: '2px', display: 'block' }}>{st.lbl}</span>
                  </div>
                ))}
              </div>

              {/* Invoices List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {invoices.map((inv, idx) => (
                  <div key={idx} style={{ backgroundColor: 'white', border: '1px solid rgba(42,26,23,0.12)', borderRadius: '13px', padding: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <strong style={{ fontSize: '12px', color: '#2a1a17' }}>{inv.month}</strong>
                    <span style={{ fontSize: '9px', fontWeight: 'bold', backgroundColor: '#e6f4ee', color: '#0f9d6b', padding: '3px 8px', borderRadius: '12px' }}>
                      Paid · {inv.amount}
                    </span>
                  </div>
                ))}
              </div>

              {/* Upgrade Button */}
              <button 
                onClick={() => alert('Upgrading boost campaign...')}
                style={{ width: '100%', padding: '12px', borderRadius: '12px', backgroundColor: '#b8894a', color: '#2a1a17', border: 'none', fontWeight: 'bold', fontSize: '12px', cursor: 'pointer', marginTop: '4px' }}
              >
                Upgrade boost
              </button>
            </div>
          )}

          {/* TAB 5: STORE PROFILE & SETTINGS (P9) */}
          {activeTab === 'you' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {/* Profile Card */}
              <div style={{ backgroundColor: 'white', border: '1px solid rgba(42,26,23,0.12)', borderRadius: '16px', padding: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <div style={{ width: '42px', height: '42px', borderRadius: '12px', background: 'linear-gradient(135deg, #4a231d, #5b2c22)', color: '#fffdf8', fontWeight: 'bold', fontSize: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'Playfair Display, serif' }}>
                    S
                  </div>
                  <div>
                    <strong style={{ fontSize: '14px', color: '#2a1a17', display: 'block' }}>Shri Krishna Samagri</strong>
                    <span style={{ fontSize: '10.5px', color: 'rgba(42,26,23,0.55)', display: 'block', marginTop: '1px' }}>Owner · Suresh Rao</span>
                  </div>
                </div>

                <button 
                  onClick={() => setEditProductModalOpen(true)}
                  style={{ padding: '6px 12px', borderRadius: '12px', border: '1px solid rgba(42,26,23,0.12)', backgroundColor: 'white', color: '#4a231d', fontWeight: 'bold', fontSize: '11px', cursor: 'pointer' }}
                >
                  Edit
                </button>
              </div>

              {/* Settings Rows List */}
              <div style={{ backgroundColor: 'white', border: '1px solid rgba(42,26,23,0.12)', borderRadius: '16px', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                {[
                  { title: '🏷 Category tabs', val: 'Pooja Store · Flowers ›' },
                  { title: '🚚 Delivery radius', val: '20–30 min ›' },
                  { title: '🕒 Store hours', val: 'Mon–Sat, 8am–8pm ›' },
                  { title: '💳 Payout account', val: 'HDFC •• 4821 ›' },
                  { title: '🧾 Orders & invoices', val: '›' },
                  { title: '❓ Help & support', val: 'GuruAI ›' },
                  { title: '🛡 KYC & documents', val: 'Verified', chip: true }
                ].map((row, idx) => (
                  <div key={idx} style={{ padding: '12px 14px', borderBottom: idx < 6 ? '1px solid rgba(42,26,23,0.12)' : 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '12px', fontWeight: '700', color: '#2a1a17' }}>{row.title}</span>
                    {row.chip ? (
                      <span style={{ fontSize: '9px', fontWeight: 'bold', backgroundColor: '#e6f4ee', color: '#0f9d6b', padding: '3px 8px', borderRadius: '12px' }}>{row.val}</span>
                    ) : (
                      <span style={{ fontSize: '10.5px', color: 'rgba(42,26,23,0.55)' }}>{row.val}</span>
                    )}
                  </div>
                ))}
              </div>

              {/* Log out Button */}
              <button 
                onClick={() => alert('Logged out.')}
                style={{ width: '100%', padding: '12px', borderRadius: '14px', backgroundColor: '#fdecea', color: '#c0392b', border: 'none', fontWeight: 'bold', fontSize: '12px', cursor: 'pointer', marginBottom: '16px' }}
              >
                Log out
              </button>
            </div>
          )}
        </div>

        {/* Bottom Navigation matching spec (Home, Orders, Inventory, Boost, You) */}
        <div style={{ position: 'absolute', left: 0, right: 0, bottom: 0, display: 'flex', justifyContent: 'space-around', padding: '9px 4px 12px', backgroundColor: '#ffffff', borderTop: '1px solid rgba(42,26,23,0.12)', zIndex: 10 }}>
          {[
            { id: 'home', label: 'Home', icon: '⌂' },
            { id: 'orders', label: 'Orders', icon: '📦' },
            { id: 'inventory', label: 'Inventory', icon: '🗂' },
            { id: 'boost', label: 'Boost', icon: '🚀' },
            { id: 'you', label: 'You', icon: '☺' }
          ].map(tab => {
            const isActive = activeTab === tab.id;
            return (
              <div 
                key={tab.id} 
                onClick={() => setActiveTab(tab.id)}
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px', cursor: 'pointer', color: isActive ? '#2a1a17' : 'rgba(42,26,23,0.4)' }}
              >
                <span style={{ fontSize: '14px' }}>{tab.icon}</span>
                <span style={{ fontSize: '8.5px', fontWeight: 'bold' }}>{tab.label}</span>
              </div>
            );
          })}
        </div>

        {/* Add/Edit Product Modal */}
        {editProductModalOpen && (
          <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.6)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }}>
            <div style={{ backgroundColor: '#fffdf8', borderRadius: '24px', padding: '24px', width: '100%', maxWidth: '440px', border: '1px solid rgba(42,26,23,0.12)', display: 'flex', flexDirection: 'column', gap: '14px', maxHeight: '90vh', overflowY: 'auto' }} className="custom-scroll">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(42,26,23,0.12)', paddingBottom: '10px' }}>
                <h3 style={{ fontSize: '18px', fontFamily: 'Playfair Display, serif', fontWeight: 'bold', margin: 0, color: '#2a1a17' }}>
                  {catalogItems.find(i => i.id === editingItem.id) ? 'Edit product' : 'Add new product'}
                </h3>
                <button onClick={() => setEditProductModalOpen(false)} style={{ border: 'none', background: 'none', fontSize: '22px', fontWeight: 'bold', cursor: 'pointer', color: 'rgba(42,26,23,0.5)' }}>×</button>
              </div>

              {/* Product Photo Upload / Preview */}
              <div>
                <label style={{ fontSize: '8.5px', fontWeight: 'bold', color: 'rgba(42,26,23,0.5)', letterSpacing: '0.5px' }}>PRODUCT PHOTO</label>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginTop: '6px' }}>
                  <img 
                    src={editingItem.img || 'https://images.unsplash.com/photo-1609357605129-26f69add5d6e?w=300&auto=format&fit=crop'} 
                    alt="Preview" 
                    style={{ width: '64px', height: '64px', borderRadius: '14px', objectFit: 'cover', border: '1px solid #f3e7d0' }}
                  />
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <input 
                      type="text" 
                      placeholder="Paste Image URL..." 
                      value={editingItem.img || ''} 
                      onChange={e => setEditingItem({ ...editingItem, img: e.target.value })} 
                      style={{ padding: '8px 10px', borderRadius: '8px', border: '1px solid rgba(42,26,23,0.12)', fontSize: '11px' }}
                    />
                    <button 
                      type="button" 
                      onClick={() => alert('Camera upload feature ready! URL auto-populated.')} 
                      style={{ padding: '6px', borderRadius: '8px', backgroundColor: '#faf3e4', border: '1px solid #f3e7d0', color: '#4a231d', fontSize: '10px', fontWeight: 'bold', cursor: 'pointer' }}
                    >
                      📸 Upload / Take Photo
                    </button>
                  </div>
                </div>
              </div>

              <div>
                <label style={{ fontSize: '8.5px', fontWeight: 'bold', color: 'rgba(42,26,23,0.5)', letterSpacing: '0.5px' }}>PRODUCT NAME</label>
                <input 
                  type="text" 
                  value={editingItem.name}
                  onChange={e => setEditingItem({ ...editingItem, name: e.target.value })}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid rgba(42,26,23,0.12)', fontSize: '12px', marginTop: '4px', boxSizing: 'border-box' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div>
                  <label style={{ fontSize: '8.5px', fontWeight: 'bold', color: 'rgba(42,26,23,0.5)', letterSpacing: '0.5px' }}>CATEGORY</label>
                  <select 
                    value={editingItem.category}
                    onChange={e => setEditingItem({ ...editingItem, category: e.target.value })}
                    style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid rgba(42,26,23,0.12)', fontSize: '12px', marginTop: '4px', boxSizing: 'border-box' }}
                  >
                    <option value="Kits">Kits</option>
                    <option value="Flowers">Flowers</option>
                    <option value="Idols">Idols</option>
                    <option value="Oils">Oils</option>
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: '8.5px', fontWeight: 'bold', color: 'rgba(42,26,23,0.5)', letterSpacing: '0.5px' }}>PRICE (₹)</label>
                  <input 
                    type="number" 
                    value={editingItem.price}
                    onChange={e => setEditingItem({ ...editingItem, price: parseInt(e.target.value) || 0 })}
                    style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid rgba(42,26,23,0.12)', fontSize: '12px', marginTop: '4px', boxSizing: 'border-box' }}
                  />
                </div>
              </div>

              <div>
                <label style={{ fontSize: '8.5px', fontWeight: 'bold', color: 'rgba(42,26,23,0.5)', letterSpacing: '0.5px' }}>STOCK QUANTITY</label>
                <input 
                  type="number" 
                  value={editingItem.stockQty}
                  onChange={e => setEditingItem({ ...editingItem, stockQty: parseInt(e.target.value) || 0 })}
                  style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', border: '1px solid rgba(42,26,23,0.12)', fontSize: '12px', marginTop: '4px', boxSizing: 'border-box' }}
                />
              </div>

              {/* Include in ritual bundle toggle card */}
              <div style={{ backgroundColor: '#f3e6d0', borderRadius: '12px', padding: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <strong style={{ fontSize: '11.5px', color: '#2a1a17' }}>Include in ritual bundle</strong>
                  <input type="checkbox" checked={editingItem.inBundle} onChange={e => setEditingItem({ ...editingItem, inBundle: e.target.checked })} style={{ width: '18px', height: '18px', cursor: 'pointer' }} />
                </div>
                <span style={{ fontSize: '9.5px', color: 'rgba(42,26,23,0.6)', marginTop: '3px', display: 'block' }}>Satyanarayana Vratam kit · 32 items (Marketplace hub)</span>
              </div>

              {/* Action Buttons Row: Save & Delete */}
              <div style={{ display: 'flex', gap: '8px', marginTop: '6px' }}>
                <button 
                  onClick={handleSaveProduct}
                  style={{ flex: 2, padding: '12px', borderRadius: '14px', backgroundColor: '#b8894a', color: '#2a1a17', border: 'none', fontWeight: 'bold', fontSize: '12.5px', cursor: 'pointer' }}
                >
                  Save changes
                </button>
                {catalogItems.find(i => i.id === editingItem.id) && (
                  <button 
                    onClick={() => handleDeleteProduct(editingItem.id)}
                    style={{ flex: 1, padding: '12px', borderRadius: '14px', backgroundColor: '#fdecea', color: '#c0392b', border: 'none', fontWeight: 'bold', fontSize: '12px', cursor: 'pointer' }}
                  >
                    🗑 Delete
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  // Tablet reuses the full desktop layout (it's built responsively) instead of the
  // separate bare-bones renderTablet() stub, which was missing whole sections (inventory,
  // boost, support) and looked unfinished. Only genuine phone widths get the mobile layout.
  return (
    <>
      {(isDesktop || isTablet) ? renderDesktop() : renderMobile()}

      {/* Notifications Modal */}
      {notificationsModalOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }} onClick={() => setNotificationsModalOpen(false)}>
          <div className="animate-slide-up" onClick={e => e.stopPropagation()} style={{ backgroundColor: 'white', borderRadius: '20px', width: '100%', maxWidth: '400px', maxHeight: '70vh', border: '1px solid #ebdcd0', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 20px', borderBottom: '1px solid #ebdcd0' }}>
              <strong style={{ fontSize: '14px' }}>Notifications</strong>
              <button type="button" onClick={() => setNotificationsModalOpen(false)} style={{ border: 'none', background: 'none', fontSize: '20px', fontWeight: 'bold', cursor: 'pointer', color: '#70665c' }}>×</button>
            </div>
            <div style={{ overflowY: 'auto', padding: '10px' }}>
              {notifications.filter(n => n.targetRole === 'store').length === 0 ? (
                <div style={{ textAlign: 'center', color: '#9a8a7a', fontSize: '12px', padding: '30px 16px' }}>No notifications yet.</div>
              ) : (
                notifications.filter(n => n.targetRole === 'store').map(n => (
                  <div
                    key={n.id}
                    onClick={() => setNotifications(prev => prev.map(x => x.id === n.id ? { ...x, read: true } : x))}
                    style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', padding: '12px 10px', borderRadius: '10px', backgroundColor: n.read ? 'transparent' : '#fff8f0', cursor: 'pointer' }}
                  >
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: n.read ? '#ebdcd0' : '#ff6f00', marginTop: '5px', flexShrink: 0 }} />
                    <span style={{ fontSize: '12.5px', color: '#2b1c12', lineHeight: 1.5 }}>{n.message}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Profile Modal */}
      {profileModalOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '16px' }} onClick={() => setProfileModalOpen(false)}>
          <div className="animate-slide-up" onClick={e => e.stopPropagation()} style={{ backgroundColor: 'white', borderRadius: '20px', width: '100%', maxWidth: '380px', border: '1px solid #ebdcd0', overflow: 'hidden' }}>
            <div style={{ background: 'linear-gradient(135deg, #141a29 0%, #1e2740 100%)', padding: '24px 20px', color: 'white', textAlign: 'center', position: 'relative' }}>
              <button type="button" onClick={() => setProfileModalOpen(false)} style={{ position: 'absolute', top: '12px', right: '14px', border: 'none', background: 'none', fontSize: '20px', fontWeight: 'bold', cursor: 'pointer', color: 'white' }}>×</button>
              <div style={{ width: '56px', height: '56px', borderRadius: '50%', backgroundColor: '#ff6f00', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '20px', margin: '0 auto 10px' }}>{(myStore.name || 'S').charAt(0)}</div>
              <strong style={{ fontSize: '15px', display: 'block' }}>{myStore.name}</strong>
              <span style={{ fontSize: '11px', color: '#c9d6e8' }}>Store Partner</span>
            </div>
            <div style={{ padding: '18px 20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { label: 'Rating', value: `★ ${myStore.rating}` },
                { label: 'Categories', value: (myStore.categories || []).join(', ') || 'N/A' },
                { label: 'Boost Status', value: myStore.isBoosted ? 'Active' : 'Inactive' }
              ].map(row => (
                <div key={row.label} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12.5px', padding: '8px 0', borderBottom: '1px solid #f5ede5', gap: '10px' }}>
                  <span style={{ color: '#70665c', flexShrink: 0 }}>{row.label}</span>
                  <strong style={{ color: '#2b1c12', textAlign: 'right' }}>{row.value}</strong>
                </div>
              ))}
              <button
                onClick={() => { setProfileModalOpen(false); setViewState('launcher'); }}
                style={{ marginTop: '6px', padding: '10px', background: '#f5ede5', border: '1px solid #ebdcd0', borderRadius: '10px', color: '#8b4513', fontWeight: 'bold', fontSize: '12px', cursor: 'pointer' }}
              >
                Switch Role / Sign Out
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
