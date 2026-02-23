import React from "react";
import { Link } from "react-router-dom";

const SocialMediaMarketingBhopal = () => {
  return (
    <section className="min-h-screen bg-[#0b0b12] text-white">
      <div className="max-w-5xl mx-auto px-6 py-16">
        <h1 className="text-3xl md:text-5xl font-extrabold">
          Social Media Marketing in Bhopal
        </h1>

        <p className="mt-4 text-white/70 text-lg leading-relaxed">
          We manage your Instagram, Facebook and LinkedIn with a strategy that builds brand
          trust, engagement and leads. Content calendar, reels & creatives.
        </p>

        <div className="mt-10 grid md:grid-cols-2 gap-4">
          {[
            "Content calendar planning",
            "Posts + reels creation",
            "Hashtag & engagement strategy",
            "Profile optimization",
            "Monthly reporting",
          ].map((p, i) => (
            <div key={i} className="p-5 rounded-2xl border border-white/10 bg-white/5">
              ✅ {p}
            </div>
          ))}
        </div>

        <div className="mt-10 flex gap-3 flex-wrap">
          <Link to="/contact" className="px-7 py-3 rounded-2xl bg-orange-500 font-semibold">
            Grow Social Media
          </Link>
          <Link to="/services" className="px-7 py-3 rounded-2xl border border-white/10 bg-white/5">
            Back to Services
          </Link>
        </div>
      </div>
    </section>
  );
};

export default SocialMediaMarketingBhopal;
