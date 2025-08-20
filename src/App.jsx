



// import React from "react";
// import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
// import LoginScreen from "./components/LoginScreen";
// import AdminLogin from "./components/AdminDashboard/AdminLogin";
// import AdminDashboardPage from "./components/AdminDashboard/AdminDashboard";
// import ManagerDashboard from "./components/ManagerDashboard/ManagerDashboard";

// // Child pages (ensure these files exist)
// import DashboardHome from "./components/AdminDashboard/pages/DashboardPage";
// import ProductsPage from "./components/AdminDashboard/pages/ProductsPage";
// import CustomersPage from "./components/AdminDashboard/pages/CustomersPage";
// import OrdersPage from "./components/AdminDashboard/pages/OrdersPage";
// import AnalyticsPage from "./components/AdminDashboard/pages/AnalyticsPage";

// const App = () => {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<LoginScreen />} />
//         <Route path="/admin/login" element={<AdminLogin />} />

//         {/* Admin area with sidebar + nested pages */}
//         <Route path="/admin" element={<AdminDashboardPage />}>
//           <Route index element={<DashboardHome />} />
//           <Route path="dashboard" element={<DashboardHome />} />
//           <Route path="products" element={<ProductsPage />} />
//           <Route path="customers" element={<CustomersPage />} />
//           <Route path="orders" element={<OrdersPage />} />
//           <Route path="analytics" element={<AnalyticsPage />} />
//           <Route path="*" element={<Navigate to="/admin" replace />} />
//         </Route>

//         <Route path="/manager/dashboard" element={<ManagerDashboard />} />

//         {/* fallback / legacy */}
//         <Route path="/dashboard" element={<Navigate to="/admin" replace />} />
//       </Routes>
//     </Router>
//   );
// };

// export default App;












// App.jsx
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import LoginScreen from "./components/LoginScreen";
import AdminLogin from "./components/AdminDashboard/AdminLogin";
import AdminDashboardPage from "./components/AdminDashboard/AdminDashboard";
import ManagerDashboard from "./components/ManagerDashboard/ManagerDashboard";
import DashboardPage from "./components/AdminDashboard/pages/DashboardPage";
import CartsPage from "./components/AdminDashboard/pages/CartPage";
import CustomersPage from "./components/AdminDashboard/pages/CustomersPage";
import OrdersPage from "./components/AdminDashboard/pages/OrdersPage";
import AnalyticsPage from "./components/AdminDashboard/pages/AnalyticsPage";


const App = () => {
  const [userRole, setUserRole] = useState("");
  const [userName, setUserName] = useState("");

  const handleRoleSelection = (role) => {
    setUserRole(role);
    if (role === "admin") setUserName("Admin User");
    else if (role === "manager") setUserName("Sarah Manager");
    else setUserName("Mike Staff");
  };

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={<LoginScreen handleRoleSelection={handleRoleSelection} />}
        />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/manager/dashboard" element={<ManagerDashboard />} />

        <Route path="/admin" element={<AdminDashboardPage />}>
          <Route index element={<DashboardPage />} />
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="carts" element={<CartsPage />} />
          <Route path="customers" element={<CustomersPage />} />
          <Route path="orders" element={<OrdersPage />} />
          <Route path="analytics" element={<AnalyticsPage />} />
        </Route>
       
        {/* fallback route */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
};

export default App;
