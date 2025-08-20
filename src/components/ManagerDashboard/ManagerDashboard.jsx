// src/components/ManagerDashboard/ManagerDashboard.jsx
import { 
  ShoppingCart, 
  LogOut, 
  TrendingUp, 
  Package, 
  Users, 
  Gift, 
  DollarSign,
  Leaf // Add this import
} from 'lucide-react';

const ManagerDashboard = ({ userName, handleLogout }) => {
  const menuItems = [
    { icon: TrendingUp, label: 'Store Overview', active: true },
    { icon: Package, label: 'Product Management' },
    { icon: TrendingUp, label: 'Sales Analytics' },
    { icon: Users, label: 'Customer Management' },
    { icon: Gift, label: 'Promotions & Offers' },
    { icon: DollarSign, label: 'Financial Reports' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="bg-blue-500 rounded-lg w-10 h-10 flex items-center justify-center">
              <ShoppingCart className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800">Smart Shopping System</h1>
              <p className="text-sm text-gray-600">Store Manager</p>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-medium text-gray-800">Welcome!</p>
              <p className="text-sm text-gray-600">{userName}</p>
            </div>
            <button
              onClick={handleLogout}
              className="bg-red-100 hover:bg-red-200 text-red-600 px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 bg-white shadow-sm h-screen">
          <div className="p-4">
            <nav className="space-y-2">
              {menuItems.map((item, index) => (
                <div
                  key={index}
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition-colors ${
                    item.active
                      ? 'bg-blue-50 text-blue-600 border-l-4 border-blue-500'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  {item.label}
                </div>
              ))}
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-6">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Store Overview</h2>
            <p className="text-gray-600">Monitor shopping activity and store performance</p>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Active Carts</p>
                  <p className="text-3xl font-bold text-gray-800">47</p>
                </div>
                <div className="bg-blue-100 rounded-lg p-3">
                  <ShoppingCart className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Today's Sales</p>
                  <p className="text-3xl font-bold text-green-600">₹2,847</p>
                </div>
                <div className="bg-green-100 rounded-lg p-3">
                  <DollarSign className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Products Sold</p>
                  <p className="text-3xl font-bold text-blue-600">156</p>
                </div>
                <div className="bg-blue-100 rounded-lg p-3">
                  <Package className="w-6 h-6 text-blue-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Customers</p>
                  <p className="text-3xl font-bold text-purple-600">89</p>
                </div>
                <div className="bg-purple-100 rounded-lg p-3">
                  <Users className="w-6 h-6 text-purple-600" />
                </div>
              </div>
            </div>
          </div>

          {/* Additional Manager Features */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            <div className="bg-white rounded-xl shadow-sm">
              <div className="p-6 border-b">
                <h3 className="text-lg font-semibold text-gray-800">Top Selling Products</h3>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">🍎</div>
                      <span className="font-medium">Fresh Apples</span>
                    </div>
                    <span className="text-green-600 font-medium">156 sold</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">🥛</div>
                      <span className="font-medium">Organic Milk</span>
                    </div>
                    <span className="text-blue-600 font-medium">142 sold</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-yellow-100 rounded-lg flex items-center justify-center">🍌</div>
                      <span className="font-medium">Bananas</span>
                    </div>
                    <span className="text-yellow-600 font-medium">128 sold</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm">
              <div className="p-6 border-b">
                <h3 className="text-lg font-semibold text-gray-800">Active Promotions</h3>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-orange-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Gift className="w-5 h-5 text-orange-600" />
                      <span className="font-medium">BOGO Noodles</span>
                    </div>
                    <span className="text-orange-600 font-medium">50% Off</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <Leaf className="w-5 h-5 text-green-600" />
                      <span className="font-medium">Fresh Produce</span>
                    </div>
                    <span className="text-green-600 font-medium">10% Off</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="bg-white rounded-xl shadow-sm">
            <div className="p-6 border-b">
              <h3 className="text-lg font-semibold text-gray-800">Recent Shopping Activity</h3>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-gray-800">Customer #1234 completed checkout - ₹45.67</p>
                    <p className="text-sm text-gray-500">2 min ago</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-gray-800">New customer started shopping</p>
                    <p className="text-sm text-gray-500">5 min ago</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-gray-800">Cart #5678 abandoned - ₹23.45</p>
                    <p className="text-sm text-gray-500">8 min ago</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManagerDashboard;