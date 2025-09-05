import { useState } from 'react';
import { useLocation } from 'wouter';
import { useVoiceRecognition } from '@/hooks/useVoiceRecognition';

interface HeaderProps {
  onToggleMobileNav: () => void;
}

const pageTitles: Record<string, string> = {
  '/': 'Dashboard',
  '/dashboard': 'Dashboard',
  '/farms': 'Farm Management',
  '/animals': 'Animal Management',
  '/treatments': 'Treatment Management',
  '/compliance': 'Compliance Dashboard',
  '/analytics': 'Analytics Dashboard',
  '/qr-scanner': 'QR Scanner',
  '/voice-assistant': 'Voice Assistant',
  '/farm-details': 'Farm Details',
  '/animal-details': 'Animal Details',
  '/add-treatment': 'Add Treatment'
};

export default function Header({ onToggleMobileNav }: HeaderProps) {
  const [location] = useLocation();
  const [searchQuery, setSearchQuery] = useState('');
  const { isListening, startListening, stopListening, isSupported } = useVoiceRecognition();

  const currentTitle = pageTitles[location] || 'FarmGuard AMU Portal';

  const handleVoiceToggle = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement search functionality
    console.log('Searching for:', searchQuery);
  };

  return (
    <header className="bg-card border-b border-border p-4 sticky top-0 z-20 glass-effect">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button 
            onClick={onToggleMobileNav}
            className="lg:hidden text-foreground hover:text-primary transition-colors"
            data-testid="button-toggle-mobile-nav"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
          <div>
            <h2 className="text-xl font-semibold text-foreground font-display" data-testid="text-page-title">
              {currentTitle}
            </h2>
            <p className="text-sm text-muted-foreground">Welcome back, Rajesh</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          {/* Search */}
          <form onSubmit={handleSearch} className="relative hide-mobile">
            <input 
              type="text"
              placeholder="Search animals, treatments..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 bg-input border border-border rounded-lg focus:ring-2 focus:ring-ring focus:border-transparent w-64 transition-all"
              data-testid="input-search"
            />
            <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </form>
          
          {/* Notifications */}
          <button className="relative p-2 hover:bg-muted rounded-lg transition-colors" data-testid="button-notifications">
            <svg className="w-5 h-5 text-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-3.5-3.5a5.002 5.002 0 00-.5-6.364M9 12a3 3 0 106 0M9 12l-3 3 3 3m6-6a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="notification-dot" data-testid="notification-dot"></span>
          </button>
          
          {/* Voice Assistant Toggle */}
          {isSupported && (
            <button 
              onClick={handleVoiceToggle}
              className={`p-2 hover:bg-muted rounded-lg transition-colors ${
                isListening ? 'text-destructive bg-destructive/10' : 'text-foreground'
              }`}
              data-testid="button-voice-toggle"
            >
              {isListening ? (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 10a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1h-4a1 1 0 01-1-1v-4z" />
                </svg>
              ) : (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                </svg>
              )}
            </button>
          )}
          
          {/* Settings */}
          <button className="p-2 hover:bg-muted rounded-lg transition-colors" data-testid="button-settings">
            <svg className="w-5 h-5 text-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
