import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import PanicModal from './PanicModal';
import { 
  Search, 
  Image, 
  Camera, 
  Brush, 
  Clock, 
  Folder, 
  Bell, 
  RefreshCw, 
  Shield, 
  Zap, 
  Settings, 
  CreditCard, 
  HelpCircle,
  Sun,
  Moon,
  ChevronRight,
  Star,
  ArrowRight,
  Menu,
  X
} from 'lucide-react';

const FeatureSlideshow: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const features = [
    { icon: '🔍', text: 'New Search+ – "Go full detective mode and find the receipts Google \'forgot\' to show you."' },
    { icon: '🖼️', text: 'Digger – "Drop a pic and see if they were sleeping… or out partying."' },
    { icon: '🧹', text: 'MopUp – "Spilled the tea? MopUp the spilled tea."' },
    { icon: '📅', text: 'Timeline – "See your digital drama unfold, receipts and all."' },
    { icon: '📂', text: 'History – "Because screenshots disappear — your digs don\'t."' },
    { icon: '🔔', text: 'Alerts – "Auto-scans, dark web whispers, and a custom bell for when the drama drops."' },
    { icon: '🛡️', text: 'Opt-Out Hub – "One-click snooze button for data brokers that never shut up."' }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % features.length);
    }, 3500);

    return () => clearInterval(interval);
  }, [features.length]);

  return (
    <div className="feature-slideshow">
      <div className="slideshow-container">
        {features.map((feature, index) => (
          <div
            key={index}
            className={`slide ${index === currentSlide ? 'active' : ''}`}
          >
            <span className="feature-icon">{feature.icon}</span>
            <span className="feature-text">{feature.text}</span>
          </div>
        ))}
      </div>
      <div className="slideshow-dots">
        {features.map((_, index) => (
          <button
            key={index}
            className={`dot ${index === currentSlide ? 'active' : ''}`}
            onClick={() => setCurrentSlide(index)}
          />
        ))}
      </div>
    </div>
  );
};

const Sidebar: React.FC = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openSubmenus, setOpenSubmenus] = useState<string[]>([]);
  const [isDarkTheme, setIsDarkTheme] = useState(true);
  const [isBonking, setIsBonking] = useState(false);
  const [isPanicModalOpen, setIsPanicModalOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const toggleSubmenu = (submenuId: string) => {
    setOpenSubmenus(prev => 
      prev.includes(submenuId) 
        ? prev.filter(id => id !== submenuId)
        : [...prev, submenuId]
    );
  };

  const isActive = (path: string) => location.pathname === path;

  const NavLink: React.FC<{ 
    to: string; 
    icon: React.ReactNode; 
    children: React.ReactNode;
    badge?: string;
    badgeType?: 'pro' | 'business';
    onClick?: () => void;
    className?: string;
  }> = ({ to, icon, children, badge, badgeType, onClick, className = '' }) => (
    <Link 
      to={to} 
      className={`nav-item ${isActive(to) ? 'active' : ''} ${className}`}
      onClick={() => {
        onClick?.();
        closeMobileMenu();
      }}
    >
      <div className="nav-item-icon">{icon}</div>
      <span>{children}</span>
      {badge && (
        <span className={`nav-badge ${badgeType || ''}`}>{badge}</span>
      )}
    </Link>
  );

  const SubMenu: React.FC<{
    id: string;
    icon: React.ReactNode;
    title: string;
    badge?: string;
    badgeType?: 'pro' | 'business';
    children: React.ReactNode;
  }> = ({ id, icon, title, badge, badgeType, children }) => (
    <>
      <button 
        className="nav-item"
        onClick={() => toggleSubmenu(id)}
      >
        <div className="nav-item-icon">{icon}</div>
        <span>{title}</span>
        {badge && (
          <span className={`nav-badge ${badgeType || ''}`}>{badge}</span>
        )}
        <div className={`nav-item-arrow ${openSubmenus.includes(id) ? 'rotated' : ''}`}>
          <ChevronRight size={16} />
        </div>
      </button>
      <div className={`nav-submenu ${openSubmenus.includes(id) ? 'open' : ''}`}>
        {children}
      </div>
    </>
  );

  useEffect(() => {
    if (isBonking) {
      const timer = setTimeout(() => {
        setIsBonking(false);
      }, 600); // Match animation duration
      return () => clearTimeout(timer);
    }
  }, [isBonking]);

  const handlePanicButton = () => {
    // Trigger animation
    setIsBonking(true);
    setIsPanicModalOpen(true);
    
    try {
      const audio = new Audio('/bonk_sound.wav');
      audio.play().catch(error => {
        console.log('Could not play sound:', error);
      });
    } catch (error) {
      console.log('Audio not available:', error);
    }
    
    console.log('Panic Button Activated! All scans stopped! 🛑');
  };

  return (
    <>
      {/* Mobile Menu Button - Only show on mobile */}
      <button 
        className="mobile-menu-button"
        onClick={toggleMobileMenu}
      >
        <Menu size={24} />
      </button>

      {/* Mobile Backdrop */}
      <div 
        className={`mobile-backdrop ${isMobileMenuOpen ? 'active' : ''}`}
        onClick={closeMobileMenu}
      />

      {/* Sidebar */}
      <aside className={`sidebar ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
        {/* Mobile Close Button - Only show on mobile when open */}
        <div className="block md:hidden">
          <button 
            className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white transition-colors"
            onClick={closeMobileMenu}
          >
            <X size={24} />
          </button>
        </div>

        {/* Logo */}
        <div className="logo">
          <img src="/logo copy copy.png" alt="DataCo Logo" />
        </div>

        {/* Navigation Menu */}
        <nav className="nav-menu">
          <NavLink to="/" icon={<Search size={20} />}>
            New Search
          </NavLink>

          <SubMenu 
            id="digger-submenu" 
            icon={<Image size={20} />} 
            title="Digger"
          >
            <NavLink 
              to="/reverse-image" 
              icon={<Camera size={20} />}
              className="nav-subitem"
            >
              Reverse Image Search
            </NavLink>
            <NavLink 
              to="/mopup" 
              icon={<Brush size={20} />}
              badge="Pro"
              className="nav-subitem"
            >
              MopUp
            </NavLink>
          </SubMenu>

          <NavLink to="/timeline" icon={<Clock size={20} />}>
            Timeline
          </NavLink>

          <NavLink to="/history" icon={<Folder size={20} />}>
            History
          </NavLink>

          <SubMenu 
            id="monitor-submenu" 
            icon={<Bell size={20} />} 
            title="Monitor & Alerts"
            badge="Pro"
          >
            <NavLink 
              to="/auto-scans" 
              icon={<RefreshCw size={20} />}
              badge="Pro"
              className="nav-subitem"
            >
              Auto-Scans
            </NavLink>
            <NavLink 
              to="/dark-web" 
              icon={<Shield size={20} />}
              badge="Pro"
              className="nav-subitem"
            >
              Dark Web Monitoring
            </NavLink>
            <NavLink 
              to="/triggers" 
              icon={<Zap size={20} />}
              badge="Business"
              badgeType="business"
              className="nav-subitem"
            >
              Custom Triggers
            </NavLink>
          </SubMenu>

          <NavLink to="/opt-out" icon={<Shield size={20} />}>
            Opt-Out Hub
          </NavLink>

          <NavLink to="/settings" icon={<Settings size={20} />}>
            Settings
          </NavLink>

          <NavLink to="/plans" icon={<CreditCard size={20} />}>
            Upgrade Plans
          </NavLink>

          <NavLink to="/help" icon={<HelpCircle size={20} />}>
            Help & Learning
          </NavLink>

          <button 
            className="nav-item emergency-stop"
            onClick={handlePanicButton}
          >
            <div className="nav-item-icon">
              <div className={`panic-button-container ${isBonking ? 'bonking' : ''}`}>
                <div className="bonk-text">*BONK*</div>
                <div className="cheems-scene">
                  <svg className="bonker-cheems" width="32" height="36" viewBox="0 0 32 36" fill="currentColor">
                    <path d="M8 20 C8 16, 12 14, 16 16 C20 14, 24 16, 24 20 L24 28 C24 32, 20 34, 16 34 C12 34, 8 32, 8 28 Z"/>
                    <ellipse cx="16" cy="12" rx="7" ry="6"/>
                    <ellipse cx="20" cy="14" rx="3" ry="2"/>
                    <ellipse cx="11" cy="7" rx="2.5" ry="4" transform="rotate(-20 11 7)"/>
                    <ellipse cx="21" cy="7" rx="2.5" ry="4" transform="rotate(20 21 7)"/>
                    <ellipse cx="12" cy="26" rx="2" ry="4"/>
                    <ellipse cx="20" cy="26" rx="2" ry="4"/>
                    <rect className="bat-handle" x="26" y="8" width="2" height="12" rx="1" transformOrigin="26 20"/>
                    <ellipse className="bat-head" cx="28" cy="6" rx="3" ry="2" transformOrigin="26 20"/>
                  </svg>
                  <svg className="victim-cheems" width="28" height="32" viewBox="0 0 28 32" fill="currentColor">
                    <path d="M6 18 C6 14, 10 12, 14 14 C18 12, 22 14, 22 18 L22 26 C22 30, 18 32, 14 32 C10 32, 6 30, 6 26 Z"/>
                    <ellipse cx="14" cy="10" rx="6" ry="5"/>
                    <ellipse cx="18" cy="12" rx="2.5" ry="1.5"/>
                    <ellipse cx="9" cy="6" rx="2" ry="3" transform="rotate(-15 9 6)"/>
                    <ellipse cx="19" cy="6" rx="2" ry="3" transform="rotate(15 19 6)"/>
                    <ellipse cx="10" cy="22" rx="1.5" ry="3"/>
                    <ellipse cx="18" cy="22" rx="1.5" ry="3"/>
                  </svg>
                </div>
                <div className="panic-tooltip">Stop all scans</div>
              </div>
            </div>
            <span>Panic Button</span>
          </button>
        </nav>

        {/* Upgrade Card */}
        <div className="upgrade-card">
          <div className="upgrade-illustration">
            <div className="upgrade-icon">
              <Star size={24} />
            </div>
          </div>
          <div className="upgrade-content">
            <div className="upgrade-title">Basic is cute,<br/>but Pro is where the<br/>real tea is.</div>
            <div className="upgrade-subtitle">✨ Spill it with Pro:</div>
            <FeatureSlideshow />
          </div>
          <button className="upgrade-btn">
            Upgrade to Pro
            <ArrowRight size={16} />
          </button>
        </div>

        {/* Theme Toggle */}
        <div className="theme-toggle">
          <button 
            className={`theme-btn ${!isDarkTheme ? 'active' : ''}`}
            onClick={() => setIsDarkTheme(false)}
          >
            <Sun size={16} />
          </button>
          <button 
            className={`theme-btn ${isDarkTheme ? 'active' : ''}`}
            onClick={() => setIsDarkTheme(true)}
          >
            <Moon size={16} />
          </button>
        </div>
      </aside>

      {/* Panic Modal */}
      <PanicModal 
        isOpen={isPanicModalOpen} 
        onClose={() => setIsPanicModalOpen(false)}
        autoActivate={true}
      />
    </>
  );
};

export default Sidebar;