import { useState, useEffect, useCallback, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, BookOpen, Lock, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { useAuthGate } from '@/hooks/useAuthGate';
import GlobalSearch from './GlobalSearch';
import EconNexusLogo from './EconNexusLogo';
import UserProfileDropdown from './UserProfileDropdown';
import { Button } from '@/components/ui/button';

interface NavLink {
  label: string;
  href?: string;
  scrollTo?: string;
  icon?: React.ComponentType<{ className?: string }>;
}

const protectedNavLinks: NavLink[] = [
  { label: 'Notes', href: '/notes', icon: BookOpen },
];

const publicNavLinks: NavLink[] = [
  { label: 'Reviews', href: '/reviews', icon: Star },
];

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, requireAuth } = useAuthGate();
  const pendingSectionRef = useRef<string | null>(null);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onEscape);
    return () => window.removeEventListener('keydown', onEscape);
  }, [isMobileMenuOpen]);

  const executeSectionScroll = useCallback((sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (!element) return false;

    const offsetPosition = element.getBoundingClientRect().top + window.pageYOffset - 80;
    window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    window.setTimeout(() => {
      element.classList.add('section-highlight');
      const firstCard = document.querySelector('[data-first-chapter="true"]');
      firstCard?.classList.add('glassmorphism-highlight');
      window.setTimeout(() => firstCard?.classList.remove('glassmorphism-highlight'), 2000);
      window.setTimeout(() => element.classList.remove('section-highlight'), 2000);
    }, 500);
    return true;
  }, []);

  useEffect(() => {
    if (location.pathname !== '/' || !pendingSectionRef.current) return;
    let attempts = 0;
    let frame = 0;
    const attemptScroll = () => {
      const sectionId = pendingSectionRef.current;
      if (!sectionId) return;
      if (executeSectionScroll(sectionId)) {
        pendingSectionRef.current = null;
        return;
      }
      attempts += 1;
      if (attempts < 60) frame = window.requestAnimationFrame(attemptScroll);
      else pendingSectionRef.current = null;
    };
    frame = window.requestAnimationFrame(attemptScroll);
    return () => window.cancelAnimationFrame(frame);
  }, [executeSectionScroll, location.pathname]);

  const scrollToSection = useCallback((sectionId: string, closeMobileMenu = false) => {
    if (closeMobileMenu) setIsMobileMenuOpen(false);
    if (location.pathname === '/') {
      executeSectionScroll(sectionId);
      return;
    }
    pendingSectionRef.current = sectionId;
    navigate('/');
  }, [executeSectionScroll, location.pathname, navigate]);

  return (
    <header className="sticky top-0 left-0 right-0 z-[9999] pointer-events-auto bg-[rgba(0,30,60,0.9)] backdrop-blur-xl border-b border-[rgba(58,141,255,0.1)] shadow-lg shadow-black/20 py-1">
      <div className="w-[95%] max-w-[1200px] mx-auto px-4 lg:px-6">
        <div className="flex items-center justify-between h-14 lg:h-16">
          {/* Logo */}
          <div className="sm:hidden">
            <EconNexusLogo size="sm" showText={false} useImage={true} />
          </div>
          <div className="hidden sm:block">
            <EconNexusLogo size="sm" showText={false} useImage={true} />
          </div>

          {/* Desktop Navigation */}
           <nav className="hidden xl:flex items-center gap-5">
            {protectedNavLinks.map((link) => (
              <button
                key={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  if (isAuthenticated) {
                    navigate(link.href!);
                  } else {
                    requireAuth(() => navigate(link.href!));
                  }
                }}
                className={cn(
                  "relative flex items-center gap-2 text-sm font-medium transition-all duration-150 group pointer-events-auto nav-instant-click bg-transparent border-none cursor-pointer",
                  "active:scale-95 active:shadow-[0_0_12px_rgba(0,242,255,0.4)]",
                  location.pathname === link.href
                    ? "text-neon-cyan drop-shadow-[0_0_8px_rgba(0,242,255,0.5)]"
                    : "text-silver hover:text-neon-cyan hover:translate-x-0.5"
                )}
                style={{ willChange: 'transform', transform: 'translate3d(0,0,0)' }}
              >
                {link.icon && <link.icon className="w-4 h-4 transition-colors" />}
                {link.label}
                {!isAuthenticated && <Lock className="w-3 h-3 text-muted-foreground" />}
                {location.pathname === link.href && (
                  <motion.div
                    layoutId="activeNav"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-neon-cyan to-primary"
                  />
                )}
              </button>
            ))}
            {publicNavLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => navigate(link.href!)}
                className={cn(
                  "relative flex items-center gap-2 text-sm font-medium transition-all duration-150 group pointer-events-auto nav-instant-click bg-transparent border-none cursor-pointer",
                  "active:scale-95 active:shadow-[0_0_12px_rgba(0,242,255,0.4)]",
                  location.pathname === link.href
                    ? "text-neon-cyan drop-shadow-[0_0_8px_rgba(0,242,255,0.5)]"
                    : "text-silver hover:text-neon-cyan hover:translate-x-0.5"
                )}
                style={{ willChange: 'transform', transform: 'translate3d(0,0,0)' }}
              >
                {link.icon && <link.icon className="w-4 h-4 transition-colors" />}
                {link.label}
                {location.pathname === link.href && (
                  <motion.div
                    layoutId="activeNavPublic"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-neon-cyan to-primary"
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Integrated Search Bar */}
           <div className="hidden md:block min-w-0 flex-1 max-w-xs xl:max-w-sm mx-4">
            <GlobalSearch compact />
          </div>

          {/* User Profile & Mobile Menu */}
          <div className="flex items-center gap-2">
            <UserProfileDropdown />
             <Button
               type="button" variant="ghost" size="icon"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
               className="xl:hidden shrink-0 text-silver hover:text-silver-bright"
               aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
             </Button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
             className="xl:hidden max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain bg-navy-deep/95 backdrop-blur-xl border-b border-silver/10"
          >
            <div className="px-6 py-4 space-y-2">
              {protectedNavLinks.map((link) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      if (isAuthenticated) {
                        navigate(link.href!);
                      } else {
                        requireAuth(() => navigate(link.href!));
                      }
                    }}
                    className="flex items-center gap-3 py-3 px-4 rounded-lg text-white hover:text-neon-cyan hover:bg-neon-cyan/5 hover:translate-x-1 transition-all duration-150 group nav-instant-click w-full text-left bg-transparent border-none cursor-pointer"
                  >
                    {link.icon && (
                      <link.icon className="w-5 h-5 text-silver group-hover:text-neon-cyan transition-colors" />
                    )}
                    <span className="font-medium tracking-wide">{link.label}</span>
                    {!isAuthenticated && (
                      <Lock className="w-3.5 h-3.5 text-muted-foreground ml-auto" />
                    )}
                  </button>
                </motion.div>
              ))}
              {publicNavLinks.map((link) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <button
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      navigate(link.href!);
                    }}
                    className="flex items-center gap-3 py-3 px-4 rounded-lg text-white hover:text-neon-cyan hover:bg-neon-cyan/5 hover:translate-x-1 transition-all duration-150 group nav-instant-click w-full text-left bg-transparent border-none cursor-pointer"
                  >
                    {link.icon && (
                      <link.icon className="w-5 h-5 text-silver group-hover:text-neon-cyan transition-colors" />
                    )}
                    <span className="font-medium tracking-wide">{link.label}</span>
                  </button>
                </motion.div>
              ))}
              <div className="pt-3">
                <GlobalSearch compact />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
