import React from "react";
import { Link } from "react-router-dom";

const GoogleAdsBhopal = () => {
  return (
    <section className="min-h-screen bg-[#0b0b12] text-white">
      <div className="max-w-5xl mx-auto px-6 py-16">
        <h1 className="text-3xl md:text-5xl font-extrabold">
          Google Ads Agency in Bhopal
        </h1>

        <p className="mt-4 text-white/70 text-lg leading-relaxed">
          Get leads with ROI-focused Google Ads. We set up campaigns, write high converting
          ad copy, optimize keywords and track conversions to improve results.
        </p>

        <div className="mt-10 grid md:grid-cols-2 gap-4">
          {[
            "Search Ads + Display Ads",
            "Keyword research & ad copy",
            "Conversion tracking setup",
            "Landing page improvement suggestions",
            "Weekly optimization & reporting",
          ].map((p, i) => (
            <div key={i} className="p-5 rounded-2xl border border-white/10 bg-white/5">
              ✅ {p}
            </div>
          ))}
        </div>

        <div className="mt-10 flex gap-3 flex-wrap">
          <Link to="/contact" className="px-7 py-3 rounded-2xl bg-orange-500 font-semibold">
            Start Google Ads
          </Link>
          <Link to="/services" className="px-7 py-3 rounded-2xl border border-white/10 bg-white/5">
            Back to Services
          </Link>
        </div>
      </div>
    </section>
  );
};

export default GoogleAdsBhopal;
