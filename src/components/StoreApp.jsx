import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Store, ShoppingBag, ListChecks, CheckCircle, ArrowRight,
  TrendingUp, Award, Clock, MapPin, Tag, Plus, Camera, Send, X,
  FileText, MessageSquare, Laptop, Smartphone, Settings, Trash, Check
} from 'lucide-react';

export default function StoreApp() {
  const {
    activeRole, setActiveRole, bookings, setBookings, stores, isDesktop, isTablet, isMobile, deviceType,
    notifications, setNotifications, updateStoreOrderStatus,
    tickets, createSupportTicket, submitTicketMessage, toggleStoreBoost
  } = useApp();

  const [activeTab, setActiveTab] = useState('home'); // home, orders, inventory, billing, support
  const [storeSubScreen, setStoreSubScreen] = useState('main'); // main, catalog, billing
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  
  // Inventory state
  const [catalogItems, setCatalogItems] = useState([
    { id: 1, name: 'Panchapatra & Uddharini (Brass)', category: 'Brass Items', price: 490, stock: true },
    { id: 2, name: 'Premium Ghee (Gau Ghee) 250g', category: 'Pooja Samagri', price: 240, stock: true },
    { id: 3, name: 'Standard Rice (Akshata) 500g', category: 'Pooja Samagri', price: 80, stock: true },
    { id: 4, name: 'Fresh Mango Leaves (Bunch)', category: 'Flowers', price: 30, stock: true },
    { id: 5, name: 'Offering Coconuts (Pack of 3)', category: 'Coconut & Fruits', price: 120, stock: false }
  ]);
  const [newItem, setNewItem] = useState({ name: '', category: 'Pooja Samagri', price: 100, stock: true });
  
  // Billing state
  const [invoices] = useState([
    { id: 'INV-2026-0041', date: '2026-07-01', amount: 1500, status: 'Paid' },
    { id: 'INV-2026-0082', date: '2026-07-15', amount: 1500, status: 'Paid' }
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
    setCatalogItems([...catalogItems, { ...newItem, id: Date.now() }]);
    setNewItem({ name: '', category: 'Pooja Samagri', price: 100, stock: true });
    alert('Item added to catalogue!');
  };

  const handleToggleStock = (itemId) => {
    setCatalogItems(prev => prev.map(item => item.id === itemId ? { ...item, stock: !item.stock } : item));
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
  const renderDesktop = () => {
    return (
      <div style={{ display: 'flex', minHeight: '85vh', backgroundColor: '#faf6f0', color: '#2b2620', fontFamily: 'var(--font-body)' }}>
        
        {/* Left Sidebar */}
        <div style={{ width: '260px', backgroundColor: '#141a29', color: 'white', padding: '24px 16px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '28px' }}>🔱</span>
            <div>
              <h2 style={{ fontSize: '15px', color: '#ffd54f' }}>Partner Portal</h2>
              <span style={{ fontSize: '10px', color: '#90caf9' }}>{myStore.name}</span>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', flex: 1 }}>
            {[
              { id: 'home', label: '🏠 Store Dashboard' },
              { id: 'orders', label: '📦 Orders Queue' },
              { id: 'inventory', label: '📋 Inventory & Catalog' },
              { id: 'billing', label: '💳 Ads & Billing' },
              { id: 'support', label: '❓ HelpDesk Support' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: '12px 16px',
                  borderRadius: '10px',
                  border: 'none',
                  backgroundColor: activeTab === tab.id ? 'var(--primary)' : 'transparent',
                  color: 'white',
                  fontWeight: 'bold',
                  fontSize: '13px',
                  cursor: 'pointer',
                  textAlign: 'left',
                  transition: 'background 0.2s'
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Main Panel */}
        <div style={{ flex: 1, padding: '24px', overflowY: 'auto' }}>
          
          {activeTab === 'home' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {/* Stat Cards */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
                <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '16px', padding: '16px' }}>
                  <span style={{ fontSize: '11px', color: '#70665c', fontWeight: 'bold' }}>TODAY'S ORDERS</span>
                  <div style={{ fontSize: '24px', fontWeight: '800', color: '#ff6f00', marginTop: '4px' }}>{storeOrders.length}</div>
                </div>
                <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '16px', padding: '16px' }}>
                  <span style={{ fontSize: '11px', color: '#70665c', fontWeight: 'bold' }}>REVENUE</span>
                  <div style={{ fontSize: '24px', fontWeight: '800', color: '#ff6f00', marginTop: '4px' }}>₹5,082</div>
                </div>
                <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '16px', padding: '16px' }}>
                  <span style={{ fontSize: '11px', color: '#70665c', fontWeight: 'bold' }}>STORE RATING</span>
                  <div style={{ fontSize: '24px', fontWeight: '800', color: '#ffb300', marginTop: '4px' }}>★ {myStore.rating}</div>
                </div>
                <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '16px', padding: '16px' }}>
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
              <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', borderRadius: '16px', padding: '20px' }}>
                <h3 style={{ fontSize: '15px', fontWeight: 'bold', marginBottom: '12px' }}>Order Processing Queue</h3>
                {pendingOrders.length === 0 ? (
                  <p style={{ color: '#70665c', fontSize: '12px' }}>No active orders needing preparation.</p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    {pendingOrders.map(order => (
                      <div key={order.id} style={{ border: '1px solid #ebdcd0', padding: '12px', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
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
            <div style={{ display: 'grid', gridTemplateColumns: '400px 1fr', gap: '24px' }}>
              {/* Orders List */}
              <div style={{ backgroundColor: 'white', borderRadius: '16px', border: '1px solid #ebdcd0', padding: '16px' }}>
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
                      <div style={{ display: 'flex', justify: 'space-between', fontSize: '11px' }}>
                        <strong>{o.id}</strong>
                        <span className="pill pill-success">{o.status}</span>
                      </div>
                      <span style={{ display: 'block', fontSize: '12px', marginTop: '4px', fontWeight: '600' }}>{o.ritualCategory}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Order Detail Workspace */}
              <div style={{ backgroundColor: 'white', borderRadius: '16px', border: '1px solid #ebdcd0', padding: '20px' }}>
                {activeOrder ? (
                  <div>
                    <div style={{ borderBottom: '1px solid #ebdcd0', paddingBottom: '12px', marginBottom: '16px' }}>
                      <span style={{ fontSize: '10px', color: '#70665c' }}>ORDER FULFILLMENT WORKSPACE</span>
                      <h2 style={{ fontSize: '16px', fontWeight: 'bold' }}>{activeOrder.id}</h2>
                      <p style={{ fontSize: '12px', color: '#70665c' }}>Devotee: <strong>{activeOrder.devoteeName}</strong> • Address: {activeOrder.devoteeAddress}</p>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                      <div style={{ display: 'flex', justify: 'space-between', fontSize: '13px' }}>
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
            <div style={{ backgroundColor: 'white', borderRadius: '16px', border: '1px solid #ebdcd0', padding: '20px' }}>
              <div style={{ display: 'flex', justify: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <h2 style={{ fontSize: '16px', fontWeight: 'bold' }}>Inventory Catalog</h2>
                <form onSubmit={handleAddInventoryItem} style={{ display: 'flex', gap: '8px' }}>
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

              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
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
          )}

          {activeTab === 'billing' && (
            <div style={{ backgroundColor: 'white', borderRadius: '16px', border: '1px solid #ebdcd0', padding: '20px' }}>
              <h2 style={{ fontSize: '16px', fontWeight: 'bold', marginBottom: '16px' }}>Sponsored Campaigns</h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
                <div style={{ border: '1px solid #ebdcd0', borderRadius: '12px', padding: '16px', backgroundColor: '#fcfcfc' }}>
                  <h3 style={{ fontSize: '14px', fontWeight: 'bold' }}>Current Campaign Plan</h3>
                  <div style={{ display: 'flex', justify: 'space-between', fontSize: '13px', marginTop: '8px' }}>
                    <span>Plan: <strong>Gold Visibility Boost</strong></span>
                    <span>Cost: <strong>₹1,500 / month</strong></span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'support' && (
            <div style={{ backgroundColor: 'white', borderRadius: '16px', border: '1px solid #ebdcd0', padding: '20px' }}>
              <h3 style={{ fontSize: '14px', fontWeight: 'bold', marginBottom: '12px' }}>GuruAI Support Helpdesk</h3>
              <form onSubmit={handleSupportSubmit} style={{ display: 'flex', gap: '8px' }}>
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
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%', position: 'relative' }}>
        {/* Header */}
        <div style={{ backgroundColor: 'white', padding: '12px 16px 8px 16px', borderBottom: '1px solid #ebdcd0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ fontSize: '20px' }}>🔱</span>
            <span style={{ fontSize: '12px', fontWeight: 'bold' }}>Partner App</span>
          </div>
        </div>

        {/* Content with Horizontal Slide Transition */}
        <div style={{ flex: 1, overflow: 'hidden', position: 'relative', display: 'flex', flexDirection: 'column' }}>
          <div style={{
            display: 'flex',
            width: '200%',
            transform: `translateX(-${activeTab === 'home' ? 0 : 50}%)`,
            transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
            height: 'calc(100% - 10px)'
          }}>
            {/* Slide 0: Home */}
            <div style={{ width: '50%', height: '100%', overflowY: 'auto', padding: '12px', boxSizing: 'border-box' }}>
              {storeSubScreen === 'main' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '12px', borderRadius: '12px' }}>
                    <h3 style={{ fontSize: '13px', margin: 0 }}>{myStore.name}</h3>
                    <span style={{ fontSize: '10px', color: '#70665c' }}>GPS Partner · Bangalore South</span>
                  </div>

                  {/* Quick Action Panels */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                    <div 
                      onClick={() => setStoreSubScreen('catalog')}
                      style={{ background: 'white', border: '1px solid #ebdcd0', padding: '12px', borderRadius: '12px', textAlign: 'center', cursor: 'pointer' }}
                    >
                      <span style={{ fontSize: '20px', display: 'block' }}>📋</span>
                      <strong style={{ fontSize: '11px', display: 'block', marginTop: '4px' }}>Edit Catalog</strong>
                      <span style={{ fontSize: '9px', color: '#70665c' }}>{catalogItems.length} items listed</span>
                    </div>
                    <div 
                      onClick={() => setStoreSubScreen('billing')}
                      style={{ background: 'white', border: '1px solid #ebdcd0', padding: '12px', borderRadius: '12px', textAlign: 'center', cursor: 'pointer' }}
                    >
                      <span style={{ fontSize: '20px', display: 'block' }}>📈</span>
                      <strong style={{ fontSize: '11px', display: 'block', marginTop: '4px' }}>Ads & Billing</strong>
                      <span style={{ fontSize: '9px', color: '#70665c' }}>2 invoices paid</span>
                    </div>
                  </div>
                  
                  <div>
                    <h4 style={{ fontSize: '11px', fontWeight: 'bold', color: '#ff6f00', textTransform: 'uppercase', marginBottom: '6px' }}>Orders Queue</h4>
                    {pendingOrders.length === 0 ? (
                      <div style={{ color: '#70665c', fontSize: '11px', padding: '10px', textAlign: 'center' }}>No active orders.</div>
                    ) : (
                      pendingOrders.map(order => (
                        <div key={order.id} style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '10px', borderRadius: '10px', marginBottom: '6px' }}>
                          <div style={{ display: 'flex', justify: 'space-between', fontSize: '11px' }}>
                            <strong>{order.id}</strong>
                            <span style={{ color: '#ff6f00', fontWeight: 'bold' }}>{order.status}</span>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}

              {/* Sub Screen 1: Catalog */}
              {storeSubScreen === 'catalog' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <button onClick={() => setStoreSubScreen('main')} style={{ border: 'none', background: 'none', fontSize: '16px', cursor: 'pointer' }}>←</button>
                    <h3 style={{ fontSize: '13px', fontWeight: 'bold', margin: 0 }}>Pooja Samagri Catalogue</h3>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    {catalogItems.map(item => (
                      <div key={item.id} style={{ background: 'white', border: '1px solid #ebdcd0', padding: '10px', borderRadius: '12px', display: 'flex', justify: 'space-between', alignItems: 'center' }}>
                        <div>
                          <strong style={{ fontSize: '11.5px', display: 'block' }}>{item.name}</strong>
                          <span style={{ fontSize: '10px', color: '#70665c' }}>₹{item.price} · {item.category}</span>
                        </div>
                        <button 
                          onClick={() => handleToggleStock(item.id)}
                          style={{
                            padding: '4px 8px',
                            borderRadius: '6px',
                            border: 'none',
                            fontSize: '9px',
                            fontWeight: 'bold',
                            backgroundColor: item.stock ? '#e8f5e9' : '#ffebee',
                            color: item.stock ? '#2e7d32' : '#c62828',
                            cursor: 'pointer'
                          }}
                        >
                          {item.stock ? 'In Stock' : 'Out of Stock'}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Sub Screen 2: Ads & Billing */}
              {storeSubScreen === 'billing' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <button onClick={() => setStoreSubScreen('main')} style={{ border: 'none', background: 'none', fontSize: '16px', cursor: 'pointer' }}>←</button>
                    <h3 style={{ fontSize: '13px', fontWeight: 'bold', margin: 0 }}>Ads & Campaigns</h3>
                  </div>

                  {/* Ad Boost Toggle */}
                  <div style={{ background: 'white', border: '1px solid #ebdcd0', borderRadius: '12px', padding: '12px', display: 'flex', justify: 'space-between', alignItems: 'center' }}>
                    <div>
                      <strong style={{ fontSize: '12px', display: 'block' }}>Platform Ad Boost</strong>
                      <span style={{ fontSize: '9px', color: '#70665c' }}>Boost visibility (+20% devotee impressions)</span>
                    </div>
                    <button 
                      onClick={() => { toggleStoreBoost(); alert('Campaign settings saved!'); }}
                      style={{
                        padding: '6px 12px',
                        background: myStore.boostEnabled ? '#ff6f00' : '#ebdcd0',
                        color: 'white',
                        border: 'none',
                        borderRadius: '8px',
                        fontSize: '10px',
                        fontWeight: 'bold',
                        cursor: 'pointer'
                      }}
                    >
                      {myStore.boostEnabled ? 'Boost On' : 'Boost Off'}
                    </button>
                  </div>

                  {/* Invoices List */}
                  <div>
                    <h4 style={{ fontSize: '11px', fontWeight: 'bold', color: '#ff6f00', textTransform: 'uppercase', marginBottom: '6px' }}>Billing Invoices</h4>
                    {invoices.map(inv => (
                      <div key={inv.id} style={{ background: 'white', border: '1px solid #ebdcd0', padding: '10px', borderRadius: '10px', display: 'flex', justify: 'space-between', fontSize: '11px', marginBottom: '6px' }}>
                        <div>
                          <strong>{inv.id}</strong>
                          <span style={{ display: 'block', fontSize: '9px', color: '#70665c' }}>Date: {inv.date}</span>
                        </div>
                        <span style={{ color: '#2e7d32', fontWeight: 'bold', alignSelf: 'center' }}>₹{inv.amount} ({inv.status})</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Slide 1: Orders Fulfillment */}
            <div style={{ width: '50%', height: '100%', overflowY: 'auto', padding: '12px', boxSizing: 'border-box' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <h4 style={{ fontSize: '11px', fontWeight: 'bold', color: '#ff6f00', textTransform: 'uppercase', marginBottom: '6px' }}> Fulfill Orders</h4>
                {storeOrders.length === 0 ? (
                  <div style={{ color: '#70665c', fontSize: '11px', textAlign: 'center', padding: '20px' }}>No active orders.</div>
                ) : (
                  storeOrders.map(order => (
                    <div key={order.id} style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '12px', borderRadius: '12px', marginBottom: '8px' }}>
                      <div style={{ display: 'flex', justify: 'space-between', alignItems: 'center' }}>
                        <strong style={{ fontSize: '12px' }}>{order.id}</strong>
                        <span style={{ fontSize: '9px', background: '#ffe0b2', color: '#e65100', padding: '2px 6px', borderRadius: '8px' }}>{order.status}</span>
                      </div>
                      <span style={{ display: 'block', fontSize: '11px', color: '#70665c', marginTop: '2px' }}>{order.ritualCategory}</span>
                      
                      <div style={{ display: 'flex', gap: '4px', marginTop: '8px', borderTop: '1px solid #eee', paddingTop: '8px' }}>
                        {order.status === 'Confirmed' && (
                          <button 
                            onClick={() => { updateStoreOrderStatus(order.id, 'Preparing'); alert('Order status: Preparing'); }}
                            className="btn-primary" 
                            style={{ padding: '6px', fontSize: '9px', flex: 1 }}
                          >
                            Mark Preparing
                          </button>
                        )}
                        {order.status === 'Preparing' && (
                          <button 
                            onClick={() => { updateStoreOrderStatus(order.id, 'Packed'); alert('Order status: Packed'); }}
                            className="btn-primary" 
                            style={{ padding: '6px', fontSize: '9px', flex: 1 }}
                          >
                            Mark Packed
                          </button>
                        )}
                        {order.status === 'Packed' && (
                          <button 
                            onClick={() => { updateStoreOrderStatus(order.id, 'Dispatched'); alert('Order status: Dispatched'); }}
                            className="btn-primary" 
                            style={{ padding: '6px', fontSize: '9px', flex: 1 }}
                          >
                            Mark Dispatched
                          </button>
                        )}
                        {order.status === 'Dispatched' && (
                          <button 
                            onClick={() => { updateStoreOrderStatus(order.id, 'Delivered'); alert('Order status: Delivered'); }}
                            className="btn-primary" 
                            style={{ padding: '6px', fontSize: '9px', flex: 1 }}
                          >
                            Mark Delivered
                          </button>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom tab menu */}
        <div className="bottom-nav">
          {[
            { id: 'home', label: 'Home', icon: '🏡' },
            { id: 'orders', label: 'Orders', icon: '📦' }
          ].map(tab => (
            <div key={tab.id} className={`bottom-tab ${activeTab === tab.id ? 'active' : ''}`} onClick={() => setActiveTab(tab.id)}>
              <span className="bottom-tab-icon" style={{ fontSize: '18px' }}>{tab.icon}</span>
              <span>{tab.label}</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  if (isDesktop) return renderDesktop();
  if (isTablet) return renderTablet();
  return renderMobile();
}
