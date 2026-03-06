"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, ChevronRight } from "lucide-react";

const navLinks = [
  { label: "Početna", href: "#pocetna" },
  { label: "O nama", href: "#o-nama" },
  { label: "Proizvodi", href: "#proizvodi" },
  { label: "Galerija", href: "#galerija" },
  { label: "Kontakt", href: "#kontakt" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("Početna");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handleNavClick = (label: string, href: string) => {
    setActiveLink(label);
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "backdrop-blur-xl bg-white/80 border-b border-white/30 shadow-lg shadow-black/5"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <motion.a
              href="#pocetna"
              onClick={() => handleNavClick("Početna", "#pocetna")}
              className="flex flex-col leading-none group cursor-pointer"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <span
                className={`text-2xl font-black tracking-widest transition-colors duration-300 ${
                  scrolled ? "text-revolux-black" : "text-white"
                }`}
              >
                REVOLU
                <span className="text-revolux-blue">X</span>
              </span>
              <span
                className={`text-[9px] font-medium tracking-[0.3em] transition-colors duration-300 ${
                  scrolled ? "text-gray-400" : "text-white/50"
                }`}
              >
                FENSTER &amp; TÜREN
              </span>
            </motion.a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <motion.button
                  key={link.label}
                  onClick={() => handleNavClick(link.label, link.href)}
                  className={`relative px-4 py-2 text-sm font-medium transition-colors duration-300 rounded-lg ${
                    scrolled
                      ? "text-gray-700 hover:text-revolux-black"
                      : "text-white/80 hover:text-white"
                  }`}
                  whileHover={{ y: -1 }}
                  transition={{ duration: 0.2 }}
                >
                  {link.label}
                  {activeLink === link.label && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute bottom-0.5 left-4 right-4 h-0.5 bg-revolux-blue rounded-full"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span
                    className={`absolute inset-0 rounded-lg opacity-0 hover:opacity-100 transition-opacity duration-200 ${
                      scrolled ? "bg-gray-100" : "bg-white/10"
                    }`}
                  />
                </motion.button>
              ))}
            </nav>

            {/* CTA Button + Mobile Menu Toggle */}
            <div className="flex items-center gap-3">
              {/* Phone number (desktop) */}
              <a
                href="tel:+38735000000"
                className={`hidden xl:flex items-center gap-2 text-sm font-medium transition-colors duration-300 ${
                  scrolled ? "text-gray-500 hover:text-revolux-blue" : "text-white/60 hover:text-white"
                }`}
              >
                <Phone size={14} />
                <span>+387 35 000 000</span>
              </a>

              {/* CTA Button */}
              <motion.a
                href="#kontakt"
                onClick={() => handleNavClick("Kontakt", "#kontakt")}
                className="hidden lg:flex items-center gap-2 px-5 py-2.5 bg-revolux-blue text-white text-sm font-semibold rounded-xl transition-all duration-300 hover:bg-revolux-blue-light"
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 0 20px rgba(12, 51, 124, 0.5), 0 8px 25px rgba(12, 51, 124, 0.3)",
                }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.2 }}
              >
                Zatraži Ponudu
                <ChevronRight size={14} />
              </motion.a>

              {/* Mobile Menu Button */}
              <motion.button
                onClick={() => setMenuOpen(!menuOpen)}
                className={`lg:hidden p-2.5 rounded-xl transition-colors duration-300 ${
                  scrolled ? "text-revolux-black hover:bg-gray-100" : "text-white hover:bg-white/10"
                }`}
                whileTap={{ scale: 0.9 }}
              >
                <AnimatePresence mode="wait" initial={false}>
                  {menuOpen ? (
                    <motion.div
                      key="close"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: 90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <X size={22} />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="menu"
                      initial={{ rotate: 90, opacity: 0 }}
                      animate={{ rotate: 0, opacity: 1 }}
                      exit={{ rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Menu size={22} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
              onClick={() => setMenuOpen(false)}
            />

            {/* Slide-in panel */}
            <motion.div
              initial={{ x: "100%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "100%", opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-0 right-0 bottom-0 z-50 w-[300px] bg-white shadow-2xl flex flex-col lg:hidden"
            >
              {/* Panel Header */}
              <div className="flex items-center justify-between px-6 h-20 border-b border-gray-100">
                <div className="flex flex-col leading-none">
                  <span className="text-xl font-black tracking-widest text-revolux-black">
                    REVOLU<span className="text-revolux-blue">X</span>
                  </span>
                  <span className="text-[8px] font-medium tracking-[0.3em] text-gray-400">
                    FENSTER &amp; TÜREN
                  </span>
                </div>
                <button
                  onClick={() => setMenuOpen(false)}
                  className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Nav Links */}
              <nav className="flex-1 px-6 py-8 flex flex-col gap-1">
                {navLinks.map((link, i) => (
                  <motion.button
                    key={link.label}
                    initial={{ x: 30, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{
                      delay: 0.05 + i * 0.07,
                      duration: 0.4,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    onClick={() => handleNavClick(link.label, link.href)}
                    className={`flex items-center justify-between px-4 py-3.5 rounded-xl text-base font-medium transition-all duration-200 group ${
                      activeLink === link.label
                        ? "bg-revolux-blue text-white"
                        : "text-gray-700 hover:bg-gray-50 hover:text-revolux-blue"
                    }`}
                  >
                    {link.label}
                    <ChevronRight
                      size={16}
                      className={`transition-transform duration-200 group-hover:translate-x-1 ${
                        activeLink === link.label ? "opacity-100" : "opacity-40"
                      }`}
                    />
                  </motion.button>
                ))}
              </nav>

              {/* Mobile CTA */}
              <div className="px-6 pb-8 space-y-3">
                <motion.a
                  href="tel:+38735000000"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4, duration: 0.4 }}
                  className="flex items-center justify-center gap-2 w-full px-5 py-3 border-2 border-revolux-blue text-revolux-blue rounded-xl text-sm font-semibold hover:bg-revolux-blue hover:text-white transition-all duration-300"
                >
                  <Phone size={16} />
                  Pozovite nas
                </motion.a>
                <motion.a
                  href="#kontakt"
                  onClick={() => handleNavClick("Kontakt", "#kontakt")}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5, duration: 0.4 }}
                  className="flex items-center justify-center gap-2 w-full px-5 py-3 bg-revolux-blue text-white rounded-xl text-sm font-semibold hover:bg-revolux-blue-light transition-all duration-300"
                >
                  Zatraži Ponudu
                  <ChevronRight size={16} />
                </motion.a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
