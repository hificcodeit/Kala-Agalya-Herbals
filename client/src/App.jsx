import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { lazy, Suspense, useEffect } from "react";
import Landing from "./pages/Landing";
import Navbar from "./components/Navbar";
import Cart from "./pages/shop/Cart";
import Checkout from "./pages/shop/Checkout";
import Payment from "./pages/shop/Payment";
import Success from "./pages/shop/Success";
import ProtectedRoute from "./routes/ProtectedRoute";
import UserLogin from "./pages/auth/UserLogin";
import Register from "./pages/auth/Register";
import ForgotPassword from "./pages/auth/ForgotPassword";
import UserProfile from "./pages/user/UserProfile";
import MyOrders from "./pages/user/MyOrders";
import ResetPassword from "./pages/auth/ResetPassword";
import AuthRoute from "./routes/AuthRoute";
import AdminRoute from "./routes/AdminRoute";

const AdminLogin = lazy(() => import("./pages/admin/AdminLogin"));
const AdminDashboard = lazy(() => import("./pages/admin/AdminDashboard"));
const AdminOrders = lazy(() => import("./pages/admin/AdminOrders"));
const AdminOrderDetail = lazy(() => import("./pages/admin/AdminOrderDetail"));
const AdminWhatsAppOrders = lazy(() => import("./pages/admin/AdminWhatsAppOrders"));
const AdminProducts = lazy(() => import("./pages/admin/AdminProducts"));
const AdminBanners = lazy(() => import("./pages/admin/AdminBanners"));
const AdminReturns = lazy(() => import("./pages/admin/AdminReturns"));
const AdminReports = lazy(() => import("./pages/admin/AdminReports"));
const AdminUsers = lazy(() => import("./pages/admin/AdminUsers"));
const AdminReviews = lazy(() => import("./pages/admin/AdminReviews"));
const AdminQueries = lazy(() => import("./pages/admin/AdminQueries"));
import { ToastProvider } from "./components/Alert";
import Footer from "./components/Footer.jsx";
import Contact from "./pages/Contact";
import InvoiceView from "./pages/InvoiceView";
import About from "./pages/About";
import PrivacyPolicy from "./pages/policies/PrivacyPolicy";
import RefundPolicy from "./pages/policies/RefundPolicy";
import ShippingPolicy from "./pages/policies/ShippingPolicy";
import TermsOfService from "./pages/policies/TermsOfService";
import { HelmetProvider } from "react-helmet-async";
import { ReactLenis } from "@studio-freight/react-lenis";
import useScrollAnimation from "./hooks/useScrollAnimation";
import { LanguageProvider } from "./context/LanguageContext";
import LanguageSelectorModal from "./components/LanguageSelectorModal";
import ChatbotWidget from "./components/ChatbotWidget";

/* ── Global cursor + scroll-progress bar ─────────────── */
function useGlobalEffects() {
  useEffect(() => {
    const cursor  = document.getElementById("custom-cursor");
    const ring    = document.getElementById("custom-cursor-ring");
    const bar     = document.getElementById("scroll-progress");

    // Custom cursor
    const onMouse = (e) => {
      if (cursor) { cursor.style.left = e.clientX + "px"; cursor.style.top = e.clientY + "px"; }
      if (ring)   { ring.style.left   = e.clientX + "px"; ring.style.top   = e.clientY + "px"; }
    };

    // Scroll progress bar
    const onScroll = () => {
      if (!bar) return;
      const doc = document.documentElement;
      const pct = window.scrollY / (doc.scrollHeight - doc.clientHeight);
      bar.style.transform = `scaleX(${Math.min(pct, 1)})`;
    };

    window.addEventListener("mousemove", onMouse, { passive: true });
    window.addEventListener("scroll",    onScroll, { passive: true });

    return () => {
      window.removeEventListener("mousemove", onMouse);
      window.removeEventListener("scroll",    onScroll);
    };
  }, []);
}


function Layout() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");
  const isAuthRoute  = ["/login", "/register", "/forgot-password"].includes(location.pathname)
    || location.pathname.startsWith("/reset-password");
  const isInvoiceRoute = location.pathname.startsWith("/invoice");

  // Global scroll animations
  useScrollAnimation();
  // Global cursor + scroll-progress bar
  useGlobalEffects();

  // Scroll to top on route change
  useEffect(() => { window.scrollTo(0, 0); }, [location.pathname]);

  return (
    <>
      {(!isAdminRoute && !isAuthRoute && !isInvoiceRoute) && <Navbar />}
      <main>
        <Suspense
          fallback={
            <div className="min-h-screen flex items-center justify-center bg-[#FDFBF7]">
              <div className="w-8 h-8 border-2 border-yellow-600 border-t-transparent rounded-full animate-spin" />
            </div>
          }
        >
        <Routes>
          {/* Public Pages */}
          <Route path="/invoice/:id" element={<InvoiceView />} />
          <Route path="/invoice/view/:id" element={<InvoiceView />} />
          <Route 
            path="/" 
            element={<Landing />} 
          />
          <Route path="/login" element={<UserLogin />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password/:token" element={<ResetPassword />} />
          
          <Route path="/cart" element={<Cart />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<About />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/refund-policy" element={<RefundPolicy />} />
          <Route path="/shipping-policy" element={<ShippingPolicy />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />

          {/* User Protected Pages */}
          <Route
            path="/profile"
            element={
              <AuthRoute>
                <UserProfile />
              </AuthRoute>
            }
          />
          <Route
            path="/my-orders"
            element={
              <AuthRoute>
                <MyOrders />
              </AuthRoute>
            }
          />
          <Route
            path="/checkout"
            element={
              <ProtectedRoute>
                <Checkout />
              </ProtectedRoute>
            }
          />

          <Route
            path="/payment"
            element={
              <AuthRoute>
                <ProtectedRoute>
                  <Payment />
                </ProtectedRoute>
              </AuthRoute>
            }
          />

          <Route path="/success" element={<Success />} />

          {/* Admin Routes */}
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin/dashboard" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
          <Route path="/admin/orders" element={<AdminRoute><AdminOrders /></AdminRoute>} />
          <Route path="/admin/orders/:id" element={<AdminRoute><AdminOrderDetail /></AdminRoute>} />
          <Route path="/admin/returns" element={<AdminRoute><AdminReturns /></AdminRoute>} />
          <Route path="/admin/whatsapp-orders" element={<AdminRoute><AdminWhatsAppOrders /></AdminRoute>} />
          <Route path="/admin/products" element={<AdminRoute><AdminProducts /></AdminRoute>} />
          <Route path="/admin/banners" element={<AdminRoute><AdminBanners /></AdminRoute>} />
          <Route path="/admin/reports" element={<AdminRoute><AdminReports /></AdminRoute>} />
          <Route path="/admin/users" element={<AdminRoute><AdminUsers /></AdminRoute>} />
          <Route path="/admin/reviews" element={<AdminRoute><AdminReviews /></AdminRoute>} />
          <Route path="/admin/queries" element={<AdminRoute><AdminQueries /></AdminRoute>} />
        </Routes>
        </Suspense>
      </main>
      {(!isAdminRoute && !isAuthRoute && !isInvoiceRoute) && <Footer />}
      {(!isAdminRoute && !isInvoiceRoute) && <ChatbotWidget />}
    </>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <LanguageProvider>
        <ToastProvider>
          <Router>
            <Layout />
            <LanguageSelectorModal />
          </Router>
        </ToastProvider>
      </LanguageProvider>
    </HelmetProvider>
  );
}
