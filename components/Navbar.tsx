"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { NAV_LINKS, ON_SALE_LINKS } from "@/lib/constants";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isOnSaleOpen, setIsOnSaleOpen] = useState(false);
  const [isMobileOnSaleOpen, setIsMobileOnSaleOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const openedByHoverRef = useRef(false);
  const pathname = usePathname();
  const isOnSaleActive = ON_SALE_LINKS.some((item) => item.href === pathname);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrolled = window.scrollY > 50;
          setIsScrolled((prev) => (prev !== scrolled ? scrolled : prev));
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOnSaleOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOnSaleOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const isLight = true;

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-300 bg-white/95 backdrop-blur-md border-b border-black/5 ${isScrolled ? "shadow-md" : "shadow-sm"
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-32 h-14 transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/images/logo/new-logo-by-mala-constructions.png"
                alt="MALA Constructions"
                fill
                className={`object-contain object-left transition-all duration-300 ${isLight ? "brightness-0" : "brightness-0 invert"
                  }`}
              />
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.slice(0, 4).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 lg:px-2.5 xl:px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-300 relative group ${pathname === link.href
                  ? "text-gold"
                  : isLight
                    ? "text-charcoal/80 hover:text-gold"
                    : "text-warm-white/80 hover:text-gold"
                  }`}
              >
                {link.label}
                <span
                  className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-gold transition-all duration-300 ${pathname === link.href ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                />
              </Link>
            ))}

            {/* On Sale Dropdown */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => {
                if (!isOnSaleOpen) {
                  openedByHoverRef.current = true;
                  setIsOnSaleOpen(true);
                }
              }}
              onMouseLeave={() => {
                openedByHoverRef.current = false;
                setIsOnSaleOpen(false);
              }}
            >
              <button
                type="button"
                onClick={() => {
                  if (openedByHoverRef.current) {
                    openedByHoverRef.current = false;
                    setIsOnSaleOpen(true);
                    return;
                  }
                  setIsOnSaleOpen((prev) => !prev);
                }}
                aria-expanded={isOnSaleOpen}
                aria-haspopup="menu"
                className={`px-3 lg:px-2.5 xl:px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-300 relative group inline-flex items-center gap-1.5 cursor-pointer ${isOnSaleActive
                  ? "text-gold"
                  : isLight
                    ? "text-charcoal/80 hover:text-gold"
                    : "text-warm-white/80 hover:text-gold"
                  }`}
              >
                For Sale
                <svg
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${isOnSaleOpen ? "rotate-180" : ""
                    }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
                <span
                  className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-gold transition-all duration-300 ${isOnSaleActive || isOnSaleOpen
                    ? "w-full"
                    : "w-0 group-hover:w-full"
                    }`}
                />
              </button>

              <AnimatePresence>
                {isOnSaleOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.18 }}
                    role="menu"
                    className="absolute left-0 top-full pt-2 w-56 z-50"
                  >
                    <div className="rounded-xl bg-white border border-gold/25 shadow-xl py-2 overflow-hidden">
                      {ON_SALE_LINKS.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          role="menuitem"
                          onClick={() => setIsOnSaleOpen(false)}
                          className={`block px-4 py-2.5 text-sm font-medium transition-colors ${pathname === item.href
                            ? "text-gold-dark bg-warm-white font-semibold"
                            : "text-charcoal/85 hover:text-gold-dark hover:bg-warm-white"
                            }`}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {NAV_LINKS.slice(4).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 lg:px-2.5 xl:px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors duration-300 relative group ${pathname === link.href
                  ? "text-gold"
                  : isLight
                    ? "text-charcoal/80 hover:text-gold"
                    : "text-warm-white/80 hover:text-gold"
                  }`}
              >
                {link.label}
                <span
                  className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-gold transition-all duration-300 ${pathname === link.href ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                />
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <Link
            href="/contact"
            className="hidden lg:inline-flex items-center px-6 py-2.5 bg-gold text-charcoal text-sm font-semibold rounded hover:bg-gold-light transition-all duration-300 hover:shadow-lg hover:shadow-gold/20"
          >
            Contact Us
          </Link>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className={`lg:hidden p-2 transition-colors duration-300 ${isLight ? "text-charcoal" : "text-warm-white"
              }`}
            aria-label="Toggle menu"
          >
            <div className="w-6 h-5 relative flex flex-col justify-between">
              <span
                className={`w-full h-0.5 bg-current transition-all duration-300 ${isMobileOpen ? "rotate-45 translate-y-2" : ""
                  }`}
              />
              <span
                className={`w-full h-0.5 bg-current transition-all duration-300 ${isMobileOpen ? "opacity-0" : ""
                  }`}
              />
              <span
                className={`w-full h-0.5 bg-current transition-all duration-300 ${isMobileOpen ? "-rotate-45 -translate-y-2" : ""
                  }`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white/98 backdrop-blur-md border-t border-black/5 shadow-lg"
          >
            <div className="px-4 py-6 space-y-1">
              {NAV_LINKS.slice(0, 4).map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsMobileOpen(false)}
                    className={`block px-4 py-3 text-base font-medium rounded-lg transition-colors ${pathname === link.href
                      ? "text-gold bg-charcoal/5"
                      : "text-charcoal/80 hover:text-gold hover:bg-charcoal/5"
                      }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              {/* Mobile On Sale Dropdown */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 4 * 0.05 }}
              >
                <button
                  type="button"
                  onClick={() => setIsMobileOnSaleOpen((prev) => !prev)}
                  aria-expanded={isMobileOnSaleOpen}
                  className={`w-full flex items-center justify-between px-4 py-3 text-base font-medium rounded-lg transition-colors ${isOnSaleActive
                    ? "text-gold bg-charcoal/5"
                    : "text-charcoal/80 hover:text-gold hover:bg-charcoal/5"
                    }`}
                >
                  <span>For Sale</span>
                  <svg
                    className={`w-4 h-4 transition-transform duration-200 ${isMobileOnSaleOpen ? "rotate-180" : ""
                      }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
                  </svg>
                </button>
                <AnimatePresence>
                  {isMobileOnSaleOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden pl-4 mt-1 space-y-1"
                    >
                      {ON_SALE_LINKS.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setIsMobileOpen(false)}
                          className={`block px-4 py-2.5 text-sm font-medium rounded-lg transition-colors ${pathname === item.href
                            ? "text-gold bg-charcoal/5"
                            : "text-charcoal/75 hover:text-gold hover:bg-charcoal/5"
                            }`}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {NAV_LINKS.slice(4).map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: (5 + i) * 0.05 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsMobileOpen(false)}
                    className={`block px-4 py-3 text-base font-medium rounded-lg transition-colors ${pathname === link.href
                      ? "text-gold bg-charcoal/5"
                      : "text-charcoal/80 hover:text-gold hover:bg-charcoal/5"
                      }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: NAV_LINKS.length * 0.05 }}
                className="pt-4"
              >
                <Link
                  href="/contact"
                  className="block text-center px-6 py-3 bg-gold text-charcoal font-semibold rounded-lg hover:bg-gold-light transition-colors"
                >
                  Enquiry Now
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
