import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Heart, Phone, Calendar, Users, Landmark } from 'lucide-react';
import logo from "../../assets/logo/logo-title.png";

interface NavbarProps {
  onDonateClick?: () => void;
}

export default function Navbar({ onDonateClick }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About Us' },
    { path: '/initiatives', label: 'Our Initiatives' },
    { path: '/services', label: 'Services & Fiqh' },
    { path: '/donate', label: 'Donate & Sponsor' },
    { path: '/media', label: 'Media & News' },
    { path: '/contact', label: 'Contact Us' }
  ];

  const isHomePage = location.pathname === '/';
  
  const isLightNav = scrolled || isHomePage;

  const navbarBgClass = scrolled
    ? 'bg-white/95 backdrop-blur-md shadow-md border-b border-amber-100/50'
    : isHomePage
      ? 'bg-transparent border-b border-transparent'
      : 'bg-emerald-950/95 backdrop-blur-md border-b border-emerald-900/40';

  const handleLinkClick = () => {
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <nav
        id="main-nav"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-350 ${navbarBgClass}`}
      >
        {/* Top Bar */}
        <div 
          className={`bg-stone-950 text-stone-300 text-xs transition-all duration-300 overflow-hidden flex items-center ${
            scrolled ? 'h-0 opacity-0 border-b-0 border-transparent' : 'h-10 opacity-100 border-b border-stone-800/60'
          }`}
        >
          <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">
            {/* Left Side: Contact & Hijri Date */}
            <div className="flex items-center space-x-5">
              <a 
                href="tel:+13135550199" 
                className="flex items-center space-x-1.5 hover:text-amber-400 transition-colors"
                title="Call Shia Secretariat Helpline"
              >
                <Phone className="w-3.5 h-3.5 text-amber-400" />
                <span className="font-mono text-[11px] font-medium">Helpline: +1 (313) 555-0199</span>
              </a>
              <span className="hidden md:inline text-stone-800">|</span>
              <Link 
                to="/services" 
                onClick={handleLinkClick}
                className="hidden sm:flex items-center space-x-1.5 hover:text-emerald-400 transition-colors"
              >
                <Calendar className="w-3.5 h-3.5 text-emerald-400" />
                <span className="font-serif text-[11px]">21 Muharram 1448 Hijri</span>
              </Link>
            </div>

            {/* Right Side: Quick Action Links */}
            <div className="flex items-center space-x-5 text-[11px]">
              <Link 
                to="/contact" 
                onClick={handleLinkClick}
                className="flex items-center space-x-1.5 hover:text-amber-400 transition-colors font-medium"
              >
                <Users className="w-3.5 h-3.5 text-amber-400" />
                <span>Become a Volunteer</span>
              </Link>
              <span className="text-stone-800">|</span>
              <Link 
                to="/donate" 
                onClick={handleLinkClick}
                className="flex items-center space-x-1.5 hover:text-emerald-400 transition-colors font-medium"
              >
                <Landmark className="w-3.5 h-3.5 text-emerald-400" />
                <span>Bank Wire Details</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Main Navbar */}
        <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-300 ${scrolled ? 'py-1.5' : 'py-3.5'}`}>
          <div className="flex items-center justify-between h-16">
            {/* Logo - Image only */}
            <Link 
              id="brand-logo" 
              to="/"
              onClick={handleLinkClick}
              className="flex items-center cursor-pointer group"
            >
              <img 
                src={logo} 
                alt="Noor Al-Ma'soomeen - Sanctuary for Youth, Inc." 
                className="h-12 md:h-14 w-auto object-contain transition-transform group-hover:scale-105"
              />
            </Link>

            {/* Desktop Navigation */}
            <div id="desktop-menu" className="hidden lg:flex items-center space-x-1">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  id={`nav-link-${item.path === '/' ? 'home' : item.path.substring(1)}`}
                  to={item.path}
                  onClick={handleLinkClick}
                  className={`px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                    location.pathname === item.path
                      ? isLightNav
                        ? 'text-emerald-700 bg-emerald-50/70 font-semibold border-b-2 border-emerald-600 rounded-b-none'
                        : 'text-amber-300 bg-white/10 font-semibold border-b-2 border-amber-400 rounded-b-none'
                      : isLightNav
                        ? 'text-stone-600 hover:text-emerald-700 hover:bg-stone-50'
                        : 'text-stone-200 hover:text-amber-300 hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {/* Actions & CTA */}
            <div className="hidden sm:flex items-center space-x-3">
              <Link
                id="cta-donate-btn"
                to="/donate"
                onClick={handleLinkClick}
                className="flex items-center space-x-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white px-5 py-2.5 rounded-full font-semibold shadow-md shadow-amber-500/10 hover:shadow-lg hover:shadow-amber-500/20 active:scale-95 transition-all text-sm"
              >
                <Heart className="w-4 h-4 text-white fill-white animate-pulse" />
                <span>Donate Now</span>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="flex lg:hidden items-center space-x-2">
              <Link
                id="cta-donate-btn-mobile"
                to="/donate"
                onClick={handleLinkClick}
                className="sm:hidden flex items-center justify-center w-10 h-10 bg-amber-500 hover:bg-amber-600 text-white rounded-full shadow-md active:scale-95 transition-all"
              >
                <Heart className="w-5 h-5 fill-white" />
              </Link>
              <button
                id="mobile-menu-toggle"
                onClick={() => setIsOpen(!isOpen)}
                className={`p-2 rounded-lg transition-colors focus:outline-none ${
                  isLightNav
                    ? 'text-stone-600 hover:text-emerald-700 hover:bg-stone-100'
                    : 'text-stone-200 hover:text-amber-300 hover:bg-white/10'
                }`}
                aria-label="Toggle navigation menu"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Drawer */}
      <div
        id="mobile-drawer"
        className={`lg:hidden fixed inset-0 z-[60] transition-all duration-300 ${
          isOpen ? 'visible pointer-events-auto' : 'invisible pointer-events-none'
        }`}
      >
        {/* Backdrop */}
        <div 
          className={`fixed inset-0 bg-stone-950/60 backdrop-blur-xs transition-opacity duration-300 ${
            isOpen ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setIsOpen(false)}
        ></div>

        {/* Drawer Content */}
        <div 
          className={`fixed right-0 top-0 bottom-0 w-80 max-w-[85vw] bg-white shadow-2xl flex flex-col z-50 p-6 transition-transform duration-300 transform ${
            isOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between pb-5 border-b border-stone-100">
            <div className="flex items-center space-x-2">
              <span className="font-serif text-lg font-bold text-emerald-800 bg-amber-100 px-2.5 py-1 rounded">نور</span>
              <span className="font-serif font-semibold text-stone-950">Navigation</span>
            </div>
            <button
              id="close-mobile-drawer"
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-lg text-stone-400 hover:text-stone-600 hover:bg-stone-100 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Nav Items */}
          <div className="flex-1 py-5 overflow-y-auto space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                id={`mobile-nav-link-${item.path === '/' ? 'home' : item.path.substring(1)}`}
                to={item.path}
                onClick={handleLinkClick}
                className={`block text-left px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                  location.pathname === item.path
                    ? 'text-emerald-850 bg-emerald-50/70 font-semibold border-l-4 border-emerald-650'
                    : 'text-stone-650 hover:text-emerald-800 hover:bg-stone-50'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>

          {/* Auxiliary links (Helpline, Calendar, Volunteer, Bank) in Mobile Drawer */}
          <div className="pt-5 border-t border-stone-100 space-y-4">
            <div className="grid grid-cols-2 gap-2.5">
              <Link
                to="/contact"
                onClick={handleLinkClick}
                className="flex items-center justify-center space-x-1.5 p-2.5 bg-stone-50 hover:bg-emerald-50 text-stone-700 hover:text-emerald-800 rounded-xl transition text-[11px] font-semibold border border-stone-100"
              >
                <Users className="w-3.5 h-3.5 text-amber-500" />
                <span>Volunteer</span>
              </Link>
              <Link
                to="/donate"
                onClick={handleLinkClick}
                className="flex items-center justify-center space-x-1.5 p-2.5 bg-stone-50 hover:bg-emerald-50 text-stone-700 hover:text-emerald-800 rounded-xl transition text-[11px] font-semibold border border-stone-100"
              >
                <Landmark className="w-3.5 h-3.5 text-emerald-600" />
                <span>Bank Wire</span>
              </Link>
            </div>

            <Link
              id="mobile-drawer-donate-btn"
              to="/donate"
              onClick={handleLinkClick}
              className="w-full flex items-center justify-center space-x-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white py-3 rounded-xl font-bold shadow-md shadow-amber-500/10 active:scale-98 transition-all text-center text-sm"
            >
              <Heart className="w-4 h-4 fill-white" />
              <span>Donate Now</span>
            </Link>

            {/* Helpline and Hijri Date metadata */}
            <div className="pt-4 border-t border-stone-100/75 text-center space-y-1.5">
              <div className="flex items-center justify-center space-x-1.5 text-stone-500 text-[11px]">
                <Calendar className="w-3.5 h-3.5 text-emerald-650" />
                <span>21 Muharram 1448 Hijri</span>
              </div>
              <a 
                href="tel:+13135550199" 
                className="inline-flex items-center space-x-1.5 text-stone-650 hover:text-emerald-800 font-mono text-[10px] font-semibold py-1 px-3 bg-stone-100 rounded-full transition-colors"
              >
                <Phone className="w-3 h-3 text-emerald-650" />
                <span>Helpline: +1 (313) 555-0199</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}