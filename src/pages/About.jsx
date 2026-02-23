import React, { useEffect, useRef, useState } from "react";
import CountUp from "../components/CountUp";

const About = ({ preview = false }) => {
  const statsRef = useRef(null);
  const [startCount, setStartCount] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStartCount(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="bg-linear-to-br from-orange-50 via-white to-orange-100 mx-0.5">

      {/* ================= HEADER ================= */}
      <section className="relative pt-12 md:pt-16 pb-6 md:pb-12 text-center">
        <div className="max-w-5xl mx-auto px-4 py-6">
          <h1 className="text-3xl md:text-5xl font-extrabold mb-8 text-gray-900">
            About{" "}
            <span className="bg-gradient-to-r from-[#f16319] via-[#be5e2d] to-[#2f4857] bg-clip-text text-transparent">
              GAHRAAIYAN DIGITAL
            </span>
          </h1>

          <p className="text-lg md:text-xl text-gray-700 mb-6 text-justify">
            Gahraaiyan Digital Pvt. Ltd., Bhopal (M.P.), is a results-driven digital
            solutions company focused on helping businesses grow, scale, and
            dominate their online presence. We deliver end-to-end digital
            services including digital marketing, social media management, SEO,
            performance marketing, website development, and graphic design—all
            designed to build visibility, strengthen brand identity, and
            generate measurable ROI.
          </p>

          <p className="text-lg md:text-xl text-gray-700 mb-6 text-justify">
            Our approach is simple: no guesswork, only data-backed strategies.
            We work closely with startups, SMEs, and established brands to
            create meaningful digital experiences that attract the right
            audience, increase engagement, and drive consistent growth.
          </p>

          <p className="text-lg md:text-xl text-gray-700 text-justify">
            With a commitment to quality, transparency, and long-term results,
            Gahraaiyan Digital Pvt. Ltd. aims to be the strategic partner
            businesses trust for sustainable digital success.
          </p>
        </div>
      </section>

      {!preview && (
        <>
          {/* ================= MISSION & VISION ================= */}
          <section className="max-w-7xl mx-auto px-4 py-12 md:py-24 -mt-20">
            <div className="grid md:grid-cols-2 gap-10">
              <div className="bg-white/80 backdrop-blur-xl border border-orange-100 rounded-2xl p-8 shadow-sm transition-all">
                <h2 className="text-2xl md:text-3xl font-bold mb-6 text-gray-900">
                  Our Mission
                </h2>
                <p className="text-gray-700 mb-4 text-justify">
                  Our mission is to deliver innovative and result-driven digital solutions that empower businesses to grow in today’s competitive digital ecosystem. We create value through creativity, data-backed strategies, and continuous innovation, helping brands strengthen their online presence, scale their e-commerce operations, and leverage the power of Artificial Intelligence.
                </p>
                <p className="text-gray-700 mb-4 text-justify">
                  As a full-service digital partner, we provide end-to-end digital marketing, e-commerce support, and AI-driven solutions designed to drive measurable growth and long-term success.
                </p>
              </div>

              <div className="bg-white/80 backdrop-blur-xl border border-orange-100 rounded-2xl p-8 shadow-sm transition-all">
                <h2 className="text-2xl md:text-3xl font-bold mb-6 text-gray-900">
                  Our Vision
                </h2>
                <p className="text-gray-700 text-justify">
                  The vision of Gahraaiyan Digital Pvt. Ltd. is bold and future-focused. We believe in thinking beyond limitations while growing steadily and strategically. Our goal is to establish Gahraaiyan Digital as a leading marketing and AI-driven company in India and global markets, building a future-ready organization powered by innovation, strategy, and meaningful impact.
                </p>
              </div>
            </div>
          </section>

          {/* ================= USP ================= */}
          <section className="max-w-7xl mx-auto px-4 py-12 md:py-24">
            <div className="bg-white/80 backdrop-blur-xl border border-orange-100 rounded-2xl p-8 shadow-sm transition-all">
              <h2 className="text-2xl md:text-3xl font-bold mb-6 text-gray-900 text-center">
                Our USP
              </h2>
              <p className="text-gray-700 text-lg md:text-xl text-justify">
                1. Strong results are built on strong relationships.<br /><br />
                2. We believe in friendly collaboration and transparent communication.<br /><br />
                3. Our focus is on long-term partnerships, not short-term delivery.<br /><br />
                4. We deeply understand each client’s unique goals before execution.<br /><br />
                5. Quality, reliability, and measurable outcomes are our top priorities.
              </p>
            </div>
          </section>
        </>
      )}

      {/* ================= STATS ================= */}
      <section ref={statsRef} className="max-w-7xl mx-auto px-4 py-12 md:py-24">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { end: 2200, suffix: "+", label: "Projects Delivered" },
            { end: 92, suffix: "%", label: "Happy Clients" },
            { end: 6, suffix: "+", label: "Years Experience" },
            { end: 20, suffix: "+", label: "Team Members" },
          ].map((stat, i) => (
            <div key={i}>
              <div className="text-4xl md:text-5xl font-bold bg-linear-to-r from-[#f16319] to-[#be5e2d] bg-clip-text text-transparent mb-2">
                <CountUp end={stat.end} suffix={stat.suffix} start={startCount} />
              </div>
              <p className="text-gray-700">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
