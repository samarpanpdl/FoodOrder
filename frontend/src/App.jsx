import { Navigate, Route, Routes } from "react-router-dom";
import "./App.css";
import AdminDashboardPage from "./pages/AdminDashboardPage";
import AdminLoginPage from "./pages/AdminLoginPage";
import CustomerHomePage from "./pages/CustomerHomePage";
import CustomerLoginPage from "./pages/CustomerLoginPage";
import RoleSelectPage from "./pages/RoleSelectPage";
import { getActiveRole } from "./session";

function App() {
  return (
    <div className="container">
      <h1 className="brand">Cafe Ordering App</h1>
      <Routes>
        <Route path="/" element={<RoleSelectPage />} />
        <Route path="/customer/login" element={<CustomerLoginPage />} />
        <Route path="/customer/home" element={<CustomerHomePage />} />
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
        <Route path="*" element={<Navigate to={getActiveRole() === "admin" ? "/admin/dashboard" : "/"} replace />} />
      </Routes>
    </div>
  );
}

export default App;
