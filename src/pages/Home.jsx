import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { gsap } from "gsap";
// import Poster from "../pages/Poster";
import {
  FaInstagram,
  FaLinkedin,
  FaWhatsapp,
  FaYoutube,
  FaFacebookF,
  FaRocket,
  FaPaintBrush,
  FaMobileAlt,
  FaLock,
  FaLightbulb,
  FaChartBar,
  FaStar,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { Link } from "react-router-dom";
import Services from "../pages/Services";
import About from "./About";
import { Helmet } from "react-helmet";
import Contact from "./Contact"

/* ================= REAL REVIEWS ================= */
const reviews = [
  {
    name: "Vaibhav",
    role: "Business Owner",
    rating: 5,
    feedback:
      "Gahraaiyan digital has been a game-changer for my business! Their team is professional, knowledgeable, and incredibly dedicated to delivering results. They crafted a tailored digital marketing strategy that significantly improved my online presence, with noticeable growth in website traffic and engagement. Their expertise in SEO, social media management, and PPC campaigns is top-notch. What stood out most was their transparency—providing detailed performance reports and being readily available to address any questions. If you're looking for a reliable and results-driven digital marketing partner, I wholeheartedly recommend Gahraaiyan Digital. They truly go above and beyond to ensure success!",
  },
  {
    name: "Sumit Thakur",
    role: "Entrepreneur",
    rating: 5,
    feedback:
      "An excellent digital marketing company that truly understands how to boost online presence. Their strategies are result-driven, and the team is professional, creative, and always supportive.",
  },
  {
    name: "RL TECH SOLUTION",
    role: "IT Company",
    rating: 5,
    feedback:
      "Gahraaiyan Digital is a highly professional and result-oriented digital marketing agency. Their team is experienced, cooperative, and always ready to support with innovative ideas.",
  },
  {
    name: "Ravindra Kushwaha",
    role: "Business Owner",
    rating: 5,
    feedback:
      "The services they provide are exceptionally good. The behaviour of Gahraaiyan's team is really nice. They are very hardworking and take their work seriously. I really recommend them to everyone.",
  },
  {
    name: "Sunjana Dashariye",
    role: "Client",
    rating: 5,
    feedback: "The SEO results came faster than I expected. Highly satisfied.",
  },
  {
    name: "Garima Shukla",
    role: "Brand Owner",
    rating: 5,
    feedback:
      "Achieved outstanding outcomes with the help of the Gahraaiyan team's creative tactics and outstanding client assistance. Highly recommended for anyone trying to improve their internet presence and drive genuine company growth.",
  },
  {
    name: "Sakshi Gupta",
    role: "Entrepreneur",
    rating: 4,
    feedback:
      "The social media team made creative posts for my brand. My followers and engagement have grown.",
  },
  {
    name: "Ankit Vishwakarma",
    role: "Client",
    rating: 5,
    feedback: "They really are very helpful. Do consider them for your digital reach.",
  },
  {
    name: "Ritik Lodhi",
    role: "Shop Owner",
    rating: 5,
    feedback: "They created a marketing plan for my shop and it worked really well.",
  },
  {
    name: "Bhavishya Sharma",
    role: "Client",
    rating: 5,
    feedback: "Very supportive team. They go the extra mile to help your brand grow.",
  },
];

/* ================= SOCIAL ICONS ================= */
const icons = [
  { icon: <FaInstagram />, color: "#E1306C", bg: "#FDE2E9", link: "https://www.instagram.com/gahraaiyan.digital?igsh=dHlub3cyczF0N2E2" },
  { icon: <FaLinkedin />, color: "#0A66C2", bg: "#D7E6FA", link: "https://www.linkedin.com/company/gahraaiyan-digital/" },
  { icon: <FaFacebookF />, color: "#1877F2", bg: "#D0E1FF", link: "https://www.facebook.com/share/14SgE8ZAMUc/" },
  { icon: <FaWhatsapp />, color: "#25D366", bg: "#D6F7E3", link: "https://wa.me/9243283027" },
  { icon: <FaXTwitter />, color: "#000", bg: "#E0E0E0", link: "https://x.com/gahraaiyand?s=21" },
  { icon: <FaYoutube />, color: "#FF0000", bg: "#FFDADA", link: "https://youtube.com/@gahraaiyandigital?si=_b2PzcX6AD0k1pt8" },
];

/* ================= FEATURES ================= */
const features = [
  { icon: <FaRocket />, title: "Fast & Reliable", desc: "99.9% uptime guarantee" },
  { icon: <FaPaintBrush />, title: "Creative Design", desc: "Brand-focused visuals" },
  { icon: <FaMobileAlt />, title: "Mobile First", desc: "Responsive on all devices" },
  { icon: <FaLock />, title: "Secure", desc: "Enterprise-grade security" },
  { icon: <FaLightbulb />, title: "Innovative", desc: "Latest technologies used" },
  { icon: <FaChartBar />, title: "Data Driven", desc: "Analytics based results" },
];

const Home = () => {
  const orbitRef = useRef(null);
  const centerRef = useRef(null);
  const iconWrappers = useRef([]);
  const iconInnerRefs = useRef([]);

  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState(1);
  const [expanded, setExpanded] = useState({});

  const REVIEWS_PER_PAGE = 3;
  const totalPages = Math.ceil(reviews.length / REVIEWS_PER_PAGE);

  const visibleReviews = reviews.slice(
    page * REVIEWS_PER_PAGE,
    page * REVIEWS_PER_PAGE + REVIEWS_PER_PAGE
  );

  useEffect(() => {
    gsap.to(orbitRef.current, {
      rotation: 360,
      duration: 24,
      repeat: -1,
      ease: "linear",
      transformOrigin: "50% 50%",
    });

    iconInnerRefs.current.forEach((icon) => {
      gsap.to(icon, {
        rotation: -360,
        duration: 24,
        repeat: -1,
        ease: "linear",
        transformOrigin: "50% 50%",
      });
    });

    gsap.to(centerRef.current, {
      y: -15,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: "power1.inOut",
    });
  }, []);

  /* ================= SCHEMA MARKUP FOR REVIEWS ================= */
  const reviewSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Gahraaiyan Digital",
    "url": window.location.href,
    "logo": window.location.origin + "/logo.png",
    "sameAs": [
      "https://instagram.com",
      "https://linkedin.com",
      "https://facebook.com",
      "https://twitter.com",
      "https://youtube.com",
    ],
    "review": reviews.map((r) => ({
      "@type": "Review",
      "author": r.name,
      "reviewRating": { "@type": "Rating", "ratingValue": r.rating, "bestRating": "5" },
      "reviewBody": r.feedback,
    })),
  };

  const radius = 160;

  return (
    <div className="min-h-screen bg-linear-to-br from-orange-50 via-white to-orange-100">
      {/* <Poster /> */}
      <Helmet>
        <script type="application/ld+json">{JSON.stringify(reviewSchema)}</script>
      </Helmet>

      {/* ===== HERO + ORBIT ICONS ===== */}
      <motion.div
        className="max-w-7xl mx-auto px-6 pt-14 pb-20"
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-14 items-center -mb-40 md:-mb-30 lg:-mb-20">
          <div className="space-y-6 text-center lg:text-left mt-10">
            <p className="text-sm font-semibold text-gray-600 uppercase tracking-widest">
              Digital Marketing Agency — Bhopal
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-700 leading-tight">
              Grow Your Brand <br />
              <span className="text-orange-500">With Digital Excellence</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-md mx-auto lg:mx-0">
              Gaharaiyan Digital Pvt. Ltd. helps brands scale through performance marketing.
            </p>
            <div className="flex gap-4 justify-center lg:justify-start">
              <Link
                to="/services"
                className="bg-gradient-to-r from-[#f16319] via-[#be5e2d] to-[#2f4857] text-white px-6 py-3 rounded-lg font-bold shadow-lg"
              >
                Our Services
              </Link>
              <Link
                to="/contact"
                className="bg-gradient-to-r from-[#f16319] via-[#be5e2d] to-[#2f4857] text-white px-6 py-3 rounded-lg font-bold shadow-lg"
              >
                Get Free Consultation
              </Link>
            </div>
          </div>

          {/* ORBIT */}
          <div className="relative flex items-center justify-center overflow-hidden sm:overflow-visible" style={{ height: "460px" }}>
            <div ref={orbitRef} className="absolute w-80 h-80 sm:w-60 sm:h-60 flex items-center justify-center">
              {icons.map((item, i) => {
                const angle = (360 / icons.length) * i;
                const rad = (angle * Math.PI) / 180;
                const mobileRadius = window.innerWidth < 640 ? radius * 0.75 : radius;
                const x = mobileRadius * Math.cos(rad);
                const y = mobileRadius * Math.sin(rad);
                return (
                  <div
                    key={i}
                    ref={(el) => (iconWrappers.current[i] = el)}
                    onClick={() => window.open(item.link, "_blank")}
                    className="absolute w-16 h-16 sm:w-12 sm:h-12 rounded-full flex items-center justify-center cursor-pointer hover:scale-110 transition"
                    style={{
                      transform: `translate(${x}px, ${y}px)`,
                      background: item.bg,
                      boxShadow: `0 0 40px 15px ${item.bg}`,
                    }}
                  >
                    <div ref={(el) => (iconInnerRefs.current[i] = el)}>
                      <span style={{ color: item.color, fontSize: window.innerWidth < 640 ? "2.5rem" : "2rem" }}>
                        {item.icon}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div
              ref={centerRef}
              className="relative lg:w-40 lg:h-40 sm:w-32 sm:h-32 rounded-full bg-gradient-to-br from-white to-white flex items-center justify-center z-10 shadow-[0_20px_60px_-10px_rgba(249,115,22,0.55)]"
            >
              <img src="/logo.png" alt="Gahraaiyan Digital Logo" className="w-32 md:w-36 lg:w-40 sm:w-28 object-contain" />
            </div>
          </div>
        </div>
      </motion.div>

      {/* ===== SERVICES + ABOUT ===== */}
      <Services hideDesc homeGrid />
      <About preview />

      <div className="text-center mb-20">
        <Link
          to="/about"
          className="inline-block bg-linear-to-r from-[#f16319] via-[#be5e2d] to-[#2f4857] text-white px-8 py-3 rounded-lg font-semibold hover:scale-105 transition shadow-lg "
        >
          See More → 
        </Link>
      </div>

      {/* ===== FEATURES ===== */}
      <section className="pb-10">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-14">Why Choose Us</h2>
        <div className="overflow-hidden">
          <div className="flex gap-6 w-max px-6" style={{ animation: "scrollX 26s linear infinite" }}>
            {[...features, ...features].map((item, i) => (
              <div
                key={i}
                className="min-w-[240px] bg-white border border-orange-200 rounded-2xl p-6
                          shadow-[0_20px_60px_-15px_rgba(249,115,22,0.25)]
                          hover:shadow-[0_30px_70px_-15px_rgba(249,115,22,0.55)]
                          transition-shadow duration-500"
              >
                <div className="w-14 h-14 mb-4 flex items-center justify-center text-2xl rounded-full
                          bg-linear-to-r from-[#f16319] via-[#be5e2d] to-[#2f4857] text-white shadow-lg">
                  {item.icon}
                </div>
                <h3 className="font-bold mb-2 text-gray-800">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
        <style>{`
          @keyframes scrollX {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}</style>
      </section>

      {/* ===== REVIEWS ===== */}
      <section className="py-16 bg-linear-to-br from-orange-50 via-white to-orange-100">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
            Our customers love <br /> what we do
          </h2>
          <p className="text-gray-600 max-w-xl mx-auto mb-12">
            Discover what our satisfied customers have to say about our expertise and digital solutions.
          </p>

          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={page}
              className="grid grid-cols-1 md:grid-cols-3 gap-6"
              custom={direction}
              variants={{
                enter: (dir) => ({ x: dir < 0 ? 300 : -300, opacity: 0 }),
                center: { x: 0, opacity: 1 },
                exit: (dir) => ({ x: dir < 0 ? -300 : 300, opacity: 0 }),
              }}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.5 }}
            >
              {visibleReviews.map((review, i) => (
                <div
                  key={review.name + i}
                  className="bg-white rounded-xl px-6 py-8 border border-orange-200 shadow-[0_20px_60px_-15px_rgba(249,115,22,0.45)] hover:-translate-y-1 hover:shadow-[0_30px_70px_-15px_rgba(249,115,22,0.55)] transition"
                >
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-r from-[#f16319] via-[#be5e2d] to-[#2f4857] flex items-center justify-center text-xl font-bold text-white shadow-lg">
                    {review.name.charAt(0)}
                  </div>
                  <h4 className="font-semibold text-gray-800 text-sm md:text-base">{review.name}</h4>
                  <p className="text-xs text-gray-500 mb-3">{review.role}</p>
                  <div className="flex justify-center gap-1 mb-3">
                    {[...Array(5)].map((_, idx) => (
                      <FaStar
                        key={idx}
                        className={idx < review.rating ? "text-orange-400" : "text-gray-300"}
                      />
                    ))}
                  </div>
                  <p
                    className={`text-gray-600 text-sm leading-relaxed ${expanded[review.name] ? "" : "line-clamp-2"}`}
                  >
                    {review.feedback}
                  </p>
                  {review.feedback.length > 120 && (
                    <button
                      onClick={() => setExpanded((prev) => ({ ...prev, [review.name]: !prev[review.name] }))}
                      className="mt-2 text-xs text-orange-500 font-semibold hover:underline"
                    >
                      {expanded[review.name] ? "Show less" : "Show more"}
                    </button>
                  )}
                </div>
              ))}
            </motion.div>
          </AnimatePresence>

          <div className="mt-10 flex justify-center items-center gap-4">
            <button
              onClick={() => { setDirection(-1); setPage(page === 0 ? totalPages - 1 : page - 1); }}
              className="px-4 py-2 bg-orange-500 text-white rounded-full shadow-lg"
            >
              ← Prev
            </button>
            <button
              onClick={() => { setDirection(1); setPage((page + 1) % totalPages); }}
              className="px-4 py-2 bg-orange-500 text-white rounded-full shadow-lg"
            >
              Next →
            </button>
          </div>
        </div>
      </section>

      <Contact />
    </div>
  );
};

export default Home;