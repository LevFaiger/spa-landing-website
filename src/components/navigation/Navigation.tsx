/**
 * @fileoverview Navigation component for the website
 * @module components/navigation/Navigation
 */

'use client';

import { ReactElement, useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useTranslation } from '@/hooks/useTranslation';

/**
 * Navigation component with responsive design and active states
 */
export function Navigation(): ReactElement {
  const pathname = usePathname();
  const { t, locale } = useTranslation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const getLocalizedHref = (href: string, targetLocale?: string) => {
    const currentLocale = targetLocale || locale;
    return currentLocale === 'ru' ? href : `/${currentLocale}${href}`;
  };

  const navigationItems = [
    { href: '#home', label: t('navigation.home') },
    { href: '#about', label: t('navigation.about') },
    { href: '#services', label: t('navigation.services') },
    { href: '#contact', label: t('navigation.contact') },
  ];

  // Active section detection
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-80px 0px -50% 0px',
        threshold: 0
      }
    );

    const sections = ['home', 'about', 'services', 'contact'];
    sections.forEach((sectionId) => {
      const element = document.getElementById(sectionId);
      if (element) {
        observer.observe(element);
      }
    });

    return () => observer.disconnect();
  }, []);

  const switchLanguage = (newLocale: string) => {
    // Remove current locale prefix and add new one
    let newPath = pathname;
    if (pathname.startsWith('/en')) {
      newPath = pathname.substring(3) || '/';
    }
    const targetPath = newLocale === 'ru' ? newPath : `/${newLocale}${newPath}`;
    window.location.href = targetPath;
  };

  const handleSmoothScroll = (href: string) => {
    const targetId = href.substring(1); // Remove #
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false); // Close mobile menu on navigation
  };

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white shadow-sm px-4 py-4 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href={getLocalizedHref('/')} className="text-2xl font-bold text-brand-primary">
          {t('hero.name')}
        </Link>
        
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">
          {navigationItems.map((item) => (
            <button
              key={item.href}
              onClick={() => handleSmoothScroll(item.href)}
              className={cn(
                'font-medium transition-colors',
                activeSection === item.href.substring(1)
                  ? 'text-brand-primary'
                  : 'text-text-secondary hover:text-brand-primary'
              )}
            >
              {item.label}
            </button>
          ))}
          
          {/* Language Switcher */}
          <div className="flex items-center gap-2 ml-4 pl-4 border-l border-gray-200">
            <button
              onClick={() => switchLanguage('ru')}
              className={cn(
                'px-2 py-1 text-sm font-medium rounded transition-colors',
                locale === 'ru'
                  ? 'bg-brand-primary text-white'
                  : 'text-text-secondary hover:text-brand-primary hover:bg-gray-100'
              )}
            >
              RU
            </button>
            <button
              onClick={() => switchLanguage('en')}
              className={cn(
                'px-2 py-1 text-sm font-medium rounded transition-colors',
                locale === 'en'
                  ? 'bg-brand-primary text-white'
                  : 'text-text-secondary hover:text-brand-primary hover:bg-gray-100'
              )}
            >
              EN
            </button>
          </div>
        </div>

        {/* Mobile Language Switcher + Navigation Button */}
        <div className="md:hidden flex items-center gap-3">
          {/* Mobile Language Switcher - Always visible */}
          <div className="flex items-center gap-1">
            <button
              onClick={() => switchLanguage('ru')}
              className={cn(
                'px-2 py-1 text-xs font-medium rounded transition-colors',
                locale === 'ru'
                  ? 'bg-brand-primary text-white'
                  : 'text-text-secondary hover:text-brand-primary hover:bg-gray-100'
              )}
            >
              RU
            </button>
            <button
              onClick={() => switchLanguage('en')}
              className={cn(
                'px-2 py-1 text-xs font-medium rounded transition-colors',
                locale === 'en'
                  ? 'bg-brand-primary text-white'
                  : 'text-text-secondary hover:text-brand-primary hover:bg-gray-100'
              )}
            >
              EN
            </button>
          </div>
          
          {/* Hamburger Menu Button */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-brand-primary"
            aria-label="Toggle mobile menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isMobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200">
          <div className="px-4 py-2 space-y-1">
            {navigationItems.map((item) => (
              <button
                key={item.href}
                onClick={() => handleSmoothScroll(item.href)}
                className={cn(
                  'block w-full text-left px-3 py-2 rounded-md text-base font-medium transition-colors',
                  activeSection === item.href.substring(1)
                    ? 'text-brand-primary bg-brand-primary/5'
                    : 'text-text-secondary hover:text-brand-primary hover:bg-gray-50'
                )}
              >
                {item.label}
              </button>
            ))}
            
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navigation;