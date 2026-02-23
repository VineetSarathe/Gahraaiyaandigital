import React from "react";
import { Link } from "react-router-dom";

const DigitalMarketingAgencyBhopal = () => {
  return (
    <section className="min-h-screen bg-[#0b0b12] text-white">
      <div className="max-w-5xl mx-auto px-6 py-16">
        <h1 className="text-3xl md:text-5xl font-extrabold">
          Digital Marketing Agency in Bhopal
        </h1>

        <p className="mt-4 text-white/70 text-lg leading-relaxed">
          Gahraaiyan Digital provides complete digital marketing services in Bhopal:
          SEO, social media, Google Ads, content and lead generation to help you grow.
        </p>

        <div className="mt-10 grid md:grid-cols-2 gap-4">
          {[
            "SEO & Local SEO",
            "Google Ads / PPC",
            "Social Media Marketing",
            "Content writing & creatives",
            "Lead generation strategy",
          ].map((p, i) => (
            <div key={i} className="p-5 rounded-2xl border border-white/10 bg-white/5">
              ✅ {p}
            </div>
          ))}
        </div>

        <div className="mt-10 flex gap-3 flex-wrap">
          <Link to="/contact" className="px-7 py-3 rounded-2xl bg-orange-500 font-semibold">
            Get Free Consultation
          </Link>
          <Link to="/services" className="px-7 py-3 rounded-2xl border border-white/10 bg-white/5">
            Back to Services
          </Link>
        </div>
      </div>
    </section>
  );
};

export default DigitalMarketingAgencyBhopal;
