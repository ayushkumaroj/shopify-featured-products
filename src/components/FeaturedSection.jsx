/**
 * FeaturedSection - Premium Hero Section
 * Designed with visual hierarchy, exclusivity psychology,
 * and gold accent color theory for desire and premium feel
 */

import React, { useEffect, useRef, useState } from 'react';
import { useProducts } from '../context/ProductContext';
import ProductCard from './ProductCard';
import { useWindowSize } from '../hooks/useWindowSize';

export default function FeaturedSection({ addToast, viewMode = 'grid' }) {
  const { featuredProducts, featuredCount } = useProducts();
  const { width } = useWindowSize();
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  // Intersection Observer - animate in when scrolled into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Featured products section"
      style={{
        background: 'linear-gradient(135deg, #f0faf6 0%, #f7fdfb 50%, #f0faf6 100%)',
        border: '1.5px solid var(--color-primary)',
        borderRadius: width < 640 ? 'var(--radius-lg)' : 'var(--radius-2xl)',
        padding: width < 640 ? 'var(--space-4)' : 'var(--space-6)',
        marginBottom: 'var(--space-5)',
        position: 'relative',
        overflow: 'hidden',
        boxShadow: '0 4px 24px rgba(0,128,96,0.08)',
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
        transition: 'opacity 0.5s var(--ease-out), transform 0.5s var(--ease-out)',
      }}
    >
      {/* Decorative background elements */}
      <div style={{
        position: 'absolute',
        top: '-40px',
        right: '-40px',
        width: '180px',
        height: '180px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(0,128,96,0.06) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute',
        bottom: '-60px',
        left: '-30px',
        width: '200px',
        height: '200px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(0,128,96,0.04) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Section Header */}
      <div style={{
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        marginBottom: featuredCount > 0 ? 'var(--space-5)' : 'var(--space-4)',
        position: 'relative',
        zIndex: 1,
      }}>
        {/* Left - title + subtitle */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 'var(--space-1)',
        }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--space-2)',
          }}>
            {/* Animated star icon */}
            <div style={{
              animation: featuredCount > 0
                ? 'pulse 2s var(--ease-in-out) infinite'
                : 'none',
              filter: featuredCount > 0
                ? 'drop-shadow(0 2px 4px rgba(217,119,6,0.4))'
                : 'none',
            }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="#d97706" stroke="none">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
            </div>
            <h2 style={{
              fontSize: 'var(--text-xl)',
              fontWeight: 'var(--weight-bold)',
              color: 'var(--color-primary-dark)',
              letterSpacing: 'var(--tracking-tight)',
              lineHeight: 'var(--leading-tight)',
            }}>
              Featured Products
            </h2>
          </div>
          <p style={{
            fontSize: 'var(--text-sm)',
            color: 'var(--color-text-secondary)',
            fontWeight: 'var(--weight-regular)',
            paddingLeft: '30px',
          }}>
            {featuredCount > 0
              ? `${featuredCount} product${featuredCount > 1 ? 's' : ''} currently featured`
              : 'Toggle any product below to feature it here'}
          </p>
        </div>

        {/* Right - count badge */}
        {featuredCount > 0 && (
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 'var(--space-2)',
            padding: 'var(--space-2) var(--space-4)',
            borderRadius: 'var(--radius-full)',
            background: 'var(--color-primary)',
            color: 'white',
            fontSize: 'var(--text-sm)',
            fontWeight: 'var(--weight-semibold)',
            boxShadow: '0 2px 8px rgba(0,128,96,0.3)',
            animation: 'scaleIn var(--duration-normal) var(--ease-spring) both',
            letterSpacing: 'var(--tracking-wide)',
            flexShrink: 0,
          }}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="white" stroke="none">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
            {featuredCount} Featured
          </div>
        )}
      </div>

      {/* Empty State */}
      {featuredCount === 0 && (
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--space-4)',
          padding: 'var(--space-4) var(--space-5)',
          background: 'rgba(255,255,255,0.7)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--color-primary-mid)',
          animation: 'fadeIn var(--duration-slow) var(--ease-out) both',
          position: 'relative',
          zIndex: 1,
        }}>
          {/* Icon */}
          <div style={{
            width: '44px',
            height: '44px',
            borderRadius: 'var(--radius-lg)',
            background: 'var(--color-featured-gold-light)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            border: '1px solid var(--color-featured-gold-border)',
          }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#d97706" stroke="none">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
          </div>

          {/* Text */}
          <div style={{ flex: 1 }}>
            <div style={{
              fontSize: 'var(--text-sm)',
              fontWeight: 'var(--weight-semibold)',
              color: 'var(--color-text-primary)',
              marginBottom: '2px',
            }}>
              No featured products yet
            </div>
            <div style={{
              fontSize: 'var(--text-sm)',
              color: 'var(--color-text-secondary)',
              lineHeight: 'var(--leading-relaxed)',
            }}>
              Toggle the switch on any product below to showcase it here.
            </div>
          </div>

          {/* Subtle arrow */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--space-1)',
            color: 'var(--color-primary)',
            fontSize: 'var(--text-xs)',
            fontWeight: 'var(--weight-medium)',
            flexShrink: 0,
            opacity: 0.7,
          }}>
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--color-primary)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ animation: 'pulse 2s var(--ease-in-out) infinite' }}
            >
              <line x1="12" y1="5" x2="12" y2="19"/>
              <polyline points="19 12 12 19 5 12"/>
            </svg>
          </div>
        </div>
      )}

      {/* Featured Products Grid */}
      {featuredCount > 0 && (
        <div
          aria-live="polite"
          aria-atomic="false"
          style={{
            display: viewMode === 'grid' && featuredCount > 1
              ? 'grid'
              : 'flex',
            gridTemplateColumns: viewMode === 'grid' && featuredCount > 1
              ? width < 640
                ? '1fr'
                : width < 1024
                  ? 'repeat(2, 1fr)'
                  : 'repeat(auto-fill, minmax(280px, 1fr))'
              : undefined,
            maxWidth: '100%',
            flexDirection: 'column',
            gap: 'var(--space-3)',
            position: 'relative',
            zIndex: 1,
          }}
        >
          {featuredProducts.map((product, index) => (
            <div
              key={product.id}
              style={{
                animation: `fadeInUp var(--duration-slow) var(--ease-out) ${index * 60}ms both`,
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <ProductCard
                product={product}
                compact={viewMode === 'list' || featuredCount === 1}
                grid={viewMode === 'grid' && featuredCount > 1}
                addToast={addToast}
              />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
