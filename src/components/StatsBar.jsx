/**
 * StatsBar — Premium Dashboard Statistics
 * Designed with depth, hierarchy, and color psychology
 * Each card tells a story at a glance
 */

import React, { useEffect, useState } from 'react';
import { useProducts } from '../context/ProductContext';
import { useWindowSize } from '../hooks/useWindowSize';

// Total Products icon — SVG box/package
const TotalIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#6b7280' }}>
    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
    <polyline points="3.27 6.96 12 12.01 20.73 6.96"/>
    <line x1="12" y1="22.08" x2="12" y2="12"/>
  </svg>
);

// Featured icon — SVG star
const FeaturedIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none" style={{ color: '#d97706' }}>
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
  </svg>
);

// Active icon — SVG checkmark circle
const ActiveIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#059669' }}>
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
    <polyline points="22 4 12 14.01 9 11.01"/>
  </svg>
);

// Draft icon — SVG file/document
const DraftIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: '#9ca3af' }}>
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
    <polyline points="14 2 14 8 20 8"/>
    <line x1="16" y1="13" x2="8" y2="13"/>
    <line x1="16" y1="17" x2="8" y2="17"/>
    <polyline points="10 9 9 9 8 9"/>
  </svg>
);

/**
 * Animated counter hook — counts up from 0 to value
 * Creates delight and draws attention to numbers
 */
function useCountUp(target, duration = 600) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (target === 0) { setCount(0); return; }
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration]);

  return count;
}

function StatCard({ icon, value, label, variant = 'default', delay = 0 }) {
  const animatedValue = useCountUp(value, 500);

  const variants = {
    default: {
      card: {
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        iconBg: '#f3f4f6',
      },
      value: { color: 'var(--color-text-primary)' },
    },
    featured: {
      card: {
        background: 'linear-gradient(135deg, #f0faf6 0%, #e8f7f1 100%)',
        border: '1px solid var(--color-primary)',
        iconBg: 'var(--color-primary-mid)',
      },
      value: { color: 'var(--color-primary)' },
    },
    active: {
      card: {
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        iconBg: '#ecfdf5',
      },
      value: { color: '#059669' },
    },
    draft: {
      card: {
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        iconBg: '#f9fafb',
      },
      value: { color: 'var(--color-text-secondary)' },
    },
  };

  const v = variants[variant];

  return (
    <div
      role="region"
      aria-label={`${label}: ${value}`}
      style={{
        ...v.card,
        borderRadius: 'var(--radius-xl)',
        padding: 'var(--space-4) var(--space-5)',
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--space-2)',
        boxShadow: 'var(--shadow-stats)',
        animation: `fadeInUp var(--duration-slow) var(--ease-out) ${delay}ms both`,
        transition: 'transform var(--duration-normal) var(--ease-out), box-shadow var(--duration-normal) var(--ease-out)',
        cursor: 'default',
        position: 'relative',
        overflow: 'hidden',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-3px)';
        e.currentTarget.style.boxShadow = 'var(--shadow-card-hover)';
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'var(--shadow-stats)';
      }}
    >
      {/* Decorative background circle */}
      <div style={{
        position: 'absolute',
        top: '-20px',
        right: '-20px',
        width: '80px',
        height: '80px',
        borderRadius: '50%',
        background: variant === 'featured'
          ? 'rgba(0,128,96,0.06)'
          : 'rgba(0,0,0,0.02)',
        pointerEvents: 'none',
      }} />

      {/* Icon */}
      <div style={{
        width: '36px',
        height: '36px',
        borderRadius: 'var(--radius-lg)',
        background: v.card.iconBg,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}>
        {icon}
      </div>

      {/* Value */}
      <div style={{
        fontSize: 'var(--text-2xl)',
        fontWeight: 'var(--weight-extrabold)',
        lineHeight: 'var(--leading-tight)',
        letterSpacing: 'var(--tracking-tight)',
        ...v.value,
        animation: `countUp var(--duration-normal) var(--ease-out) ${delay + 100}ms both`,
      }}>
        {animatedValue}
      </div>

      {/* Label */}
      <div style={{
        fontSize: 'var(--text-xs)',
        fontWeight: 'var(--weight-semibold)',
        color: 'var(--color-text-tertiary)',
        textTransform: 'uppercase',
        letterSpacing: 'var(--tracking-widest)',
      }}>
        {label}
      </div>

      {/* Featured card — progress bar */}
      {variant === 'featured' && value > 0 && (
        <div style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '3px',
          background: 'var(--color-primary-mid)',
          borderRadius: '0 0 var(--radius-xl) var(--radius-xl)',
          overflow: 'hidden',
        }}>
          <div style={{
            height: '100%',
            width: '100%',
            background: 'linear-gradient(90deg, var(--color-primary), #00a878)',
            animation: 'shimmer 2s infinite linear',
            backgroundSize: '200% 100%',
          }} />
        </div>
      )}
    </div>
  );
}

export default function StatsBar() {
  const { totalProducts, featuredCount, activeCount } = useProducts();
  const { width } = useWindowSize();
  const draftCount = totalProducts - activeCount;

  return (
    <div
      role="region"
      aria-label="Dashboard statistics"
      style={{
        display: 'grid',
        gridTemplateColumns: width < 640
          ? 'repeat(2, 1fr)'
          : 'repeat(4, 1fr)',
        gap: width < 640
          ? 'var(--space-3)'
          : 'var(--space-4)',
        marginBottom: 'var(--space-6)',
      }}
    >
      <StatCard icon={<TotalIcon />} value={totalProducts} label="Total Products" variant="default" delay={0} />
      <StatCard icon={<FeaturedIcon />} value={featuredCount} label="Featured" variant="featured" delay={60} />
      <StatCard icon={<ActiveIcon />} value={activeCount} label="Active" variant="active" delay={120} />
      <StatCard icon={<DraftIcon />} value={draftCount} label="Draft" variant="draft" delay={180} />
    </div>
  );
}
