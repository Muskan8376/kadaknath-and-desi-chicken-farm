import React, { useState, useEffect } from 'react';
import { 
  fetchOrders, 
  updateOrderStatus, 
  deleteOrder,
  fetchInquiries, 
  deleteInquiry
} from '../services/api';
import { 
  Package, 
  Users, 
  TrendingUp, 
  Clock, 
  RefreshCw, 
  MessageCircle, 
  Phone, 
  MapPin, 
  Calendar, 
  Filter, 
  Search, 
  X, 
  Trash2 
} from 'lucide-react';

export const AdminDashboard = ({ onClose, onLogout }) => {
  const [activeTab, setActiveTab] = useState('orders'); // 'orders' | 'inquiries' | 'stats'
  const [orders, setOrders] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('All');
  
  // Date filter states
  const [datePreset, setDatePreset] = useState('all'); // 'all' | 'today' | 'yesterday' | 'last7' | 'thisMonth' | 'custom'
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const loadAllData = async () => {
    setLoading(true);
    const [fetchedOrders, fetchedInquiries] = await Promise.all([
      fetchOrders(),
      fetchInquiries(),
    ]);
    setOrders(fetchedOrders);
    setInquiries(fetchedInquiries);
    setLoading(false);
  };

  useEffect(() => {
    loadAllData();
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    const res = await updateOrderStatus(orderId, newStatus);
    if (res.success) {
      setOrders(orders.map((o) => (o._id === orderId ? { ...o, status: newStatus } : o)));
    } else {
      alert('Status update failed');
    }
  };

  const handleDeleteOrder = async (orderId, orderDisplayId) => {
    const ok = window.confirm(`Are you sure you want to permanently delete order ${orderDisplayId || ''}? This cannot be undone.`);
    if (!ok) return;

    try {
      const res = await deleteOrder(orderId);
      if (res && res.success !== false) {
        setOrders((prev) => prev.filter((o) => o._id !== orderId));
      } else {
        alert(res?.message || 'Failed to delete order');
      }
    } catch (err) {
      alert('Error deleting order: ' + err.message);
    }
  };

  const handleDeleteInquiry = async (inquiryId, customerName) => {
    const ok = window.confirm(`Are you sure you want to permanently delete the inquiry from ${customerName || 'customer'}?`);
    if (!ok) return;

    try {
      const res = await deleteInquiry(inquiryId);
      if (res && res.success !== false) {
        setInquiries((prev) => prev.filter((i) => i._id !== inquiryId));
      } else {
        alert(res?.message || 'Failed to delete inquiry');
      }
    } catch (err) {
      alert('Error deleting inquiry: ' + err.message);
    }
  };

  // Format Date object to 'YYYY-MM-DD'
  const formatDateForInput = (d) => {
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  // Date Presets Handler
  const handleDatePreset = (preset) => {
    setDatePreset(preset);
    const now = new Date();

    if (preset === 'all') {
      setStartDate('');
      setEndDate('');
    } else if (preset === 'today') {
      const todayStr = formatDateForInput(now);
      setStartDate(todayStr);
      setEndDate(todayStr);
    } else if (preset === 'yesterday') {
      const y = new Date();
      y.setDate(y.getDate() - 1);
      const yStr = formatDateForInput(y);
      setStartDate(yStr);
      setEndDate(yStr);
    } else if (preset === 'last7') {
      const past7 = new Date();
      past7.setDate(now.getDate() - 6);
      setStartDate(formatDateForInput(past7));
      setEndDate(formatDateForInput(now));
    } else if (preset === 'thisMonth') {
      const firstDay = new Date(now.getFullYear(), now.getMonth(), 1);
      setStartDate(formatDateForInput(firstDay));
      setEndDate(formatDateForInput(now));
    } else if (preset === 'custom') {
      // User can pick manually from date inputs
    }
  };

  const handleStartDateChange = (val) => {
    setStartDate(val);
    setDatePreset('custom');
  };

  const handleEndDateChange = (val) => {
    setEndDate(val);
    setDatePreset('custom');
  };

  const clearDateFilter = () => {
    setDatePreset('all');
    setStartDate('');
    setEndDate('');
  };

  const resetAllFilters = () => {
    setStatusFilter('All');
    clearDateFilter();
    setSearchQuery('');
  };

  const isDateFilterActive = Boolean(startDate || endDate || (datePreset !== 'all' && datePreset !== 'custom'));
  const isAnyFilterActive = statusFilter !== 'All' || isDateFilterActive || Boolean(searchQuery.trim());

  // Date matching logic
  const filterByDate = (dateVal) => {
    if (!startDate && !endDate) return true;
    if (!dateVal) return false;

    const itemDate = new Date(dateVal);
    if (isNaN(itemDate.getTime())) return false;

    if (startDate) {
      const start = new Date(startDate + 'T00:00:00');
      if (itemDate < start) return false;
    }
    if (endDate) {
      const end = new Date(endDate + 'T23:59:59.999');
      if (itemDate > end) return false;
    }
    return true;
  };

  // Filtered Orders
  const filteredOrders = orders.filter((order) => {
    if (statusFilter !== 'All' && order.status !== statusFilter) {
      return false;
    }
    if (!filterByDate(order.createdAt)) {
      return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      const idMatch = order.orderId?.toLowerCase().includes(q);
      const nameMatch = order.customerName?.toLowerCase().includes(q);
      const phoneMatch = order.phone?.includes(q);
      const cityMatch = order.city?.toLowerCase().includes(q);
      return idMatch || nameMatch || phoneMatch || cityMatch;
    }
    return true;
  });

  const filteredOrdersRevenue = filteredOrders.reduce((sum, o) => sum + (Number(o.totalAmount) || 0), 0);

  // Filtered Inquiries
  const filteredInquiries = inquiries.filter((inq) => {
    if (!filterByDate(inq.createdAt)) {
      return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      const nameMatch = inq.name?.toLowerCase().includes(q);
      const phoneMatch = inq.phone?.includes(q);
      const typeMatch = inq.inquiryType?.toLowerCase().includes(q);
      const msgMatch = inq.message?.toLowerCase().includes(q);
      return nameMatch || phoneMatch || typeMatch || msgMatch;
    }
    return true;
  });

  // Dynamic stats strictly filtered by the active date range
  const dateFilteredOrders = orders.filter((o) => filterByDate(o.createdAt));
  const dateFilteredInquiries = inquiries.filter((i) => filterByDate(i.createdAt));

  const dynamicRevenue = dateFilteredOrders.reduce((sum, o) => sum + (Number(o.totalAmount) || 0), 0);
  const dynamicOrdersCount = dateFilteredOrders.length;
  const dynamicPendingCount = dateFilteredOrders.filter((o) => o.status === 'Pending').length;
  const dynamicInquiriesCount = dateFilteredInquiries.length;

  const getDateLabel = () => {
    if (datePreset === 'today') return 'Today';
    if (datePreset === 'yesterday') return 'Yesterday';
    if (datePreset === 'last7') return 'Last 7 Days';
    if (datePreset === 'thisMonth') return 'This Month';
    if (datePreset === 'custom' || startDate || endDate) {
      if (startDate && endDate) return `${startDate} to ${endDate}`;
      if (startDate) return `From ${startDate}`;
      if (endDate) return `Until ${endDate}`;
    }
    return 'All Dates';
  };

  return (
    <div style={{
      padding: '40px 0 80px',
      background: '#f1f5f2',
      minHeight: '85vh',
    }}>
      <div className="container">
        {/* Admin Bar Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px',
          marginBottom: '24px',
        }}>
          <div>
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '4px 12px',
              background: '#064e3b',
              color: '#34d399',
              borderRadius: 'var(--radius-full)',
              fontSize: '0.75rem',
              fontWeight: 800,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              marginBottom: '6px',
            }}>
              <span>ADMIN & DISPATCH PORTAL</span>
            </div>
            <h2 style={{ fontSize: '1.9rem', color: '#064e3b', fontWeight: 800, margin: '2px 0 4px' }}>
              Kadaknath & Desi Farm Dashboard
            </h2>
            <div style={{ fontSize: '0.82rem', color: '#4b5563' }}>
              Logged in as: <strong style={{ color: '#065f46' }}>admin@kadaknathfarm</strong>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button
              onClick={loadAllData}
              className="btn btn-outline btn-sm"
              style={{ background: '#ffffff' }}
            >
              <RefreshCw size={15} />
              <span>Refresh Data</span>
            </button>
            <button
              onClick={onClose}
              className="btn btn-primary btn-sm"
            >
              Back to Storefront
            </button>
            <button
              onClick={onLogout}
              className="btn btn-outline btn-sm"
              style={{ borderColor: '#fca5a5', color: '#dc2626', background: '#fff' }}
              title="Logout from Admin"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Global Date Filter Bar - Dynamically updates stats & all tables */}
        <div style={{
          background: '#ffffff',
          borderRadius: 'var(--radius-lg, 12px)',
          padding: '12px 18px',
          border: '1px solid #e2e8e3',
          boxShadow: '0 2px 6px rgba(0,0,0,0.03)',
          marginBottom: '18px',
          display: 'flex',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '10px',
          justifyContent: 'space-between',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
            <span style={{ fontSize: '0.82rem', fontWeight: 800, color: '#064e3b', display: 'flex', alignItems: 'center', gap: '5px' }}>
              <Calendar size={15} color="#059669" />
              <span>Date Filter:</span>
            </span>

            {[
              { id: 'all', label: 'All Dates' },
              { id: 'today', label: 'Today' },
              { id: 'yesterday', label: 'Yesterday' },
              { id: 'last7', label: 'Last 7 Days' },
              { id: 'thisMonth', label: 'This Month' },
            ].map((p) => {
              const isActive = datePreset === p.id;
              return (
                <button
                  key={p.id}
                  onClick={() => handleDatePreset(p.id)}
                  style={{
                    padding: '5px 12px',
                    borderRadius: '6px',
                    border: isActive ? '1.5px solid #059669' : '1px solid #e2e8f0',
                    background: isActive ? '#ecfdf5' : '#f8fafc',
                    color: isActive ? '#065f46' : '#475569',
                    fontSize: '0.78rem',
                    fontWeight: isActive ? 800 : 500,
                    cursor: 'pointer',
                    transition: 'all 0.15s ease',
                  }}
                >
                  {p.label}
                </button>
              );
            })}

            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: '#f8fafc',
              padding: '2px 8px',
              borderRadius: '6px',
              border: '1px solid #e2e8e3',
            }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#64748b' }}>From:</span>
              <input
                type="date"
                value={startDate}
                onChange={(e) => handleStartDateChange(e.target.value)}
                style={{
                  fontSize: '0.78rem',
                  border: '1px solid #cbd5e1',
                  borderRadius: '4px',
                  padding: '2px 5px',
                  color: '#1e293b',
                  background: '#ffffff',
                  cursor: 'pointer',
                }}
              />
              <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#64748b' }}>To:</span>
              <input
                type="date"
                value={endDate}
                onChange={(e) => handleEndDateChange(e.target.value)}
                style={{
                  fontSize: '0.78rem',
                  border: '1px solid #cbd5e1',
                  borderRadius: '4px',
                  padding: '2px 5px',
                  color: '#1e293b',
                  background: '#ffffff',
                  cursor: 'pointer',
                }}
              />
            </div>

            {isDateFilterActive && (
              <button
                onClick={clearDateFilter}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  padding: '4px 10px',
                  borderRadius: '6px',
                  border: '1px solid #fca5a5',
                  background: '#fef2f2',
                  color: '#dc2626',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                }}
                title="Reset date filter to All Dates"
              >
                <X size={13} />
                <span>Clear Date</span>
              </button>
            )}
          </div>

          <div style={{ fontSize: '0.8rem', color: '#64748b', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span>Stats Range:</span>
            <span style={{
              fontWeight: 800,
              color: isDateFilterActive ? '#065f46' : '#1e293b',
              background: isDateFilterActive ? '#ecfdf5' : '#f1f5f9',
              padding: '2px 8px',
              borderRadius: '4px',
              border: isDateFilterActive ? '1px solid #a7f3d0' : '1px solid #e2e8f0',
            }}>
              {getDateLabel()}
            </span>
          </div>
        </div>

        {/* Dynamic Stats Row - Updates with Date Filter */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '18px',
          marginBottom: '32px',
        }}>
          <div style={statCard}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <div style={{ color: '#059669' }}><TrendingUp size={22} /></div>
              <span style={{
                fontSize: '0.7rem',
                fontWeight: 700,
                color: isDateFilterActive ? '#059669' : '#64748b',
                background: isDateFilterActive ? '#ecfdf5' : '#f1f5f9',
                padding: '2px 6px',
                borderRadius: '4px',
              }}>
                {getDateLabel()}
              </span>
            </div>
            <span style={{ fontSize: '0.8rem', color: '#64748b' }}>Total Revenue</span>
            <strong style={{ fontSize: '1.6rem', color: '#064e3b', fontWeight: 800 }}>₹{dynamicRevenue}</strong>
          </div>

          <div style={statCard}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <div style={{ color: '#0284c7' }}><Package size={22} /></div>
              <span style={{
                fontSize: '0.7rem',
                fontWeight: 700,
                color: isDateFilterActive ? '#0284c7' : '#64748b',
                background: isDateFilterActive ? '#e0f2fe' : '#f1f5f9',
                padding: '2px 6px',
                borderRadius: '4px',
              }}>
                {getDateLabel()}
              </span>
            </div>
            <span style={{ fontSize: '0.8rem', color: '#64748b' }}>Total Orders</span>
            <strong style={{ fontSize: '1.6rem', color: '#111827', fontWeight: 800 }}>{dynamicOrdersCount}</strong>
          </div>

          <div style={statCard}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <div style={{ color: '#d97706' }}><Clock size={22} /></div>
              <span style={{
                fontSize: '0.7rem',
                fontWeight: 700,
                color: isDateFilterActive ? '#d97706' : '#64748b',
                background: isDateFilterActive ? '#fef3c7' : '#f1f5f9',
                padding: '2px 6px',
                borderRadius: '4px',
              }}>
                {getDateLabel()}
              </span>
            </div>
            <span style={{ fontSize: '0.8rem', color: '#64748b' }}>Pending Dispatch</span>
            <strong style={{ fontSize: '1.6rem', color: '#d97706', fontWeight: 800 }}>{dynamicPendingCount}</strong>
          </div>

          <div style={statCard}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <div style={{ color: '#7c3aed' }}><Users size={22} /></div>
              <span style={{
                fontSize: '0.7rem',
                fontWeight: 700,
                color: isDateFilterActive ? '#7c3aed' : '#64748b',
                background: isDateFilterActive ? '#f3e8ff' : '#f1f5f9',
                padding: '2px 6px',
                borderRadius: '4px',
              }}>
                {getDateLabel()}
              </span>
            </div>
            <span style={{ fontSize: '0.8rem', color: '#64748b' }}>Customer Inquiries</span>
            <strong style={{ fontSize: '1.6rem', color: '#111827', fontWeight: 800 }}>{dynamicInquiriesCount}</strong>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div style={{
          display: 'flex',
          gap: '12px',
          borderBottom: '2px solid #e2e8e3',
          paddingBottom: '12px',
          marginBottom: '24px',
        }}>
          <button
            onClick={() => setActiveTab('orders')}
            style={{
              padding: '8px 20px',
              borderRadius: 'var(--radius-full)',
              border: 'none',
              background: activeTab === 'orders' ? '#064e3b' : 'transparent',
              color: activeTab === 'orders' ? '#ffffff' : '#4b5563',
              fontWeight: 700,
              fontSize: '0.92rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <Package size={16} />
            <span>Orders ({orders.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('inquiries')}
            style={{
              padding: '8px 20px',
              borderRadius: 'var(--radius-full)',
              border: 'none',
              background: activeTab === 'inquiries' ? '#064e3b' : 'transparent',
              color: activeTab === 'inquiries' ? '#ffffff' : '#4b5563',
              fontWeight: 700,
              fontSize: '0.92rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
            }}
          >
            <Users size={16} />
            <span>Customer Inquiries ({inquiries.length})</span>
          </button>
        </div>

        {/* Tab 1: Orders */}
        {activeTab === 'orders' && (
          <div>
            {/* Filter & Control Bar */}
            <div style={{
              background: '#ffffff',
              borderRadius: 'var(--radius-lg, 12px)',
              padding: '18px 20px',
              border: '1px solid #e2e8e3',
              boxShadow: '0 2px 6px rgba(0,0,0,0.03)',
              marginBottom: '22px',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
            }}>
              {/* Row 1: Status Filters + Search */}
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '12px',
              }}>
                {/* Status Pills */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#374151', display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <Filter size={14} color="#059669" />
                    Status:
                  </span>
                  {['All', 'Pending', 'Confirmed', 'Dispatched', 'Delivered', 'Cancelled'].map((st) => {
                    const count = st === 'All' ? orders.length : orders.filter(o => o.status === st).length;
                    const isActive = statusFilter === st;
                    return (
                      <button
                        key={st}
                        onClick={() => setStatusFilter(st)}
                        style={{
                          padding: '5px 12px',
                          borderRadius: 'var(--radius-full)',
                          border: isActive ? '1.5px solid #065f46' : '1px solid #d1d5db',
                          background: isActive ? '#ecfdf5' : '#ffffff',
                          color: isActive ? '#065f46' : '#4b5563',
                          fontSize: '0.78rem',
                          fontWeight: isActive ? 700 : 600,
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          transition: 'all 0.15s ease',
                        }}
                      >
                        <span>{st}</span>
                        <span style={{
                          background: isActive ? '#065f46' : '#f3f4f6',
                          color: isActive ? '#ffffff' : '#6b7280',
                          padding: '1px 6px',
                          borderRadius: '10px',
                          fontSize: '0.7rem',
                          fontWeight: 800,
                        }}>
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Quick Search Box */}
                <div style={{
                  position: 'relative',
                  minWidth: '220px',
                  flexGrow: 1,
                  maxWidth: '320px',
                }}>
                  <Search size={14} color="#9ca3af" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }} />
                  <input
                    type="text"
                    placeholder="Search ID, name, phone, city..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '6px 28px 6px 30px',
                      fontSize: '0.8rem',
                      borderRadius: '8px',
                      border: '1px solid #d1d5db',
                      background: '#f9fafb',
                      color: '#111827',
                      outline: 'none',
                    }}
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      style={{
                        position: 'absolute',
                        right: '8px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        color: '#9ca3af',
                        display: 'flex',
                        alignItems: 'center',
                        padding: 0,
                      }}
                      title="Clear search"
                    >
                      <X size={13} />
                    </button>
                  )}
                </div>
              </div>

              {/* Subtle divider */}
              <div style={{ height: '1px', background: '#f1f5f9', width: '100%' }} />

              {/* Row 2: Date Filters & Summary */}
              <div style={{
                display: 'flex',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '12px',
                justifyContent: 'space-between',
              }}>
                {/* Date Presets and Date Pickers */}
                <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                  <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#374151', display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <Calendar size={14} color="#059669" />
                    Date Filter:
                  </span>

                  {[
                    { id: 'all', label: 'All Dates' },
                    { id: 'today', label: 'Today' },
                    { id: 'yesterday', label: 'Yesterday' },
                    { id: 'last7', label: 'Last 7 Days' },
                    { id: 'thisMonth', label: 'This Month' },
                  ].map((p) => {
                    const isActive = datePreset === p.id;
                    return (
                      <button
                        key={p.id}
                        onClick={() => handleDatePreset(p.id)}
                        style={{
                          padding: '5px 11px',
                          borderRadius: '6px',
                          border: isActive ? '1.5px solid #059669' : '1px solid #e2e8f0',
                          background: isActive ? '#ecfdf5' : '#f8fafc',
                          color: isActive ? '#065f46' : '#475569',
                          fontSize: '0.78rem',
                          fontWeight: isActive ? 700 : 500,
                          cursor: 'pointer',
                          transition: 'all 0.15s ease',
                        }}
                      >
                        {p.label}
                      </button>
                    );
                  })}

                  {/* Date Input Pickers */}
                  <div style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    background: '#f8fafc',
                    padding: '3px 8px',
                    borderRadius: '6px',
                    border: '1px solid #e2e8e3',
                  }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#64748b' }}>From:</span>
                    <input
                      type="date"
                      value={startDate}
                      onChange={(e) => handleStartDateChange(e.target.value)}
                      style={{
                        fontSize: '0.78rem',
                        border: '1px solid #cbd5e1',
                        borderRadius: '4px',
                        padding: '2px 5px',
                        color: '#1e293b',
                        background: '#ffffff',
                        cursor: 'pointer',
                      }}
                    />
                    <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#64748b' }}>To:</span>
                    <input
                      type="date"
                      value={endDate}
                      onChange={(e) => handleEndDateChange(e.target.value)}
                      style={{
                        fontSize: '0.78rem',
                        border: '1px solid #cbd5e1',
                        borderRadius: '4px',
                        padding: '2px 5px',
                        color: '#1e293b',
                        background: '#ffffff',
                        cursor: 'pointer',
                      }}
                    />
                  </div>

                  {/* Clear date button if active */}
                  {isDateFilterActive && (
                    <button
                      onClick={clearDateFilter}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        padding: '4px 8px',
                        borderRadius: '6px',
                        border: '1px solid #fca5a5',
                        background: '#fef2f2',
                        color: '#dc2626',
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                      }}
                      title="Clear date filter"
                    >
                      <X size={13} />
                      <span>Clear Date</span>
                    </button>
                  )}
                </div>

                {/* Showing X of Y orders + Reset All */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '0.8rem',
                  color: '#4b5563',
                }}>
                  <span>
                    Showing <strong style={{ color: '#064e3b' }}>{filteredOrders.length}</strong> of {orders.length} orders
                  </span>
                  {filteredOrders.length > 0 && (
                    <span style={{
                      background: '#f0fdf4',
                      color: '#166534',
                      padding: '2px 8px',
                      borderRadius: '4px',
                      fontWeight: 700,
                      border: '1px solid #bbf7d0',
                      fontSize: '0.78rem',
                    }}>
                      ₹{filteredOrdersRevenue}
                    </span>
                  )}
                  {isAnyFilterActive && (
                    <button
                      onClick={resetAllFilters}
                      style={{
                        border: 'none',
                        background: 'transparent',
                        color: '#dc2626',
                        fontSize: '0.76rem',
                        fontWeight: 600,
                        cursor: 'pointer',
                        textDecoration: 'underline',
                        padding: '0 4px',
                      }}
                    >
                      Reset All
                    </button>
                  )}
                </div>
              </div>
            </div>

            {loading ? (
              <div style={{ textAlign: 'center', padding: '40px', color: '#064e3b' }}>
                Fetching database orders...
              </div>
            ) : filteredOrders.length === 0 ? (
              <div style={{
                background: '#ffffff',
                padding: '40px',
                borderRadius: 'var(--radius-lg)',
                textAlign: 'center',
                color: '#6b7280',
                border: '1px solid #e2e8e3',
              }}>
                <Package size={38} color="#9ca3af" style={{ margin: '0 auto 8px' }} />
                <h4 style={{ color: '#374151', margin: '4px 0 6px', fontWeight: 700 }}>
                  No orders found matching the filter criteria
                </h4>
                <p style={{ fontSize: '0.85rem', color: '#6b7280', margin: 0 }}>
                  Status: <strong>{statusFilter}</strong>
                  {startDate && (
                    <span> • From: <strong>{startDate}</strong></span>
                  )}
                  {endDate && (
                    <span> • To: <strong>{endDate}</strong></span>
                  )}
                  {searchQuery && (
                    <span> • Search: "<strong>{searchQuery}</strong>"</span>
                  )}
                </p>
                {isAnyFilterActive && (
                  <button
                    onClick={resetAllFilters}
                    className="btn btn-outline btn-sm"
                    style={{ marginTop: '14px', background: '#fff' }}
                  >
                    Clear All Filters
                  </button>
                )}
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {filteredOrders.map((order) => (
                  <div
                    key={order._id}
                    style={{
                      background: '#ffffff',
                      borderRadius: 'var(--radius-lg)',
                      padding: '24px',
                      border: '1px solid #e2e8e3',
                      boxShadow: 'var(--shadow-sm)',
                    }}
                  >
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      flexWrap: 'wrap',
                      gap: '12px',
                      borderBottom: '1px solid #f1f5f9',
                      paddingBottom: '14px',
                      marginBottom: '14px',
                    }}>
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <span style={{
                            background: '#064e3b',
                            color: '#ffffff',
                            fontWeight: 800,
                            fontSize: '0.82rem',
                            padding: '3px 10px',
                            borderRadius: '6px',
                          }}>
                            {order.orderId}
                          </span>
                          <span style={{ fontSize: '0.8rem', color: '#64748b' }}>
                            {new Date(order.createdAt).toLocaleString()}
                          </span>
                        </div>
                        <h4 style={{ fontSize: '1.2rem', color: '#111827', fontWeight: 800, margin: '6px 0 2px' }}>
                          {order.customerName}
                        </h4>
                        <div style={{ fontSize: '0.85rem', color: '#4b5563' }}>
                          📍 {order.address}, {order.city} {order.pincode ? `(${order.pincode})` : ''}
                        </div>
                      </div>

                      {/* Status controller */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <span style={{ fontSize: '0.8rem', color: '#64748b' }}>Status:</span>
                        <select
                          value={order.status}
                          onChange={(e) => handleStatusChange(order._id, e.target.value)}
                          style={{
                            padding: '6px 12px',
                            borderRadius: '8px',
                            fontWeight: 700,
                            fontSize: '0.82rem',
                            border: '1.5px solid #065f46',
                            background: '#ecfdf5',
                            color: '#064e3b',
                            cursor: 'pointer',
                          }}
                        >
                          <option value="Pending">Pending</option>
                          <option value="Confirmed">Confirmed</option>
                          <option value="Dispatched">Dispatched</option>
                          <option value="Delivered">Delivered</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>

                        <a
                          href={`https://wa.me/91${order.phone}?text=Hello%20${encodeURIComponent(order.customerName)},%20regarding%20your%20order%20${order.orderId}%20from%20Kadaknath%20Farm%20Gurugram.`}
                          target="_blank"
                          rel="noreferrer"
                          className="btn btn-whatsapp btn-sm"
                          title="Contact Customer on WhatsApp"
                        >
                          <MessageCircle size={14} />
                          <span>WhatsApp</span>
                        </a>

                        <a
                          href={`tel:${order.phone}`}
                          className="btn btn-outline btn-sm"
                          title="Call Customer"
                        >
                          <Phone size={14} />
                          <span>{order.phone}</span>
                        </a>

                        <button
                          onClick={() => handleDeleteOrder(order._id, order.orderId)}
                          className="btn btn-outline btn-sm"
                          style={{
                            borderColor: '#fca5a5',
                            color: '#dc2626',
                            background: '#ffffff',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '5px',
                            cursor: 'pointer',
                          }}
                          title="Delete Order Record"
                        >
                          <Trash2 size={13} />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>

                    {/* Order items */}
                    <div style={{ marginBottom: '14px' }}>
                      <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#64748b', marginBottom: '8px' }}>
                        ITEMS ORDERED:
                      </div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                        {order.items && order.items.map((it, idx) => (
                          <div
                            key={idx}
                            style={{
                              background: '#f8faf8',
                              padding: '6px 12px',
                              borderRadius: '8px',
                              border: '1px solid #e2e8e3',
                              fontSize: '0.85rem',
                              color: '#334155',
                            }}
                          >
                            <strong>{it.name}</strong> × {it.quantity} (₹{it.price * it.quantity})
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Order Footer */}
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      background: '#f8faf8',
                      padding: '10px 16px',
                      borderRadius: '8px',
                      fontSize: '0.85rem',
                    }}>
                      <div style={{ color: '#4b5563' }}>
                        Slot: <strong>{order.preferredDeliveryDate}</strong> | Mode: <strong>{order.paymentMethod}</strong>
                        {order.orderNotes && <span> | Notes: <em>{order.orderNotes}</em></span>}
                      </div>
                      <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#064e3b' }}>
                        Total: ₹{order.totalAmount}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Customer Inquiries */}
        {activeTab === 'inquiries' && (
          <div>
            {/* Filter Bar for Inquiries */}
            <div style={{
              background: '#ffffff',
              borderRadius: 'var(--radius-lg, 12px)',
              padding: '16px 20px',
              border: '1px solid #e2e8e3',
              boxShadow: '0 2px 6px rgba(0,0,0,0.03)',
              marginBottom: '20px',
              display: 'flex',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '12px',
              justifyContent: 'space-between',
            }}>
              {/* Date Presets & Pickers */}
              <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                <span style={{ fontSize: '0.82rem', fontWeight: 700, color: '#374151', display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <Calendar size={14} color="#059669" />
                  Date Filter:
                </span>
                {[
                  { id: 'all', label: 'All Dates' },
                  { id: 'today', label: 'Today' },
                  { id: 'yesterday', label: 'Yesterday' },
                  { id: 'last7', label: 'Last 7 Days' },
                  { id: 'thisMonth', label: 'This Month' },
                ].map((p) => {
                  const isActive = datePreset === p.id;
                  return (
                    <button
                      key={p.id}
                      onClick={() => handleDatePreset(p.id)}
                      style={{
                        padding: '4px 10px',
                        borderRadius: '6px',
                        border: isActive ? '1.5px solid #059669' : '1px solid #e2e8f0',
                        background: isActive ? '#ecfdf5' : '#f8fafc',
                        color: isActive ? '#065f46' : '#475569',
                        fontSize: '0.78rem',
                        fontWeight: isActive ? 700 : 500,
                        cursor: 'pointer',
                        transition: 'all 0.15s ease',
                      }}
                    >
                      {p.label}
                    </button>
                  );
                })}

                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  background: '#f8fafc',
                  padding: '2px 8px',
                  borderRadius: '6px',
                  border: '1px solid #e2e8e3',
                }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#64748b' }}>From:</span>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => handleStartDateChange(e.target.value)}
                    style={{
                      fontSize: '0.78rem',
                      border: '1px solid #cbd5e1',
                      borderRadius: '4px',
                      padding: '2px 5px',
                      color: '#1e293b',
                      background: '#ffffff',
                      cursor: 'pointer',
                    }}
                  />
                  <span style={{ fontSize: '0.75rem', fontWeight: 600, color: '#64748b' }}>To:</span>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => handleEndDateChange(e.target.value)}
                    style={{
                      fontSize: '0.78rem',
                      border: '1px solid #cbd5e1',
                      borderRadius: '4px',
                      padding: '2px 5px',
                      color: '#1e293b',
                      background: '#ffffff',
                      cursor: 'pointer',
                    }}
                  />
                </div>

                {isDateFilterActive && (
                  <button
                    onClick={clearDateFilter}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      padding: '4px 8px',
                      borderRadius: '6px',
                      border: '1px solid #fca5a5',
                      background: '#fef2f2',
                      color: '#dc2626',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      cursor: 'pointer',
                    }}
                    title="Clear date filter"
                  >
                    <X size={13} />
                    <span>Clear Date</span>
                  </button>
                )}
              </div>

              {/* Inquiries Search & Counts */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{
                  position: 'relative',
                  minWidth: '200px',
                  flexGrow: 1,
                  maxWidth: '280px',
                }}>
                  <Search size={14} color="#9ca3af" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }} />
                  <input
                    type="text"
                    placeholder="Search inquiries..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    style={{
                      width: '100%',
                      padding: '6px 26px 6px 30px',
                      fontSize: '0.8rem',
                      borderRadius: '8px',
                      border: '1px solid #d1d5db',
                      background: '#f9fafb',
                      color: '#111827',
                      outline: 'none',
                    }}
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      style={{
                        position: 'absolute',
                        right: '8px',
                        top: '50%',
                        transform: 'translateY(-50%)',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        color: '#9ca3af',
                      }}
                    >
                      <X size={13} />
                    </button>
                  )}
                </div>

                <div style={{ fontSize: '0.8rem', color: '#4b5563', whiteSpace: 'nowrap' }}>
                  Showing <strong style={{ color: '#064e3b' }}>{filteredInquiries.length}</strong> of {inquiries.length}
                </div>
              </div>
            </div>

            {filteredInquiries.length === 0 ? (
              <div style={{
                background: '#ffffff',
                padding: '40px',
                borderRadius: 'var(--radius-lg)',
                textAlign: 'center',
                color: '#6b7280',
                border: '1px solid #e2e8e3',
              }}>
                <Users size={36} color="#9ca3af" style={{ margin: '0 auto 8px' }} />
                <h4 style={{ color: '#374151', margin: '4px 0 6px', fontWeight: 700 }}>
                  No customer inquiries matching the selected filters.
                </h4>
                {isAnyFilterActive && (
                  <button
                    onClick={resetAllFilters}
                    className="btn btn-outline btn-sm"
                    style={{ marginTop: '12px', background: '#fff' }}
                  >
                    Clear All Filters
                  </button>
                )}
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                {filteredInquiries.map((inq) => (
                  <div
                    key={inq._id}
                    style={{
                      background: '#ffffff',
                      borderRadius: 'var(--radius-lg)',
                      padding: '20px 24px',
                      border: '1px solid #e2e8e3',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      flexWrap: 'wrap',
                      gap: '16px',
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                        <span style={{
                          background: '#ecfdf5',
                          color: '#059669',
                          fontWeight: 700,
                          fontSize: '0.75rem',
                          padding: '3px 8px',
                          borderRadius: '4px',
                        }}>
                          {inq.inquiryType}
                        </span>
                        <span style={{ fontSize: '0.75rem', color: '#9ca3af' }}>
                          {new Date(inq.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <h4 style={{ fontSize: '1.1rem', color: '#111827', fontWeight: 800, margin: '2px 0 6px' }}>
                        {inq.name}
                      </h4>
                      {inq.address && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.85rem', color: '#4b5563', marginBottom: '8px' }}>
                          <MapPin size={14} color="#059669" />
                          <span><strong>Address:</strong> {inq.address}</span>
                        </div>
                      )}
                      <p style={{ color: '#4b5563', fontSize: '0.9rem', maxWidth: '620px', lineHeight: 1.5 }}>
                        "{inq.message}"
                      </p>
                    </div>

                    <div style={{ display: 'flex', gap: '10px' }}>
                      <a
                        href={`https://wa.me/91${inq.phone}?text=Hello%20${encodeURIComponent(inq.name)},%20regarding%20your%20inquiry%20to%20Kadaknath%20Farm%20Gurugram.`}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-whatsapp btn-sm"
                      >
                        <MessageCircle size={15} />
                        <span>Reply on WhatsApp</span>
                      </a>
                      <a
                        href={`tel:${inq.phone}`}
                        className="btn btn-outline btn-sm"
                      >
                        <Phone size={15} />
                        <span>{inq.phone}</span>
                      </a>

                      <button
                        onClick={() => handleDeleteInquiry(inq._id, inq.name)}
                        className="btn btn-outline btn-sm"
                        style={{
                          borderColor: '#fca5a5',
                          color: '#dc2626',
                          background: '#ffffff',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '5px',
                          cursor: 'pointer',
                        }}
                        title="Delete Inquiry Record"
                      >
                        <Trash2 size={13} />
                        <span>Delete</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const statCard = {
  background: '#ffffff',
  borderRadius: 'var(--radius-lg)',
  padding: '20px',
  border: '1px solid #e2e8e3',
  display: 'flex',
  flexDirection: 'column',
  boxShadow: 'var(--shadow-sm)',
};
