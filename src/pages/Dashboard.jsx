/**
 * Dashboard - Premium Page Shell
 * Designed with visual hierarchy, brand identity,
 * and spatial rhythm principles
 */

import React, { useState, useEffect } from 'react';
import StatsBar from '../components/StatsBar';
import FeaturedSection from '../components/FeaturedSection';
import AllProductsSection from '../components/AllProductsSection';
import { useWindowSize } from '../hooks/useWindowSize';

// Shopify bag SVG icon - brand recognition
function ShopifyIcon() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 109 124"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M95.5 22.3C95.4 21.6 94.8 21.2 94.3 21.2C93.8 21.2 84.4 21 84.4 21C84.4 21 76.5 13.3 75.7 12.5C74.9 11.7 73.4 11.9 72.8 12.1C72.8 12.1 71.3 12.6 68.8 13.4C68.3 11.8 67.5 9.8 66.4 7.8C62.9 1.4 57.9 -1.9 51.9 -1.9C51.5 -1.9 51.1 -1.9 50.6 -1.8C50.4 -2.1 50.2 -2.3 50 -2.5C47.4 -5.3 44.1 -6.6 40.2 -6.5C32.7 -6.3 25.3 -0.8 19.4 9.8C15.3 16.9 12.2 25.8 11.3 32.8C3.6 35.2 -2 37 -2.1 37C-6.3 38.3 -6.4 38.4 -6.9 42.4C-7.3 45.4 -18 131.5 -18 131.5L72.6 148L109 139.4C109 139.4 95.6 23 95.5 22.3Z"
        fill="#95BF47"
      />
      <path
        d="M94.3 21.2C93.8 21.2 84.4 21 84.4 21C84.4 21 76.5 13.3 75.7 12.5C75.4 12.2 75 12.1 74.6 12L72.6 148L109 139.4C109 139.4 95.6 23 95.5 22.3C95.4 21.6 94.8 21.2 94.3 21.2Z"
        fill="#5E8E3E"
      />
      <path
        d="M51.9 39.8L47.6 55C47.6 55 42.8 52.6 37.1 53C28.7 53.5 28.7 58.9 28.7 60.2C29.1 67.9 48 69.6 49 86.6C49.8 100.1 41.7 109.3 30 110C15.9 110.8 8.2 102.7 8.2 102.7L11.3 89.1C11.3 89.1 19.1 95 25.4 94.6C29.5 94.4 31 91 30.9 88.6C30.4 78.6 15.3 79.2 14.4 63.5C13.6 50.2 22.3 36.7 41.3 35.5C48.5 35 51.9 39.8 51.9 39.8Z"
        fill="white"
      />
    </svg>
  );
}

export default function Dashboard({ addToast }) {
  const [viewMode, setViewMode] = useState(() => {
    try {
      return localStorage.getItem('productViewMode') || 'grid';
    } catch {
      return 'grid';
    }
  });

  function handleViewModeChange(mode) {
    setViewMode(mode);
    try { localStorage.setItem('productViewMode', mode); } catch { }
  }

  const [currentTime, setCurrentTime] = useState(new Date());
  const [scrolled, setScrolled] = useState(false);
  const [showAvatarMenu, setShowAvatarMenu] = useState(false);
  const { width } = useWindowSize();

  // Live clock update every minute
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  // Topbar shadow on scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    handleScroll(); // Check immediately on mount
    
    // Catch asynchronous browser scroll restoration
    const timer1 = setTimeout(handleScroll, 100);
    const timer2 = setTimeout(handleScroll, 500);

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  // Keyboard shortcut - Press '/' to focus search
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === '/' && e.target.tagName !== 'INPUT') {
        e.preventDefault();
        const searchInput = document.querySelector('input[aria-label="Search products"]');
        if (searchInput) {
          searchInput.focus();
          searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }
      // Press Escape to close avatar menu
      if (e.key === 'Escape') setShowAvatarMenu(false);
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const formattedDate = currentTime.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const formattedTime = currentTime.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });

  const greeting = () => {
    const hour = currentTime.getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <div
      aria-label="Featured Products Dashboard"
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        background: 'var(--color-bg)',
      }}
    >
      {/* ── TOPBAR ── */}
      <header
        role="banner"
        style={{
          background: 'var(--color-surface)',
          borderBottom: '1px solid var(--color-border)',
          height: '56px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 var(--space-4)',
          position: 'sticky',
          top: 0,
          zIndex: 'var(--z-sticky)',
          boxShadow: scrolled ? 'var(--shadow-topbar)' : 'none',
          transition: 'box-shadow var(--duration-normal) var(--ease-out)',
        }}
      >
        {/* Left - Brand */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--space-2)',
          flexShrink: 0,
        }}>
          <div style={{
            width: '32px',
            height: '32px',
            borderRadius: 'var(--radius-md)',
            background: 'linear-gradient(135deg, #008060, #00a878)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 2px 6px rgba(0,128,96,0.35)',
            flexShrink: 0,
          }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
          </div>
          <div>
            <div style={{
              fontSize: 'var(--text-sm)',
              fontWeight: 'var(--weight-bold)',
              color: 'var(--color-text-primary)',
              letterSpacing: 'var(--tracking-tight)',
              lineHeight: 1.2,
            }}>
              Featured Products
            </div>
            <div style={{
              fontSize: 'var(--text-xs)',
              color: 'var(--color-text-tertiary)',
              lineHeight: 1.2,
              display: width < 400 ? 'none' : 'block',
            }}>
              Shopify App
            </div>
          </div>
        </div>

        {/* Right */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--space-2)',
        }}>
          {/* Date - hide on mobile */}
          <div style={{
            textAlign: 'right',
            display: 'flex',
            flexDirection: 'column',
            gap: '1px',
            display: width < 768 ? 'none' : 'flex',
          }}>
            <div style={{
              fontSize: 'var(--text-xs)',
              color: 'var(--color-text-secondary)',
              fontWeight: 'var(--weight-medium)',
            }}>
              {formattedDate}
            </div>
            <div style={{
              fontSize: 'var(--text-xs)',
              color: 'var(--color-text-tertiary)',
            }}>
              {formattedTime}
            </div>
          </div>

          {/* Keyboard shortcut - hide on mobile and tablet */}
          <div style={{
            display: width < 1024 ? 'none' : 'flex',
            alignItems: 'center',
            gap: '4px',
            padding: '4px 10px',
            borderRadius: 'var(--radius-md)',
            background: 'var(--color-bg)',
            border: '1px solid var(--color-border)',
            fontSize: 'var(--text-xs)',
            color: 'var(--color-text-tertiary)',
            fontWeight: 'var(--weight-medium)',
            userSelect: 'none',
          }}>
            <kbd style={{
              fontFamily: 'var(--font-family)',
              fontSize: 'var(--text-xs)',
              color: 'var(--color-text-secondary)',
              fontWeight: 'var(--weight-semibold)',
              background: 'white',
              border: '1px solid var(--color-border)',
              borderRadius: '4px',
              padding: '1px 5px',
              boxShadow: '0 1px 0 var(--color-border)',
            }}>/</kbd>
            <span>search</span>
          </div>

          {/* Divider - hide on mobile */}
          <div style={{
            width: '1px',
            height: '24px',
            background: 'var(--color-border)',
            display: width < 768 ? 'none' : 'block',
          }} />

          {/* Avatar */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setShowAvatarMenu(!showAvatarMenu)}
              aria-label="User menu"
              style={{
                width: '34px',
                height: '34px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, var(--color-primary), #00a878)',
                color: 'white',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 'var(--text-xs)',
                fontWeight: 'var(--weight-bold)',
                cursor: 'pointer',
                border: 'none',
                boxShadow: '0 2px 6px rgba(0,128,96,0.35)',
                transition: 'transform var(--duration-fast) var(--ease-out)',
                flexShrink: 0,
              }}
              onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.08)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
            >
              AK
            </button>

            {/* Avatar dropdown */}
            {showAvatarMenu && (
              <div style={{
                position: 'absolute',
                top: 'calc(100% + 8px)',
                right: 0,
                background: 'var(--color-surface)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-xl)',
                boxShadow: 'var(--shadow-xl)',
                padding: 'var(--space-2)',
                minWidth: '180px',
                zIndex: 'var(--z-dropdown)',
                animation: 'fadeInDown var(--duration-normal) var(--ease-out) both',
              }}>
                <div style={{
                  padding: 'var(--space-3)',
                  borderBottom: '1px solid var(--color-border-subtle)',
                  marginBottom: 'var(--space-1)',
                }}>
                  <div style={{
                    fontSize: 'var(--text-sm)',
                    fontWeight: 'var(--weight-semibold)',
                    color: 'var(--color-text-primary)',
                  }}>
                    Ayush Kumar
                  </div>
                  <div style={{
                    fontSize: 'var(--text-xs)',
                    color: 'var(--color-text-tertiary)',
                    marginTop: '2px',
                  }}>
                    Shopify Developer
                  </div>
                </div>
                {[
                  {
                    icon: (
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
                        <circle cx="12" cy="7" r="4"/>
                      </svg>
                    ),
                    label: 'Profile',
                  },
                  {
                    icon: (
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="3"/>
                        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
                      </svg>
                    ),
                    label: 'Settings',
                  },
                  {
                    icon: (
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="18" y1="20" x2="18" y2="10"/>
                        <line x1="12" y1="20" x2="12" y2="4"/>
                        <line x1="6" y1="20" x2="6" y2="14"/>
                      </svg>
                    ),
                    label: 'Analytics',
                  },
                ].map(item => (
                  <button
                    key={item.label}
                    onClick={() => setShowAvatarMenu(false)}
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 'var(--space-2)',
                      padding: 'var(--space-2) var(--space-3)',
                      borderRadius: 'var(--radius-md)',
                      border: 'none',
                      background: 'none',
                      fontSize: 'var(--text-sm)',
                      color: 'var(--color-text-secondary)',
                      cursor: 'pointer',
                      textAlign: 'left',
                      fontFamily: 'var(--font-family)',
                      transition: 'background var(--duration-fast) var(--ease-out)',
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = 'var(--color-bg)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'none'}
                  >
                    {item.icon}
                    {item.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Click outside to close avatar menu */}
      {showAvatarMenu && (
        <div
          onClick={() => setShowAvatarMenu(false)}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 'calc(var(--z-dropdown) - 1)',
          }}
        />
      )}

      {/* ── MAIN CONTENT ── */}
      <main
        role="main"
        style={{
          flex: 1,
          maxWidth: '1120px',
          width: '100%',
          margin: '0 auto',
          padding: width < 640
            ? 'var(--space-4) var(--space-3)'
            : width < 1024
              ? 'var(--space-6) var(--space-4)'
              : 'var(--space-8) var(--space-6)',
        }}
      >
        {/* Page Header */}
        <div style={{
          marginBottom: 'var(--space-6)',
          animation: 'fadeInUp var(--duration-slow) var(--ease-out) both',
        }}>
          <div style={{
            fontSize: 'var(--text-xs)',
            fontWeight: 'var(--weight-medium)',
            color: 'var(--color-primary)',
            marginBottom: 'var(--space-1)',
            letterSpacing: 'var(--tracking-wide)',
            textTransform: 'uppercase',
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--space-2)',
          }}>
            <span style={{
              display: 'inline-block',
              width: '20px',
              height: '2px',
              background: 'var(--color-primary)',
              borderRadius: 'var(--radius-full)',
            }} />
            {greeting()}
          </div>
          <h1 style={{
            fontSize: width < 640
              ? 'var(--text-2xl)'
              : 'var(--text-3xl)',
            fontWeight: 'var(--weight-extrabold)',
            color: 'var(--color-text-primary)',
            letterSpacing: 'var(--tracking-tight)',
            lineHeight: 'var(--leading-tight)',
            marginBottom: 'var(--space-2)',
          }}>
            Featured Products
            <span style={{
              color: 'var(--color-primary)',
              marginLeft: 'var(--space-2)',
            }}>
              Dashboard
            </span>
          </h1>
          <p style={{
            fontSize: 'var(--text-sm)',
            color: 'var(--color-text-secondary)',
            lineHeight: 'var(--leading-relaxed)',
            maxWidth: '480px',
          }}>
            Manage and showcase your most important products. Toggle featured status and monitor your inventory at a glance.
          </p>
        </div>

        {/* Dashboard Sections */}
        <StatsBar />
        <FeaturedSection addToast={addToast} viewMode={viewMode} />
        <AllProductsSection addToast={addToast} viewMode={viewMode} onViewModeChange={handleViewModeChange} />
      </main>

      {/* ── FOOTER ── */}
      <footer
        role="contentinfo"
        style={{
          borderTop: '1px solid var(--color-border)',
          background: 'var(--color-surface)',
          padding: 'var(--space-4) var(--space-4)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 'var(--space-2)',
        }}
      >
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--space-2)',
          fontSize: 'var(--text-xs)',
          color: 'var(--color-text-tertiary)',
          fontWeight: 'var(--weight-medium)',
          flexWrap: 'wrap',
        }}>
          <span>Built with</span>
          <svg width="11" height="11" viewBox="0 0 24 24" fill="#dc2626" stroke="none">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
          <span>by</span>
          <span style={{
            fontWeight: 'var(--weight-semibold)',
            color: 'var(--color-text-secondary)',
          }}>Ayush Kumar</span>
          <span style={{
            width: '3px',
            height: '3px',
            borderRadius: '50%',
            background: 'var(--color-text-tertiary)',
            display: 'inline-block',
          }} />
          <span>2026</span>
        </div>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--space-1)',
          fontSize: 'var(--text-xs)',
          color: 'var(--color-text-tertiary)',
        }}>
          <svg width="7" height="7" viewBox="0 0 10 10">
            <circle cx="5" cy="5" r="5" fill="var(--color-success)" />
          </svg>
          <span>Live</span>
        </div>
      </footer>

      {/* Scroll to top button */}
      {scrolled && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
          style={{
            position: 'fixed',
            bottom: '24px',
            left: '24px',
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            background: 'var(--color-surface)',
            border: '1px solid var(--color-border)',
            boxShadow: 'var(--shadow-lg)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '16px',
            cursor: 'pointer',
            zIndex: 'var(--z-raised)',
            animation: 'scaleIn var(--duration-normal) var(--ease-spring) both',
            transition: `transform var(--duration-fast) var(--ease-out),
                         box-shadow var(--duration-fast) var(--ease-out)`,
            color: 'var(--color-text-secondary)',
          }}
          onMouseEnter={e => {
            e.currentTarget.style.transform = 'translateY(-2px)';
            e.currentTarget.style.boxShadow = 'var(--shadow-xl)';
            e.currentTarget.style.color = 'var(--color-primary)';
            e.currentTarget.style.borderColor = 'var(--color-primary)';
          }}
          onMouseLeave={e => {
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = 'var(--shadow-lg)';
            e.currentTarget.style.color = 'var(--color-text-secondary)';
            e.currentTarget.style.borderColor = 'var(--color-border)';
          }}
        >
          ↑
        </button>
      )}
    </div>
  );
}
