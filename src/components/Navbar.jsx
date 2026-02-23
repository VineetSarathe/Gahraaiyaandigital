import React, { useEffect, useRef, useState } from 'react'
import { NavLink } from 'react-router-dom'
import gsap from 'gsap'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  const logoRef = useRef(null)
  const textRef = useRef([])

  useEffect(() => {
    gsap.from(logoRef.current, {
      scale: 0,
      rotate: -180,
      duration: 1,
      ease: 'back.out(1.7)',
    })

    gsap.from(textRef.current, {
      y: 30,
      opacity: 0,
      stagger: 0.05,
      duration: 0.6,
      ease: 'power3.out',
      delay: 0.4,
    })
  }, [])

  const linkClass = ({ isActive }) =>
    isActive
      ? 'text-orange-500 font-medium'
      : 'text-[#1f2937] hover:text-orange-500 transition-all duration-200 font-normal'

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/services', label: 'Services' },
    { path: '/about', label: 'About' },
    { path: '/blog', label: 'Blog' },
    { path: '/contact', label: 'Contact' },
  ]

  const brandText = 'GAHRAAIYAN DIGITAL'.split('')

  return (
    <nav
      className="
        fixed top-2 left-4 right-4 z-50
        bg-[#fff7ed]/90 backdrop-blur-md
        border border-orange-200
        rounded-2xl
        font-[Montserrat]
        shadow-[0_6px_16px_rgba(249,115,22,0.22),0_22px_45px_rgba(249,115,22,0.32),inset_0_1px_0_rgba(255,255,255,0.65)]
        transform transition-all duration-300
        hover:-translate-y-[2px]
        hover:shadow-[0_10px_25px_rgba(249,115,22,0.32),0_35px_70px_rgba(249,115,22,0.42),inset_0_1px_0_rgba(255,255,255,0.75)]
      "
    >
      <div className="max-w-7xl mx-auto sm:px-[1px] md:px-[16px] pr-2">
        <div className="flex items-center h-[52px] justify-start md:justify-between">

          {/* LOGO + BRAND */}
          <NavLink
            to="/"
            className="flex items-center md:gap-[1px] origin-left whitespace-nowrap"
          >
            <img
              ref={logoRef}
              src="/logo.png"
              alt="Gahraaiyan Digital"
              className="h-[42px] w-[42px] object-contain transition-transform duration-300 hover:scale-105"
            />

            <div className="brand-bold-fix flex leading-[1] tracking-[0.00em] md:tracking-[0.06em] text-[17px] sm:text-[19px] lg:text-[20px] font-['Impact'] font-medium drop-shadow-[0_1px_0_rgba(0,0,0,0.12)]">
              {brandText.map((char, i) => (
                <span
                  key={i}
                  ref={(el) => (textRef.current[i] = el)}
                  className={
                    char === ' '
                      ? 'mx-[4px] md:mx-[1px]'
                      : i < 10
                      ? 'text-orange-500'
                      : 'text-[#7c2d12]'
                  }
                >
                  {char}
                </span>
              ))}
            </div>
          </NavLink>

          {/* DESKTOP MENU */}
          <div className="hidden md:flex items-center gap-[28px] text-[14px] font-normal tracking-wide">
            {navLinks.map(({ path, label }) => (
              <NavLink key={path} to={path} className={linkClass}>
                {label}
              </NavLink>
            ))}
          </div>

          {/* MOBILE TOGGLE */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-[#7c2d12] ml-auto"
          >
            <svg
              className="w-[22px] h-[22px]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>

        {/* MOBILE MENU */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="mt-[8px] rounded-xl bg-orange-50 shadow-md flex flex-col gap-[4px] p-[8px] font-['Impact'] tracking-wide">
            {navLinks.map(({ path, label }) => (
              <NavLink
                key={path}
                to={path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `px-[14px] py-[8px] rounded-lg text-[14px] ${
                    isActive
                      ? 'bg-orange-100 text-orange-500 font-semibold'
                      : 'text-gray-700 hover:bg-orange-100 hover:text-orange-500'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
