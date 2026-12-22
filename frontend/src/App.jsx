
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import Hero from "./components/home/Hero";
import About from "./components/home/About";
import MenuPreview from "./components/home/MenuPreview";
import Experience from "./components/home/Experience";
import Reservation from "./components/home/Reservation";
import BillingManagement from "./pages/admin/BillingManagement";
import Contact from "./components/Contact/Contact.jsx";
import Footer from "./components/Footer/Footer.jsx";
import MenuManagement from "./pages/admin/MenuManagement";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";

import { useAdmin } from "./context/AdminContext";

function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <MenuPreview />
        <Experience />
        <Reservation />
        <Contact />
        
      </main>
      <Footer/>
    </>
  );
}

function ProtectedAdminRoute({ children }) {
  const { isAuthenticated } = useAdmin();

  return isAuthenticated ? children : <Navigate to="/admin/login" replace />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route path="/admin/login" element={<AdminLogin />} />

        <Route
          path="/admin/dashboard"
          element={
            <ProtectedAdminRoute>
              <AdminDashboard />
            </ProtectedAdminRoute>
          }
        />

        <Route
          path="/admin/menu"
          element={
            <ProtectedAdminRoute>
              <MenuManagement />
            </ProtectedAdminRoute>
          }
        />

<Route
  path="/admin/billing"
  element={
    <ProtectedAdminRoute>
      <BillingManagement />
    </ProtectedAdminRoute>
  }
/>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
