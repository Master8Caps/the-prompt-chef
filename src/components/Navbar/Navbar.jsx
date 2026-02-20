import { useState, useEffect } from 'react';
import { ChefHat, Menu, X } from '../../assets/icons';
import { navLinks } from '../../data/navigation';
import { useSmoothScroll } from '../../hooks/useSmoothScroll';
import { classNames } from '../../utils/classNames';
import styles from './Navbar.module.css';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrollTo = useSmoothScroll();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const handleNavClick = (sectionId) => {
    scrollTo(sectionId);
    setMobileOpen(false);
  };

  return (
    <>
      <nav className={classNames(styles.navbar, scrolled && styles.scrolled)}>
        <div className={styles.container}>
          <button
            className={styles.logo}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll to top"
          >
            <span className={styles.logoIcon}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                <path d="M12 2C9.5 2 7.3 3.2 6.2 5.1 5.1 4.6 3.8 5 3 6c-.9 1.1-.8 2.7.1 3.7.5.5.6 1.1.4 1.8-.2.5-.3 1-.3 1.5 0 1.2.6 2.2 1.5 2.8.2.1.3.3.3.5V18h14v-1.7c0-.2.1-.4.3-.5.9-.6 1.5-1.6 1.5-2.8 0-.5-.1-1-.3-1.5-.2-.7-.1-1.3.4-1.8.9-1 1-2.6.1-3.7-.8-1-2.1-1.4-3.2-.9C15.7 3.2 14.5 2 12 2z"/>
                <rect x="5" y="18" width="14" height="2" rx="1"/>
                <rect x="6" y="20.5" width="12" height="1.5" rx=".75" opacity="0.6"/>
              </svg>
            </span>
            <span className={styles.logoText}>
              The Prompt <span className={styles.logoChef}>Chef</span>
            </span>
          </button>

          <div className={styles.links}>
            {navLinks.map((link) => (
              <button
                key={link.sectionId}
                className={styles.link}
                onClick={() => handleNavClick(link.sectionId)}
              >
                {link.label}
              </button>
            ))}
            <button
              className={styles.ctaLink}
              onClick={() => handleNavClick('close-cta')}
            >
              Get the Cookbook
            </button>
          </div>

          <button
            className={styles.hamburger}
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={22} />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={classNames(styles.mobileOverlay, mobileOpen && styles.open)}
        onClick={() => setMobileOpen(false)}
      />
      <div className={classNames(styles.mobileMenu, mobileOpen && styles.open)}>
        <div className={styles.mobileHeader}>
          <button
            className={styles.closeBtn}
            onClick={() => setMobileOpen(false)}
            aria-label="Close menu"
          >
            <X size={22} />
          </button>
        </div>
        {navLinks.map((link) => (
          <button
            key={link.sectionId}
            className={styles.mobileLink}
            onClick={() => handleNavClick(link.sectionId)}
          >
            {link.label}
          </button>
        ))}
        <button
          className={styles.mobileCta}
          onClick={() => handleNavClick('close-cta')}
        >
          Get the Cookbook
        </button>
      </div>
    </>
  );
}
