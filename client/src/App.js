import {
  BrowserRouter as Router,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";
import { useEffect } from "react";

import "./App.css";
import Navbar from "./components/Navbar/Navbar";
import Home from "./pages/Home/Home.jsx";
import ProductGrid from "./components/ProductGrid/ProductGrid";
import ProductDetails from "./pages/ProductDetails/ProductDetails";
import Footer from "./components/Footer/Footer";
import About from "./pages/About/About.jsx";
import PrivacyPolicy from "./pages/PrivacyPolicy/PrivacyPolicy.jsx";
import TermsOfService from "./pages/TermsOfService/TermsOfService.jsx";
import RefundPolicy from "./pages/RefundPolicy/RefundPolicy.jsx";
import ShippingPolicy from "./pages/ShippingPolicy/ShippingPolicy.jsx";
import ContactPage from "./pages/Contact/Contact.jsx";

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms-of-service" element={<TermsOfService />} />
        <Route path="/refund-policy" element={<RefundPolicy />} />
        <Route path="/shipping-policy" element={<ShippingPolicy />} />
        <Route path="/contact" element={<ContactPage />} />

        {/* Shop All Products */}
        <Route path="/shop" element={<ProductGrid />} />

        {/* Product Details */}
        <Route path="/product/:handle" element={<ProductDetails />} />

        {/* Category Routes - Order matters: most specific first */}
        <Route path="/:line/:category/:subcategory" element={<ProductGrid />} />
        <Route path="/:line/:category" element={<ProductGrid />} />
        <Route path="/:line" element={<ProductGrid />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
