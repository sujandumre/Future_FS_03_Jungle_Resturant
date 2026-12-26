
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Navbar from "./components/layout/Navbar";

import Hero from "./components/home/Hero";
import About from "./components/home/About";
import MenuPreview from "./components/home/MenuPreview";
import Experience from "./components/home/Experience";
import Reservation from "./components/home/Reservation";

import Contact from "./components/Contact/Contact.jsx";
import Footer from "./components/Footer/Footer.jsx";

import BillingManagement from "./pages/admin/BillingManagement";
import MenuManagement from "./pages/admin/MenuManagement";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";

import { useAdmin } from "./context/AdminContext";

// Public Website Layout
function WebsiteLayout({ children }) {
  return (
    <>
      <Navbar />
      <main className="main-content">
        {children}
      </main>
      <Footer />
    </>
  );
}

// Homepage
function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <MenuPreview />
      <Experience />
      <Reservation />
      <Contact />
    </>
  );
}

// Protected Admin Route
function ProtectedAdminRoute({ children }) {
  const { isAuthenticated } = useAdmin();

  return isAuthenticated ? children : <Navigate to="/admin/login" replace />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Website Routes */}

        <Route
          path="/"
          element={
            <WebsiteLayout>
              <HomePage />
            </WebsiteLayout>
          }
        />

        <Route
          path="/about"
          element={
            <WebsiteLayout>
              <About/>
            </WebsiteLayout>
          }
        />

        <Route
          path="/menu"
          element={
            <WebsiteLayout>
              <MenuPreview />
            </WebsiteLayout>
          }
        />

        <Route
          path="/experience"
          element={
            <WebsiteLayout>
              <Experience />
            </WebsiteLayout>
          }
        />

        <Route
          path="/reservation"
          element={
            <WebsiteLayout>
              <Reservation />
            </WebsiteLayout>
          }
        />

      

        <Route
          path="/contact"
          element={
            <WebsiteLayout>
              <Contact />
            </WebsiteLayout>
          }
        />

        {/* Admin Routes */}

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

        {/* Invalid Routes */}

        <Route path="*" element={<Navigate to="/" replace />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
