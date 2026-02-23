import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { FaInstagram, FaLinkedinIn } from "react-icons/fa"
import { FaXTwitter } from "react-icons/fa6"

const Footer = () => {
  const [activeLink, setActiveLink] = useState(null)

  const handleMobileTap = (id) => {
    setActiveLink(activeLink === id ? null : id)
  }

  return (
    <footer className="bg-[#1a1a1a] text-[#e0e0e0] border-t border-[#f16319]/20">

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-10 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand */}
          <div className="space-y-5">
            <div>
              <h3 className="text-xl font-bold text-white mb-2">GAHRAAIYAN DIGITAL</h3>
              <p className="text-xs tracking-widest text-[#b0b0b0]">DIGITAL MARKETING AGENCY</p>
            </div>

            <p className="text-[#b0b0b0] text-sm leading-relaxed">
              We transform brands through innovative digital solutions. Web design, development, branding & marketing.
            </p>

            {/* Socials */}
            <div className="flex gap-4 pt-3">
              {[
                { href: 'https://www.instagram.com/gahraaiyan.digital', icon: <FaInstagram /> },
                { href: 'https://x.com/gahraaiyand', icon: <FaXTwitter /> },
                { href: 'https://www.linkedin.com/company/gahraaiyan-digital/', icon: <FaLinkedinIn /> },
              ].map((s, i) => (
                <a
                  key={i}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="w-9 h-9 rounded-full bg-[#262626] border border-[#f16319]/30
                             flex items-center justify-center text-[#f16319]
                             hover:bg-[#f16319] hover:text-white hover:border-[#f16319]
                             transition-all duration-300"
                >
                  <span className="text-lg">{s.icon}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-5 pb-2 border-b border-[#f16319]/30">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {['Home', 'About Us', 'Services', 'Contact'].map((label, i) => (
                <li key={i}>
                  <Link
                    to={['/', '/about', '/services', '/contact'][i]}
                    onClick={() => handleMobileTap(`quick-${i}`)}
                    className={`text-[#b0b0b0] 
                      hover:text-[#f16319]
                      ${activeLink === `quick-${i}` ? 'text-[#f16319]' : ''}
                      transition-colors duration-200 text-sm`}
                  >
                    → {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold text-lg mb-5 pb-2 border-b border-[#f16319]/30">
              Services
            </h4>
            <ul className="space-y-3 text-sm text-[#b0b0b0]">
              <li>
                <Link
                  to="/services?category=digital"
                  className="hover:text-[#f16319] transition"
                >
                  → DIGITAL MARKETING
                </Link>
              </li>

              <li>
                <Link
                  to="/services?category=branding"
                  className="hover:text-[#f16319] transition"
                >
                  → BRANDING & CREATIVE
                </Link>
              </li>

              <li>
                <Link
                  to="/services?category=production"
                  className="hover:text-[#f16319] transition"
                >
                  → MEDIA & EVENT PRODUCTIONS
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold text-lg mb-5 pb-2 border-b border-[#f16319]/30">
              Contact
            </h4>
            <ul className="space-y-4 text-sm">
              <li>
                <p className="text-[#f16319] font-semibold mb-1">Email</p>
                <a
                  href="mailto:contact@gahraaiyan.com"
                  className="text-[#b0b0b0] hover:text-[#f16319]"
                >
                  contact@gahraaiyan.com
                </a>
              </li>

              <li>
                <p className="text-[#f16319] font-semibold mb-1">Phone</p>
                <a
                  href="tel:+919243283027"
                  className="text-[#b0b0b0] hover:text-[#f16319]"
                >
                  +91 92432 83027
                </a>
              </li>

              <li>
                <p className="text-[#f16319] font-semibold mb-1">Location</p>
                <p className="text-[#b0b0b0]">Bhopal, India</p>
              </li>
            </ul>
          </div>

        </div>

        <div className="h-px bg-linear-to-r from-transparent via-[#f16319]/30 to-transparent my-10" />
      </div>

      {/* Bottom Bar */}
      <div className="bg-[#0f0f0f] border-t border-[#f16319]/10">
        <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm">

          <p className="text-[#b0b0b0]">
            © {new Date().getFullYear()} GAHRAAIYAN DIGITAL. All rights reserved.
          </p>

          <div className="flex gap-6 text-xs">
            <Link
              to="/privacy"
              className="text-[#b0b0b0] hover:text-[#f16319] transition-colors duration-200"
            >
              Privacy Policy
            </Link>
          </div>

        </div>
      </div>

    </footer>
  )
}

export default Footer