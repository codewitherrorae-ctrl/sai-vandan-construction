import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, Menu, Phone, X } from 'lucide-react';
import { useSiteData } from '../context/SiteDataContext';
import { sanitizePhoneForDial } from '../utils/formatters';

export const Navbar: React.FC = () => {
  const { business, services } = useSiteData();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'services' | 'packages' | null>(null);

  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  const solidHeader = scrolled || !isHome || mobileOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
        solidHeader
          ? 'bg-[#0B0D0F]/95 backdrop-blur-md border-b border-[#C9A45C]/20'
          : 'bg-gradient-to-b from-[#0B0D0F]/85 via-[#0B0D0F]/45 to-transparent'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-16 lg:h-20 flex items-center justify-between gap-6">
        {/* Brand Logo Zone */}
        <Link
          to="/"
          className="flex items-center shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A45C]"
          aria-label={business.companyName}
        >
          <img
            src={business.logoUrl}
            alt={`${business.companyName} Logo`}
            referrerPolicy="no-referrer"
            className="h-11 lg:h-14 w-auto object-contain"
          />
        </Link>

        {/* Desktop Navigation Links */}
        <nav
          aria-label="Main Navigation"
          className="hidden xl:flex items-center gap-6 text-[13.5px] font-medium tracking-wide text-[#F8F6F0]/90"
        >
          <Link
            to="/"
            className={`whitespace-nowrap shrink-0 hover:text-[#C9A45C] transition-colors ${
              location.pathname === '/' ? 'text-[#C9A45C]' : ''
            }`}
          >
            Home
          </Link>

          <Link
            to="/about"
            className={`whitespace-nowrap shrink-0 hover:text-[#C9A45C] transition-colors ${
              location.pathname === '/about' ? 'text-[#C9A45C]' : ''
            }`}
          >
            About Us
          </Link>

          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('services')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() =>
                setOpenDropdown(openDropdown === 'services' ? null : 'services')
              }
              aria-expanded={openDropdown === 'services'}
              className={`flex items-center gap-1 whitespace-nowrap shrink-0 hover:text-[#C9A45C] transition-colors cursor-pointer ${
                location.pathname.startsWith('/services') ? 'text-[#C9A45C]' : ''
              }`}
            >
              <span>Our Services</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>

            {openDropdown === 'services' && (
              <div className="absolute left-0 top-full pt-3 w-64 z-50">
                <div className="bg-[#181A1D] border border-[#C9A45C]/25 shadow-2xl py-2">
                  {services.map((svc) => (
                    <Link
                      key={svc.id}
                      to={`/services/${svc.slug}`}
                      className="block px-4 py-2.5 text-sm text-[#F8F6F0]/90 hover:bg-[#0B0D0F] hover:text-[#C9A45C] transition-colors"
                    >
                      {svc.title}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            to="/materials"
            className={`whitespace-nowrap shrink-0 hover:text-[#C9A45C] transition-colors ${
              location.pathname.startsWith('/materials') ? 'text-[#C9A45C]' : ''
            }`}
          >
            Our Materials
          </Link>

          {/* Packages & Calculator Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenDropdown('packages')}
            onMouseLeave={() => setOpenDropdown(null)}
          >
            <button
              type="button"
              onClick={() =>
                setOpenDropdown(openDropdown === 'packages' ? null : 'packages')
              }
              aria-expanded={openDropdown === 'packages'}
              className={`flex items-center gap-1 whitespace-nowrap shrink-0 hover:text-[#C9A45C] transition-colors cursor-pointer ${
                location.pathname === '/packages' ? 'text-[#C9A45C]' : ''
              }`}
            >
              <span>Packages & Pricing</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>

            {openDropdown === 'packages' && (
              <div className="absolute left-0 top-full pt-3 w-60 z-50">
                <div className="bg-[#181A1D] border border-[#C9A45C]/25 shadow-2xl py-2">
                  <Link
                    to="/packages"
                    className="block px-4 py-2.5 text-sm text-[#F8F6F0]/90 hover:bg-[#0B0D0F] hover:text-[#C9A45C] transition-colors"
                  >
                    Construction Packages
                  </Link>
                  <Link
                    to="/materials#price-list"
                    className="block px-4 py-2.5 text-sm text-[#F8F6F0]/90 hover:bg-[#0B0D0F] hover:text-[#C9A45C] transition-colors"
                  >
                    Live Material Price List
                  </Link>
                </div>
              </div>
            )}
          </div>

          <Link
            to="/projects"
            className={`whitespace-nowrap shrink-0 hover:text-[#C9A45C] transition-colors ${
              location.pathname.startsWith('/projects') ? 'text-[#C9A45C]' : ''
            }`}
          >
            Portfolio
          </Link>

          <Link
            to="/contact"
            className={`whitespace-nowrap shrink-0 hover:text-[#C9A45C] transition-colors ${
              location.pathname === '/contact' ? 'text-[#C9A45C]' : ''
            }`}
          >
            Contact Us
          </Link>
        </nav>

        {/* Primary CTA Zone */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/contact"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 bg-[#C9A45C] text-[#0B0D0F] text-xs font-semibold tracking-wider uppercase hover:bg-[#d8b673] transition-colors whitespace-nowrap shrink-0"
          >
            Get a Free Quote
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="xl:hidden p-2.5 text-[#F8F6F0] hover:text-[#C9A45C] border border-white/15 bg-[#181A1D]/70 cursor-pointer"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile & Tablet Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="xl:hidden bg-[#0B0D0F] border-t border-[#C9A45C]/20 max-h-[82vh] overflow-y-auto"
          >
            <div className="px-5 py-6 space-y-4">
              <div className="grid grid-cols-1 gap-1 border-b border-white/10 pb-4">
                <Link to="/" className="py-2.5 text-base font-medium text-[#F8F6F0] hover:text-[#C9A45C]">
                  Home
                </Link>
                <Link to="/about" className="py-2.5 text-base font-medium text-[#F8F6F0] hover:text-[#C9A45C]">
                  About Us
                </Link>
                <Link to="/materials" className="py-2.5 text-base font-medium text-[#F8F6F0] hover:text-[#C9A45C]">
                  Our Materials & Price List
                </Link>
                <Link to="/packages" className="py-2.5 text-base font-medium text-[#F8F6F0] hover:text-[#C9A45C]">
                  Packages & Pricing
                </Link>
                <Link to="/projects" className="py-2.5 text-base font-medium text-[#F8F6F0] hover:text-[#C9A45C]">
                  Project Portfolio
                </Link>
                <Link to="/contact" className="py-2.5 text-base font-medium text-[#F8F6F0] hover:text-[#C9A45C]">
                  Contact Us
                </Link>
              </div>

              <div className="border-b border-white/10 pb-4">
                <p className="text-xs tracking-[0.18em] uppercase text-[#C9A45C] mb-2">
                  Our Services
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                  {services.map((svc) => (
                    <Link
                      key={svc.id}
                      to={`/services/${svc.slug}`}
                      className="py-2 text-sm text-[#A1A1AA] hover:text-[#F8F6F0]"
                    >
                      {svc.title}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <Link
                  to="/contact"
                  className="flex-1 text-center py-3 px-4 bg-[#C9A45C] text-[#0B0D0F] text-sm font-semibold"
                >
                  Get a Free Quote
                </Link>
                <a
                  href={`tel:${sanitizePhoneForDial(business.contactPhone)}`}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 border border-[#C9A45C]/50 text-[#F8F6F0] text-sm font-medium"
                >
                  <Phone className="w-4 h-4 text-[#C9A45C]" />
                  <span>{business.contactPhone}</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
