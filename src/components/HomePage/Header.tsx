'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import CategoryDropdown from './CategoryDropdown';
import { Search, Package, Truck, Shield, X } from 'lucide-react';

interface HeaderProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export default function Header({
  searchQuery,
  setSearchQuery
}: HeaderProps) {
  const router = useRouter();
  const pathname = usePathname();

  const [isScrolled, setIsScrolled] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [headerVisible, setHeaderVisible] = useState(true);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Refs for click-outside and height measurement
  const headerRef = useRef<HTMLElement>(null);
  const searchWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let scrollTimeout: NodeJS.Timeout;

    const handleWindowScroll = () => {
      const currentScrollY = window.scrollY;

      if (scrollTimeout) clearTimeout(scrollTimeout);

      scrollTimeout = setTimeout(() => {
        setIsScrolled(currentScrollY > 50);

        if (currentScrollY > lastScrollY && currentScrollY > 150) {
          setHeaderVisible(false);
          setIsSearchOpen(false); // close dropdown when header hides
        } else if (currentScrollY < lastScrollY - 10) {
          setHeaderVisible(true);
        }

        setLastScrollY(currentScrollY);
      }, 16);
    };

    window.addEventListener('scroll', handleWindowScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleWindowScroll);
      if (scrollTimeout) clearTimeout(scrollTimeout);
    };
  }, [lastScrollY]);

  // Close dropdown when clicking outside the entire header
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setIsSearchOpen(false);
      }
    };

    if (isSearchOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isSearchOpen]);

  const handleLogin = () => router.push('/login');

  const handleSearchFocus = () => setIsSearchOpen(true);

  const handleSearchBlur = () => {
    // Delay closing to allow clicking on dropdown items
    setTimeout(() => setIsSearchOpen(false), 150);
  };

  const handleSearchClose = () => setIsSearchOpen(false);

  // Submit search: close dropdown, optionally trigger search logic
  const handleSearchSubmit = () => {
    if (searchQuery.trim()) {
      setIsSearchOpen(false);
      // Add your search navigation/callback here if needed
      // e.g. router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleSearchSubmit();
    if (e.key === 'Escape') setIsSearchOpen(false);
  };

  const handleQuickTerm = (term: string) => {
    setSearchQuery(term);
    setIsSearchOpen(false);
  };

  const handleLogoClick = () => router.push('/');

  return (
    // Attach ref to the outer <header> so click-outside works for the whole thing
    <header
      ref={headerRef}
      className={`bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-700 fixed top-0 left-0 right-0 z-50 transition-transform duration-300 ease-out ${headerVisible ? 'transform translate-y-0' : 'transform -translate-y-full'
        }`}
    >
      {headerVisible ? (
        // ── Full Header ──────────────────────────────────────────────────────────
        <div className="container mx-auto px-4 py-2">
          {/* Top Bar */}
          <div className="flex items-center justify-between pb-2 border-b border-zinc-100 dark:border-zinc-800">
            {/* MOBILE: Logo */}
            <button
              onClick={handleLogoClick}
              className="flex sm:hidden items-center space-x-2 hover:opacity-80 transition-opacity cursor-pointer"
            >
              <div className="relative">
                <img src="/logo.png" alt="Khmer Software" className="h-8 w-8" />
              </div>
              <h1 className="text-xl font-bold text-zinc-900 dark:text-white">Khmer Software</h1>
            </button>

            {/* DESKTOP: Shipping text */}
            <div className="hidden sm:flex items-center space-x-2 text-sm text-zinc-600 dark:text-zinc-400">
              <Truck className="h-4 w-4" />
              <span>Instant digital delivery</span>
            </div>


            {/* DESKTOP: Trust badges */}
            <div className="hidden sm:flex items-center space-x-4 text-sm">
              <div className="hidden md:flex items-center space-x-2 text-zinc-600 dark:text-zinc-400">
                <Shield className="h-4 w-4" />
                <span>Secure Payment</span>
              </div>
              <div className="flex items-center space-x-2 text-zinc-600 dark:text-zinc-400">
                <Package className="h-4 w-4" />
                <span>Lifetime Updates</span>
              </div>
            </div>
          </div>

          {/* Main Header — Desktop (Logo + Search + Auth) */}
          <div className="hidden sm:flex items-center justify-between py-2">
            {/* Logo */}
            <button
              onClick={handleLogoClick}
              className="flex items-center hover:opacity-80 transition-opacity cursor-pointer"
            >
              <div className="relative">
                <img src="/logo.png" alt="Khmer Software" className="h-10 w-10" />
              </div>
            </button>

            {/* Search Bar — Desktop */}
            <div className="flex-1 px-2" ref={searchWrapperRef}>
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-zinc-400 pointer-events-none" />
                <Input
                  type="text"
                  placeholder="Search for software, tools, and solutions..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={handleSearchFocus}
                  onBlur={handleSearchBlur}
                  onKeyDown={handleSearchKeyDown}
                  className="w-full pl-12 pr-24 py-3 border-2 border-zinc-200 rounded-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-zinc-800 dark:border-zinc-600 dark:text-white text-sm"
                />
                {/* Clear button */}
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-20 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
                <Button
                  size="sm"
                  onClick={handleSearchSubmit}
                  className="absolute right-1 top-1/2 -translate-y-1/2 bg-blue-600 hover:bg-blue-700 rounded-full px-4 h-8"
                >
                  Search
                </Button>
              </div>
            </div>

          </div>

          {/* Mobile Search Bar */}
          <div className="sm:hidden pt-2">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-zinc-400 pointer-events-none" />
              <Input
                type="text"
                placeholder="Search for software..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={handleSearchFocus}
                onBlur={handleSearchBlur}
                onKeyDown={handleSearchKeyDown}
                className="w-full pl-12 pr-20 py-3 border-2 border-zinc-200 rounded-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-zinc-800 dark:border-zinc-600 dark:text-white text-sm"
              />
              <Button
                size="sm"
                onClick={handleSearchSubmit}
                className="absolute right-1 top-1/2 -translate-y-1/2 bg-blue-600 hover:bg-blue-700 rounded-full px-4 h-8"
              >
                Search
              </Button>
            </div>
          </div>

          {/* ── Search Dropdown (inside full header) ── */}
          {isSearchOpen && (
            <div className="absolute left-0 right-0 bg-white dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-700 shadow-xl z-[60] max-h-[60vh] overflow-y-auto">
              <div className="container mx-auto px-4 py-5">
                <div className="max-w-4xl mx-auto">
                  {/* Header row */}
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-xs text-zinc-400 dark:text-zinc-500 uppercase tracking-wide font-medium">
                      {searchQuery ? `Results for "${searchQuery}"` : 'Discover'}
                    </p>
                    <button
                      onClick={handleSearchClose}
                      className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Popular Searches */}
                  <div className="mb-5">
                    <h3 className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wide mb-2">
                      Popular Searches
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {[
                        'ERP System', 'CRM Platform', 'Accounting Software', 'E-commerce Solution',
                        'HR Management', 'Development Tools', 'Security Solutions', 'Marketing Automation',
                      ].map((term) => (
                        <button
                          key={term}
                          onClick={() => handleQuickTerm(term)}
                          className="flex items-center gap-1.5 px-3 py-1.5 bg-zinc-100 dark:bg-zinc-800 hover:bg-blue-50 hover:text-blue-700 dark:hover:bg-blue-900/30 dark:hover:text-blue-400 rounded-full text-xs text-zinc-700 dark:text-zinc-300 transition-colors"
                        >
                          <Search className="h-3 w-3 opacity-50" />
                          {term}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Browse by Category */}
                  <div className="mb-5">
                    <h3 className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wide mb-2">
                      Browse by Category
                    </h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                      {[
                        { name: 'Business Software', icon: '💼' },
                        { name: 'E-commerce', icon: '🛒' },
                        { name: 'Finance & Accounting', icon: '💰' },
                        { name: 'Marketing Tools', icon: '📊' },
                        { name: 'Development Tools', icon: '⚙️' },
                        { name: 'Security Solutions', icon: '🔒' },
                      ].map((category) => (
                        <button
                          key={category.name}
                          onClick={() => {
                            const slug = category.name.toLowerCase().replace(/ & /g, '-').replace(/ /g, '-');
                            router.push(`/${slug}`);
                            setIsSearchOpen(false);
                          }}
                          className="flex items-center gap-2 px-3 py-2 bg-zinc-50 dark:bg-zinc-800 hover:bg-blue-50 hover:text-blue-700 dark:hover:bg-blue-900/30 dark:hover:text-blue-400 rounded-lg text-xs text-zinc-700 dark:text-zinc-300 transition-colors text-left"
                        >
                          <span className="text-sm">{category.icon}</span>
                          <span className="text-xs font-medium">{category.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Recent Searches */}
                  <div>
                    <h3 className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 uppercase tracking-wide mb-2">
                      Recent Searches
                    </h3>
                    <div className="space-y-1">
                      {['Enterprise ERP', 'Cloud CRM', 'Accounting Software'].map((term) => (
                        <button
                          key={term}
                          onClick={() => handleQuickTerm(term)}
                          className="w-full flex items-center gap-3 px-2 py-2 hover:bg-zinc-50 dark:hover:bg-zinc-800 rounded-lg transition-colors text-left"
                        >
                          <svg className="w-3.5 h-3.5 text-zinc-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                          <span className="text-sm text-zinc-700 dark:text-zinc-300">{term}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        // ── Minimal Header ───────────────────────────────────────────────────────
        <div className="container mx-auto px-4 py-2">
          {/* Desktop Layout */}
          <div className="hidden sm:flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <img src="/logo.png" alt="Khmer Software" className="h-8 w-8" />
              </div>
              <h1 className="text-lg font-bold text-zinc-900 dark:text-white">Khmer Software</h1>
            </div>

            <div className="flex-1 max-w-md mx-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400 pointer-events-none" />
                <Input
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={handleSearchFocus}
                  onBlur={handleSearchBlur}
                  onKeyDown={handleSearchKeyDown}
                  className="w-full pl-9 pr-20 py-2 border border-zinc-200 rounded-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-zinc-800 dark:border-zinc-600 dark:text-white text-sm"
                />
                <Button
                  size="sm"
                  onClick={handleSearchSubmit}
                  className="absolute right-1 top-1/2 -translate-y-1/2 bg-blue-600 hover:bg-blue-700 rounded-full px-3 py-1 text-xs h-6"
                >
                  Search
                </Button>
              </div>
            </div>

        
        
          </div>

          {/* Mobile Layout */}
          <div className="sm:hidden flex flex-col gap-3 w-full">
            <div className="flex items-center justify-between w-full">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <img src="/logo.png" alt="Khmer Software" className="h-8 w-8" />
                </div>
                <h1 className="text-lg font-bold text-zinc-900 dark:text-white">Khmer Software</h1>
              </div>

            </div>

            <div className="w-full">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-zinc-400 pointer-events-none" />
                <Input
                  type="text"
                  placeholder="Search..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={handleSearchFocus}
                  onBlur={handleSearchBlur}
                  onKeyDown={handleSearchKeyDown}
                  className="w-full pl-12 pr-24 py-3 border-2 border-zinc-200 rounded-full focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-zinc-800 dark:border-zinc-600 dark:text-white"
                />
                <Button
                  size="sm"
                  onClick={handleSearchSubmit}
                  className="absolute right-1 top-1/2 -translate-y-1/2 bg-blue-600 hover:bg-blue-700 rounded-full px-4 py-2 text-sm h-8"
                >
                  Search
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}