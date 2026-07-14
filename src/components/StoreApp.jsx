import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Store, ShoppingCart, Percent, Heart, Bell, AlertTriangle, 
  ArrowRight, ShieldCheck, DollarSign, CheckCircle2
} from 'lucide-react';

export default function StoreApp() {
  const { stores, bookings, submitQuotation, toggleStoreBoost } = useApp();

  // Shri Krishna Samagri is our logged-in store
  const myStore = stores.find(s => s.id === 'store-1') || stores[0];
  const [activeTab, setActiveTab] = useState('quotations'); // quotations, inventory, subscription

  // Checklist items pricing form
  const [itemPrices, setItemPrices] = useState({
    'Haldi (Turmeric) - 50g': 40,
    'Kumkum - 50g': 40,
    'Coconuts': 120,
    'Mango Leaves': 30,
    'Betel Leaves & Nuts': 50,
    'Rice - 1kg': 80,
    'Ghee - 250g': 240,
    'Panchapatra & Uddharini (Brass)': 490
  });
  const [deliveryFee, setDeliveryFee] = useState(50);
  const [submittingBookingId, setSubmittingBookingId] = useState(null);

  const handlePriceChange = (item, val) => {
    setItemPrices(prev => ({
      ...prev,
      [item]: parseInt(val) || 0
    }));
  };

  const handleSendQuote = (bookingId) => {
    submitQuotation(bookingId, myStore.id, itemPrices, deliveryFee);
    setSubmittingBookingId(null);
    alert('Quotation submitted successfully to the devotee!');
  };

  // Find bookings requesting quotations from this store (where status is 'Checklist Generated' and quote for store-1 is not yet marked submitted)
  const pendingQuotations = bookings.filter(b => b.status === 'Checklist Generated' && (!b.quotations[myStore.id] || !b.quotations[myStore.id].submitted));
  const activeOrders = bookings.filter(b => b.selectedStoreId === myStore.id && b.status === 'Advance Paid');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Profile Header */}
      <div style={{ backgroundColor: 'white', padding: '16px', borderBottom: '1px solid #ebdcd0', display: 'flex', gap: '12px', alignItems: 'center' }}>
        <img src={myStore.image} alt={myStore.name} style={{ width: '48px', height: '48px', borderRadius: '12px', objectFit: 'cover' }} />
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <h2 style={{ fontSize: '15px', margin: 0 }}>{myStore.name}</h2>
            <span style={{ fontSize: '9px', backgroundColor: '#fff8e1', color: '#b78103', padding: '2px 6px', borderRadius: '4px', fontWeight: 'bold' }}>STORE PARTNER</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', marginTop: '2px' }}>
            <span style={{ padding: '2px 6px', backgroundColor: '#fff8e1', color: '#b78103', borderRadius: '4px', fontWeight: 'bold' }}>
              {myStore.isBoosted ? 'Premium Vendor' : 'Standard Vendor'}
            </span>
            <span>•</span>
            <span style={{ color: '#70665c' }}>{myStore.distance}</span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.9fr 0.9fr', gap: '6px', padding: '16px 16px 8px 16px' }}>
        <button 
          onClick={() => setActiveTab('quotations')} 
          style={{ padding: '8px 4px', borderRadius: '8px', border: activeTab === 'quotations' ? '2px solid #d4af37' : '1px solid #ebdcd0', backgroundColor: activeTab === 'quotations' ? '#fffdf4' : 'white', color: activeTab === 'quotations' ? '#b78103' : '#70665c', fontWeight: 'bold', fontSize: '11px', cursor: 'pointer', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}
        >
          Quotes ({pendingQuotations.length + activeOrders.length})
        </button>
        <button 
          onClick={() => setActiveTab('inventory')} 
          style={{ padding: '8px 4px', borderRadius: '8px', border: activeTab === 'inventory' ? '2px solid #d4af37' : '1px solid #ebdcd0', backgroundColor: activeTab === 'inventory' ? '#fffdf4' : 'white', color: activeTab === 'inventory' ? '#b78103' : '#70665c', fontWeight: 'bold', fontSize: '11px', cursor: 'pointer', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}
        >
          Inventory
        </button>
        <button 
          onClick={() => setActiveTab('subscription')} 
          style={{ padding: '8px 4px', borderRadius: '8px', border: activeTab === 'subscription' ? '2px solid #d4af37' : '1px solid #ebdcd0', backgroundColor: activeTab === 'subscription' ? '#fffdf4' : 'white', color: activeTab === 'subscription' ? '#b78103' : '#70665c', fontWeight: 'bold', fontSize: '11px', cursor: 'pointer', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}
        >
          Promotion
        </button>
      </div>

      {/* Main Content Area */}
      <div style={{ flex: 1, overflowY: 'auto', padding: '16px', paddingBottom: '76px' }} className="animate-slide-up">
        
        {/* QUOTATIONS & ORDERS TAB */}
        {activeTab === 'quotations' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            
            {/* Quotations Request Queue */}
            <div>
              <h3 style={{ fontSize: '13px', color: '#b78103', textTransform: 'uppercase', marginBottom: '8px' }}>Quotation Requests</h3>
              {pendingQuotations.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '20px', backgroundColor: 'white', borderRadius: '16px', border: '1px solid #ebdcd0', color: '#70665c', fontSize: '11px' }}>
                  No pending quotation requests. Check back once a devotee generates a checklist.
                </div>
              ) : (
                pendingQuotations.map(b => (
                  <div key={b.id} style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '14px', borderRadius: '16px', marginBottom: '10px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                      <div>
                        <strong style={{ fontSize: '13px' }}>{b.devoteeName}</strong>
                        <div style={{ fontSize: '10px', color: '#70665c' }}>Booking: {b.id}</div>
                      </div>
                      <span className="pill pill-warning">PENDING QUOTE</span>
                    </div>

                    <div style={{ fontSize: '12px', marginBottom: '8px' }}>
                      Ritual: <strong>{b.ritualCategory}</strong>
                    </div>

                    {submittingBookingId === b.id ? (
                      <div style={{ borderTop: '1px solid #ebdcd0', paddingTop: '12px', marginTop: '8px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <span style={{ fontSize: '11px', fontWeight: 'bold', color: '#70665c' }}>Set Pricing for Checklist:</span>
                        
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', maxHeight: '180px', overflowY: 'auto', border: '1px solid #ebdcd0', borderRadius: '8px', padding: '8px' }}>
                          {b.checklist.map((item, idx) => (
                            <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '11px' }}>
                              <span style={{ flex: 1, marginRight: '8px' }}>{item.item}</span>
                              <input 
                                type="number" 
                                className="search-input"
                                style={{ width: '60px', border: '1px solid #ebdcd0', padding: '4px', borderRadius: '4px', textAlign: 'right' }} 
                                value={itemPrices[item.item] || 0}
                                onChange={e => handlePriceChange(item.item, e.target.value)}
                              />
                            </div>
                          ))}
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '11px', borderTop: '1px solid #ebdcd0', paddingTop: '8px' }}>
                          <span>Delivery Charge (₹):</span>
                          <input 
                            type="number" 
                            className="search-input"
                            style={{ width: '60px', border: '1px solid #ebdcd0', padding: '4px', borderRadius: '4px', textAlign: 'right' }} 
                            value={deliveryFee}
                            onChange={e => setDeliveryFee(parseInt(e.target.value) || 0)}
                          />
                        </div>

                        <button 
                          onClick={() => handleSendQuote(b.id)}
                          className="btn-primary" 
                          style={{ width: '100%', padding: '10px', fontSize: '12px', backgroundColor: '#b78103' }}
                        >
                          Submit Quotation
                        </button>
                      </div>
                    ) : (
                      <button 
                        onClick={() => {
                          setSubmittingBookingId(b.id);
                          // Prep checklist item prices from our standard rates
                          const initialRates = {};
                          b.checklist.forEach(c => {
                            initialRates[c.item] = itemPrices[c.item] || 50; // fallback default
                          });
                          setItemPrices(initialRates);
                        }}
                        className="btn-primary" 
                        style={{ width: '100%', padding: '8px', fontSize: '12px', backgroundColor: '#b78103', border: 'none' }}
                      >
                        Prepare Quotation
                      </button>
                    )}
                  </div>
                ))
              )}
            </div>

            {/* Active Paid Orders */}
            <div>
              <h3 style={{ fontSize: '13px', color: '#2e7d32', textTransform: 'uppercase', marginBottom: '8px' }}>Active Samagri Orders</h3>
              {activeOrders.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '20px', backgroundColor: 'white', borderRadius: '16px', border: '1px solid #ebdcd0', color: '#70665c', fontSize: '11px' }}>
                  No active material orders. Awaiting devotee checkout.
                </div>
              ) : (
                activeOrders.map(b => (
                  <div key={b.id} style={{ backgroundColor: '#e8f5e9', border: '1px solid #c8e6c9', padding: '14px', borderRadius: '16px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                      <div>
                        <strong style={{ fontSize: '13px', color: '#1b5e20' }}>Order for {b.devoteeName}</strong>
                        <div style={{ fontSize: '10px', color: '#558b2f' }}>Booking ID: {b.id}</div>
                      </div>
                      <span className="pill pill-success" style={{ backgroundColor: '#a5d6a7', color: '#1b5e20' }}>PAID ESCROW</span>
                    </div>

                    <div style={{ fontSize: '12px', marginBottom: '8px', color: '#2b2620' }}>
                      Deliver to: <strong>{b.devoteeAddress}</strong>
                    </div>

                    <div style={{ fontSize: '11px', color: '#2b2620', borderTop: '1px dashed #c8e6c9', paddingTop: '8px', marginTop: '8px' }}>
                      <span style={{ fontWeight: 'bold' }}>Items ordered:</span>
                      <ul style={{ margin: '4px 0 0 0', paddingLeft: '16px' }}>
                        {b.checklist.map((item, idx) => (
                          <li key={idx}>{item.item} ({item.quantity})</li>
                        ))}
                      </ul>
                    </div>

                    <div style={{ borderTop: '1px solid #c8e6c9', paddingTop: '8px', marginTop: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '12px', fontWeight: 'bold', color: '#1b5e20' }}>Payment: ₹{b.quotations[myStore.id]?.price + b.quotations[myStore.id]?.deliveryFee}</span>
                      <button 
                        onClick={() => {
                          alert('Order dispatched with delivery partner Ravi. Devotee will see Out for Delivery status!');
                        }}
                        style={{ padding: '6px 12px', backgroundColor: '#2e7d32', color: 'white', border: 'none', borderRadius: '6px', fontSize: '11px', fontWeight: 'bold', cursor: 'pointer' }}
                      >
                        Dispatch Order
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* INVENTORY TAB */}
        {activeTab === 'inventory' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '16px', borderRadius: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                <h3 style={{ fontSize: '14px' }}>Standard Price Catalog</h3>
                <span style={{ fontSize: '10px', color: '#d4af37', fontWeight: 'bold', border: '1px solid #d4af37', padding: '2px 6px', borderRadius: '4px' }}>FESTIVAL PRICING ACTIVE</span>
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {Object.entries(itemPrices).map(([item, price]) => (
                  <div key={item} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '12px', borderBottom: '1px solid #f5f5f5', paddingBottom: '6px' }}>
                    <span>{item}</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ color: '#70665c' }}>Rate:</span>
                      <strong style={{ color: '#ff6f00' }}>₹{price}</strong>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* SUBSCRIPTION PROMOTION TAB */}
        {activeTab === 'subscription' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ backgroundColor: 'white', border: '1px solid #ebdcd0', padding: '16px', borderRadius: '16px', textAlign: 'center' }}>
              <Store size={36} color="#d4af37" style={{ margin: '0 auto 10px auto' }} />
              <h3 style={{ fontSize: '16px', marginBottom: '6px' }}>Boost Your Store Listing</h3>
              <p style={{ fontSize: '11px', color: '#70665c', marginBottom: '16px' }}>
                Subscribe to GuruPadukam marketplace promotion. Boosted stores receive 4x more samagri quotation requests and feature on the devotee's homepage.
              </p>

              <div style={{ border: '2px solid #d4af37', borderRadius: '12px', padding: '16px', backgroundColor: '#fffdf4', marginBottom: '16px' }}>
                <span style={{ fontSize: '10px', backgroundColor: '#ffd54f', color: '#2b2620', padding: '2px 8px', borderRadius: '4px', fontWeight: 'bold' }}>POPULAR PLAN</span>
                <div style={{ fontSize: '20px', fontWeight: '800', margin: '8px 0', color: '#b78103' }}>₹1,499 / Month</div>
                <ul style={{ textAlign: 'left', fontSize: '11px', color: '#70665c', margin: '0 0 16px 0', paddingLeft: '16px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <li>★ Featured "Sponsored Boost" badge on listings</li>
                  <li>★ Promoted on Devotee Home Screen Campaigns</li>
                  <li>★ Priority bidding in material checklist engine</li>
                </ul>

                <button 
                  onClick={() => {
                    toggleStoreBoost(myStore.id);
                    alert(myStore.isBoosted ? 'Boost deactivated.' : 'Boost activated! Check the Devotee homepage to see your Sponsored Boost banner.');
                  }}
                  className="btn-primary" 
                  style={{ width: '100%', padding: '12px', backgroundColor: '#b78103', border: 'none' }}
                >
                  {myStore.isBoosted ? 'Deactivate Boost Plan' : 'Subscribe & Boost Now'}
                </button>
              </div>

              {myStore.isBoosted && (
                <div style={{ backgroundColor: '#e8f5e9', border: '1px solid #c8e6c9', padding: '10px', borderRadius: '8px', fontSize: '11px', color: '#2e7d32', display: 'flex', alignItems: 'center', justifyModel: 'center', justifyContent: 'center', gap: '6px' }}>
                  <CheckCircle2 size={16} /> Active subscription expires on 14 August 2026.
                </div>
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
