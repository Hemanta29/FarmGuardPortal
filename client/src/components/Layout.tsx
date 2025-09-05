import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import Sidebar from './Sidebar';
import Header from './Header';
import { useIsMobile } from '@/hooks/use-mobile';
import { initializeStorage } from '@/lib/storage';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [location] = useLocation();
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const isMobile = useIsMobile();

  useEffect(() => {
    // Initialize storage and simulate loading
    initializeStorage();
    
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Close mobile nav when route changes
    setIsMobileNavOpen(false);
  }, [location]);

  const toggleMobileNav = () => {
    setIsMobileNavOpen(!isMobileNavOpen);
  };

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-primary flex items-center justify-center z-50 transition-opacity duration-500">
        <div className="text-center text-white">
          <div className="mb-4">
            <div className="w-16 h-16 mx-auto mb-4 bg-accent rounded-lg flex items-center justify-center animate-pulse">
              <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z" clipRule="evenodd" />
              </svg>
            </div>
          </div>
          <h1 className="text-3xl font-bold mb-2 font-display">FarmGuard AMU</h1>
          <p className="text-lg opacity-90">Loading your farm dashboard...</p>
          <div className="mt-6 w-48 bg-white/20 rounded-full h-2 mx-auto">
            <div className="bg-accent h-2 rounded-full animate-pulse" style={{ width: '70%' }}></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Mobile Navigation Overlay */}
      <div 
        className={`mobile-nav fixed inset-y-0 left-0 w-64 bg-sidebar z-40 lg:hidden ${
          isMobileNavOpen ? 'open' : ''
        }`}
        data-testid="mobile-nav-overlay"
      >
        <div className="flex items-center justify-between p-4 border-b border-sidebar-border">
          <h2 className="text-sidebar-foreground font-semibold font-display">FarmGuard Menu</h2>
          <button 
            onClick={toggleMobileNav} 
            className="text-sidebar-foreground hover:text-sidebar-accent transition-colors"
            data-testid="button-close-mobile-nav"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <Sidebar isMobile onNavigate={() => setIsMobileNavOpen(false)} />
      </div>

      {/* Mobile Nav Backdrop */}
      {isMobileNavOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={toggleMobileNav}
          data-testid="mobile-nav-backdrop"
        />
      )}

      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      {/* Main Content */}
      <main className="lg:ml-64 min-h-screen">
        <Header onToggleMobileNav={toggleMobileNav} />
        <div className="p-6">
          <div className="page-transition">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
