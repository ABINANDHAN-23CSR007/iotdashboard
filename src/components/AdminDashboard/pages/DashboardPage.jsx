import React, { useEffect, useState } from 'react';
import {
  ShoppingCart,
  Users,
  DollarSign,
  AlertTriangle,
  TrendingUp,
  Store,
  Activity,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

const getAuthHeader = () => {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

const AdminDashboard = () => {
  const [overview, setOverview] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchOverview = async () => {
      try {
        const response = await fetch(`${API_BASE}/api/admin/overview`, {
          headers: {
            'Content-Type': 'application/json',
            ...getAuthHeader(),
          },
          credentials: 'include', // safe if cookie auth is used too
        });

        if (response.status === 401) {
          // unauthorized: redirect to login
          localStorage.removeItem('token');
          navigate('/admin/login');
          return;
        }

        const data = await response.json();
        if (response.ok) {
          setOverview(data);
        } else {
          setError(data.message || 'Failed to load overview');
        }
      } catch (err) {
        setError('Server error');
      } finally {
        setLoading(false);
      }
    };

    fetchOverview();
  }, [navigate]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600 text-lg">Loading Dashboard...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="bg-white rounded-lg shadow-md p-8 max-w-md w-full">
          <div className="text-center">
            <div className="mx-auto h-12 w-12 bg-red-100 rounded-full flex items-center justify-center mb-4">
              <AlertTriangle className="h-6 w-6 text-red-600" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">Error Loading Dashboard</h3>
            <p className="text-red-600">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  const stats = [
    {
      title: 'Total Shops',
      value: overview?.totalShops ?? 0,
      icon: <Store className="w-8 h-8" />,
      gradient: 'from-blue-500 to-blue-600',
      iconColor: 'text-blue-600',
    },
    {
      title: 'Total Carts',
      value: overview?.totalCarts ?? 0,
      icon: <ShoppingCart className="w-8 h-8" />,
      gradient: 'from-green-500 to-green-600',
      iconColor: 'text-green-600',
    },
    {
      title: 'Total Revenue',
      value: `₹${(overview?.totalRevenue ?? 0).toLocaleString()}`,
      icon: <DollarSign className="w-8 h-8" />,
      gradient: 'from-purple-500 to-purple-600',
      iconColor: 'text-purple-600',
    },
    {
      title: 'Active Users',
      value: overview?.activeUsers ?? 0,
      icon: <Users className="w-8 h-8" />,
      gradient: 'from-orange-500 to-orange-600',
      iconColor: 'text-orange-600',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center space-x-4">
              <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-3 rounded-xl shadow-lg">
                <Activity className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
                <p className="text-gray-600 mt-1">
                  Welcome back! Here's what's happening with your platform.
                </p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="bg-gradient-to-r from-green-400 to-blue-500 text-white px-4 py-2 rounded-xl shadow-lg flex items-center space-x-2">
                <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                <span className="font-medium text-sm">Live Data</span>
              </div>
              <div className="bg-gradient-to-br from-gray-100 to-gray-200 p-3 rounded-xl shadow-sm">
                <Users className="h-6 w-6 text-gray-600" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, i) => (
            <div
              key={i}
              className={`bg-gradient-to-br ${stat.gradient} text-white p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1 relative overflow-hidden`}
            >
              <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-white opacity-10 rounded-full" />
              <div className="absolute bottom-0 left-0 -mb-6 -ml-6 w-16 h-16 bg-white opacity-5 rounded-full" />
              <div className="flex items-center justify-between relative z-10">
                <div>
                  <p className="text-white opacity-80 text-sm font-medium mb-2 uppercase tracking-wide">
                    {stat.title}
                  </p>
                  <p className="text-3xl font-bold mb-1">{stat.value}</p>
                  <div className="flex items-center">
                    <TrendingUp className="h-4 w-4 text-white opacity-70 mr-1" />
                    <span className="text-xs text-white opacity-70">
                      +12% from last month
                    </span>
                  </div>
                </div>
                <div className="bg-white bg-opacity-90 p-4 rounded-xl backdrop-blur-sm shadow-lg">
                  <div className={stat.iconColor}>{stat.icon}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Alerts */}
        <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-br from-amber-400 to-orange-500 p-3 rounded-xl shadow-lg">
                <AlertTriangle className="h-6 w-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900">System Alerts</h2>
                <p className="text-sm text-gray-500">Monitor your platform status</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-r from-red-50 to-orange-50 px-4 py-2 rounded-xl border border-red-200">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-red-400 rounded-full animate-pulse" />
                  <span className="text-sm font-medium text-red-700">
                    {(overview?.alerts?.length || 0) > 0
                      ? `${overview.alerts.length} Active`
                      : '0 Active'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {overview?.alerts && overview.alerts.length > 0 ? (
            <div className="space-y-3">
              {overview.alerts.slice(0, 5).map((alert, idx) => (
                <div
                  key={idx}
                  className="flex items-center p-4 bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-xl hover:shadow-md transition-all duration-200"
                >
                  <div className="flex-shrink-0">
                    <div className="bg-yellow-100 p-2 rounded-lg">
                      <AlertTriangle className="h-5 w-5 text-yellow-600" />
                    </div>
                  </div>
                  <div className="ml-4 flex-1">
                    <p className="text-sm font-medium text-yellow-800">
                      {typeof alert === 'string'
                        ? alert
                        : alert.message || 'System Alert'}
                    </p>
                    <p className="text-xs text-yellow-600 mt-1">
                      Requires immediate attention
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button className="bg-yellow-200 hover:bg-yellow-300 p-2 rounded-lg transition-colors">
                      <svg
                        className="h-4 w-4 text-yellow-700"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="bg-gradient-to-br from-green-400 to-emerald-500 p-4 rounded-2xl w-20 h-20 mx-auto mb-4 flex items-center justify-center shadow-lg">
                <svg
                  className="h-10 w-10 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                All Systems Operational
              </h3>
              <p className="text-gray-600">
                No alerts detected. Your platform is running perfectly.
              </p>
              <div className="mt-4 flex items-center justify-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span className="text-sm text-green-600 font-medium">
                  Status: Healthy
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
