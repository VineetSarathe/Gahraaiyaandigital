import { Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import ScrollToTop from "./components/ScrollToTop";

import Home from "./pages/Home.jsx";
import About from "./pages/About.jsx";
import Services from "./pages/Services.jsx";
import Contact from "./pages/Contact.jsx";
import Blog from "./pages/Blog.jsx";
import Privacy from "./pages/Privacy.jsx"

import SeoServicesBhopal from "./SEO/SeoServicesBhopal.jsx";
import WebsiteDevelopmentBhopal from "./SEO/WebsiteDevelopmentBhopal.jsx";
import GoogleAdsBhopal from "./SEO/GoogleAdsBhopal.jsx";
import SocialMediaMarketingBhopal from "./SEO/SocialMediaMarketingBhopal.jsx";
import DigitalMarketingAgencyBhopal from "./SEO/DigitalMarketingAgencyBhopal.jsx";


const App = () => {
  const location = useLocation();

  return (
    <>
      <ScrollToTop />
      <Navbar />

      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />

        {/* 🔥 IMPORTANT FIX */}
        <Route path="/contact" element={<Contact />} />
        <Route path="/contact-us" element={<Contact />} />

        <Route path="/blog" element={<Blog />} />
        <Route path="/privacy" element={<Privacy />} />



        <Route path="/seo-services-bhopal" element={<SeoServicesBhopal />} />
        <Route path="/website-development-bhopal" element={<WebsiteDevelopmentBhopal />} />
        <Route path="/google-ads-bhopal" element={<GoogleAdsBhopal />} />
        <Route path="/social-media-marketing-bhopal" element={<SocialMediaMarketingBhopal />} />
        <Route path="/digital-marketing-agency-bhopal" element={<DigitalMarketingAgencyBhopal />} />


      </Routes>

      <Footer />
    </>
  );
};

export default App;



