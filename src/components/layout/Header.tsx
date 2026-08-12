import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { navigation } from '../../data/navigation';
import { business } from '../../data/business';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={twMerge(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent',
          isScrolled ? 'bg-surface/95 backdrop-blur-md border-border-subtle py-3' : 'bg-transparent py-5'
        )}
      >
        <div className="container-default flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <span className="font-heading font-bold text-xl md:text-2xl text-text-main tracking-tight uppercase">
              Automobile
              <span className="text-primary">.</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={twMerge(
                  'text-sm font-medium transition-colors hover:text-primary',
                  pathname === item.href ? 'text-primary' : 'text-text-secondary'
                )}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-4">
            <a href={`tel:${business.phone}`} className="flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors">
              <Phone size={16} />
              <span>Call Now</span>
            </a>
            <Link
              to="/contact"
              className="bg-primary hover:bg-primary-hover text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
            >
              Get a Free Estimate
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden p-2 text-text-main hover:text-primary transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-background pt-20 px-6 lg:hidden overflow-y-auto">
          <nav className="flex flex-col gap-6 py-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={twMerge(
                  'text-2xl font-heading font-medium transition-colors',
                  pathname === item.href ? 'text-primary' : 'text-text-main'
                )}
              >
                {item.name}
              </Link>
            ))}
            <div className="mt-8 flex flex-col gap-4">
              <a
                href={`tel:${business.phone}`}
                className="flex items-center justify-center gap-2 w-full bg-surface border border-border-subtle py-4 rounded-xl text-lg font-medium"
              >
                <Phone size={20} className="text-primary" />
                <span>Call {business.phone}</span>
              </a>
              <Link
                to="/contact"
                className="flex items-center justify-center w-full bg-primary py-4 rounded-xl text-lg font-medium text-white"
              >
                Get a Free Estimate
              </Link>
            </div>
          </nav>
        </div>
      )}
    </>
  );
};
