import React from "react";
import { Link } from "react-router-dom";

const WebsiteDevelopmentBhopal = () => {
  return (
    <section className="min-h-screen bg-[#0b0b12] text-white">
      <div className="max-w-5xl mx-auto px-6 py-16">
        <h1 className="text-3xl md:text-5xl font-extrabold">
          Website Development in Bhopal
        </h1>

        <p className="mt-4 text-white/70 text-lg leading-relaxed">
          We build fast, modern and mobile-friendly websites that convert visitors
          into customers. Business websites, landing pages, portfolios and ecommerce.
        </p>

        <div className="mt-10 grid md:grid-cols-2 gap-4">
          {[
            "Responsive & modern UI",
            "Fast loading speed (Core Web Vitals)",
            "SEO-ready website structure",
            "Landing pages for leads",
            "Hosting + maintenance support",
          ].map((p, i) => (
            <div key={i} className="p-5 rounded-2xl border border-white/10 bg-white/5">
              ✅ {p}
            </div>
          ))}
        </div>

        <div className="mt-10 flex gap-3 flex-wrap">
          <Link to="/contact" className="px-7 py-3 rounded-2xl bg-orange-500 font-semibold">
            Get Website Quote
          </Link>
          <Link to="/services" className="px-7 py-3 rounded-2xl border border-white/10 bg-white/5">
            Back to Services
          </Link>
        </div>
      </div>
    </section>
  );
};

export default WebsiteDevelopmentBhopal;
