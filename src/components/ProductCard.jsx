/**
 * ProductCard — Premium Product Display Component
 * Designed with Gestalt principles, visual hierarchy,
 * and micro-interaction psychology
 */

import React, { useState } from 'react';
import { useProducts } from '../context/ProductContext';
import { useWindowSize } from '../hooks/useWindowSize';

export default function ProductCard({ product, compact = false, addToast, grid = false }) {
  const { dispatch } = useProducts();
  const { width } = useWindowSize();
  const [imgError, setImgError] = useState(false);
  const [isToggling, setIsToggling] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  function handleToggleFeatured() {
    setIsToggling(true);
    setTimeout(() => setIsToggling(false), 300);
    dispatch({ type: 'TOGGLE_FEATURED', payload: product.id });
    if (addToast) {
      addToast(
        product.isFeatured
          ? `"${product.title}" removed from featured`
          : `"${product.title}" added to featured ⭐`,
        product.isFeatured ? 'remove' : 'success'
      );
    }
  }

  function handleToggleStatus() {
    dispatch({ type: 'TOGGLE_STATUS', payload: product.id });
    if (addToast) {
      addToast(
        `"${product.title}" set to ${product.status === 'Active' ? 'Draft' : 'Active'}`,
        'status'
      );
    }
  }

  const isActive = product.status === 'Active';
  const isFeatured = product.isFeatured;

  // GRID CARD LAYOUT
  if (grid) {
    return (
      <div
        role="article"
        aria-label={product.title}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{
          background: isFeatured
            ? 'linear-gradient(160deg, #f0faf6 0%, #f7fdfb 100%)'
            : 'var(--color-surface)',
          border: isFeatured
            ? '1.5px solid var(--color-primary)'
            : '1px solid var(--color-border)',
          borderRadius: 'var(--radius-xl)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          height: '100%',
          boxSizing: 'border-box',
          transition: `all var(--duration-normal) var(--ease-out)`,
          boxShadow: isHovered
            ? 'var(--shadow-card-hover)'
            : isFeatured
              ? '0 2px 12px rgba(0,128,96,0.10)'
              : 'var(--shadow-card)',
          transform: isHovered ? 'translateY(-4px)' : 'translateY(0)',
          animation: 'fadeInUp var(--duration-slow) var(--ease-out) both',
          cursor: 'default',
          position: 'relative',
        }}
      >
        {/* Featured top accent bar */}
        {isFeatured && (
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '3px',
            background: 'linear-gradient(90deg, var(--color-primary) 0%, #00c896 100%)',
            zIndex: 1,
          }} />
        )}

        {/* Product Image — full width top */}
        <div style={{
          position: 'relative',
          width: '100%',
          height: width < 640 ? '200px' : '240px',
          overflow: 'hidden',
          background: 'linear-gradient(135deg, #f3f4f6, #e5e7eb)',
          flexShrink: 0,
        }}>
          {imgError ? (
            <div style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                <circle cx="8.5" cy="8.5" r="1.5"/>
                <polyline points="21 15 16 10 5 21"/>
              </svg>
            </div>
          ) : (
            <img
              src={product.image}
              alt={product.title}
              onError={() => setImgError(true)}
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center top',
                transition: `transform var(--duration-slow) var(--ease-out)`,
                transform: isHovered ? 'scale(1.06)' : 'scale(1)',
              }}
            />
          )}

          {/* Out of stock overlay */}
          {product.inventory === 0 && (
            <div style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(0,0,0,0.35)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 2,
            }}>
              <span style={{
                background: 'rgba(220,38,38,0.9)',
                color: 'white',
                fontSize: '11px',
                fontWeight: '700',
                padding: '4px 10px',
                borderRadius: '20px',
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
              }}>
                Out of Stock
              </span>
            </div>
          )}

          {/* Featured badge overlay on image */}
          {isFeatured && (
            <div style={{
              position: 'absolute',
              top: '10px',
              right: '10px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '3px',
              padding: '3px 8px',
              borderRadius: 'var(--radius-full)',
              background: 'rgba(217,119,6,0.92)',
              backdropFilter: 'blur(4px)',
              color: 'white',
              fontSize: '11px',
              fontWeight: 'var(--weight-semibold)',
              boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
              animation: 'badgePop var(--duration-slow) var(--ease-spring) both',
            }}>
              <svg width="10" height="10" viewBox="0 0 24 24" fill="white" stroke="none">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
              </svg>
              Featured
            </div>
          )}

          {/* Category chip */}
          <div style={{
            position: 'absolute',
            bottom: '10px',
            left: '10px',
            padding: '3px 8px',
            borderRadius: 'var(--radius-full)',
            background: 'rgba(255,255,255,0.88)',
            backdropFilter: 'blur(4px)',
            fontSize: '11px',
            fontWeight: 'var(--weight-semibold)',
            color: 'var(--color-text-secondary)',
            boxShadow: '0 1px 4px rgba(0,0,0,0.1)',
          }}>
            {product.category}
          </div>
        </div>

        {/* Card Body */}
        <div style={{
          padding: 'var(--space-4)',
          display: 'flex',
          flexDirection: 'column',
          gap: 'var(--space-2)',
          flex: 1,
        }}>
          {/* Vendor */}
          <div style={{
            fontSize: 'var(--text-xs)',
            color: 'var(--color-text-tertiary)',
            fontWeight: 'var(--weight-medium)',
            textTransform: 'uppercase',
            letterSpacing: 'var(--tracking-wider)',
          }}>
            {product.vendor}
          </div>

          {/* Title */}
          <div style={{
            fontSize: 'var(--text-md)',
            fontWeight: 'var(--weight-semibold)',
            color: 'var(--color-text-primary)',
            letterSpacing: 'var(--tracking-tight)',
            lineHeight: 'var(--leading-snug)',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
          }}>
            {product.title}
          </div>

          {/* Price + Status row */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: 'auto',
            paddingTop: 'var(--space-2)',
          }}>
            <div style={{
              fontSize: 'var(--text-lg)',
              fontWeight: 'var(--weight-bold)',
              color: 'var(--color-primary)',
              letterSpacing: 'var(--tracking-tight)',
            }}>
              ${product.price.toFixed(2)}
            </div>

            <button
              onClick={handleToggleStatus}
              title={`Click to set as ${isActive ? 'Draft' : 'Active'}`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '4px',
                padding: '3px 8px',
                borderRadius: 'var(--radius-full)',
                fontSize: 'var(--text-xs)',
                fontWeight: 'var(--weight-semibold)',
                cursor: 'pointer',
                border: 'none',
                background: isActive ? 'var(--color-success-bg)' : '#f3f4f6',
                color: isActive ? 'var(--color-success)' : 'var(--color-text-secondary)',
                transition: `all var(--duration-fast) var(--ease-out)`,
              }}
            >
              <svg width="6" height="6" viewBox="0 0 10 10">
                <circle cx="5" cy="5" r="5" fill={isActive ? 'var(--color-success)' : '#9ca3af'}/>
              </svg>
              {product.status}
            </button>
          </div>

          {/* Inventory */}
          <div style={{
            fontSize: 'var(--text-xs)',
            color: product.inventory === 0
              ? 'var(--color-danger)'
              : product.inventory < 20
                ? 'var(--color-warning)'
                : 'var(--color-text-tertiary)',
            fontWeight: 'var(--weight-medium)',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
          }}>
            {product.inventory === 0 && (
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--color-danger)" strokeWidth="2" strokeLinecap="round">
                <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
                <line x1="12" y1="9" x2="12" y2="13"/>
                <line x1="12" y1="17" x2="12.01" y2="17"/>
              </svg>
            )}
            {product.inventory} in stock
          </div>

          {/* Divider */}
          <div style={{
            height: '1px',
            background: 'var(--color-border-subtle)',
            margin: 'var(--space-1) 0',
          }} />

          {/* Toggle row */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}>
            <span style={{
              fontSize: 'var(--text-xs)',
              color: isFeatured ? 'var(--color-primary)' : 'var(--color-text-secondary)',
              fontWeight: isFeatured ? 'var(--weight-medium)' : 'var(--weight-regular)',
            }}>
              {isFeatured ? 'Featured' : 'Mark as Featured'}
            </span>

            {/* Toggle Switch */}
            <div
              onClick={handleToggleFeatured}
              role="switch"
              aria-checked={isFeatured}
              aria-label={`Toggle featured for ${product.title}`}
              tabIndex={0}
              onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && handleToggleFeatured()}
              style={{
                width: '38px',
                height: '22px',
                borderRadius: 'var(--radius-full)',
                background: isFeatured
                  ? 'linear-gradient(135deg, var(--color-primary), #00a878)'
                  : '#d1d5db',
                position: 'relative',
                cursor: 'pointer',
                transition: `background var(--duration-normal) var(--ease-out)`,
                boxShadow: isFeatured
                  ? '0 2px 8px rgba(0,128,96,0.35)'
                  : 'inset 0 1px 3px rgba(0,0,0,0.1)',
                animation: isToggling ? 'toggleOn 300ms var(--ease-spring)' : 'none',
                flexShrink: 0,
              }}
            >
              <div style={{
                position: 'absolute',
                top: '3px',
                left: isFeatured ? '19px' : '3px',
                width: '16px',
                height: '16px',
                borderRadius: '50%',
                background: 'white',
                transition: `left var(--duration-normal) var(--ease-spring)`,
                boxShadow: '0 1px 4px rgba(0,0,0,0.2)',
              }} />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      role="article"
      aria-label={product.title}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        background: isFeatured
          ? 'linear-gradient(135deg, #f0faf6 0%, #f7fdfb 100%)'
          : 'var(--color-surface)',
        border: isHovered
          ? isFeatured
            ? '1.5px solid var(--color-primary)'
            : '1px solid #d1d5db'
          : isFeatured
            ? '1.5px solid var(--color-primary)'
            : '1px solid var(--color-border)',
        borderRadius: 'var(--radius-xl)',
        padding: width < 640
          ? 'var(--space-3)'
          : compact
            ? 'var(--space-3) var(--space-4)'
            : 'var(--space-5) var(--space-5) var(--space-5) var(--space-6)',
        display: 'flex',
        alignItems: 'center',
        gap: width < 640 ? 'var(--space-3)' : 'var(--space-4)',
        transition: `all var(--duration-normal) var(--ease-out)`,
        boxShadow: isHovered
          ? 'var(--shadow-card-hover)'
          : isFeatured
            ? '0 2px 12px rgba(0,128,96,0.10)'
            : 'var(--shadow-card)',
        transform: isHovered ? 'translateY(-2px)' : 'translateY(0)',
        animation: 'fadeInUp var(--duration-slow) var(--ease-out) both',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Featured left accent bar */}
      {isFeatured && (
        <div style={{
          position: 'absolute',
          left: 0,
          top: 0,
          bottom: 0,
          width: '4px',
          background: 'linear-gradient(180deg, #008060 0%, #00c896 100%)',
          borderRadius: 'var(--radius-xl) 0 0 var(--radius-xl)',
        }} />
      )}

      {/* Product Image */}
      <div style={{
        flexShrink: 0,
        position: 'relative',
      }}>
        {imgError ? (
          <div style={{
            width: compact
              ? '52px'
              : width < 640 ? '60px' : '88px',
            height: compact
              ? '52px'
              : width < 640 ? '60px' : '88px',
            borderRadius: 'var(--radius-lg)',
            background: 'linear-gradient(135deg, #f3f4f6, #e5e7eb)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
              <circle cx="8.5" cy="8.5" r="1.5"/>
              <polyline points="21 15 16 10 5 21"/>
            </svg>
          </div>
        ) : (
          <img
            src={product.image}
            alt={product.title}
            onError={() => setImgError(true)}
            style={{
              width: compact
                ? '52px'
                : width < 640 ? '60px' : '88px',
              height: compact
                ? '52px'
                : width < 640 ? '60px' : '88px',
              objectFit: 'cover',
              borderRadius: 'var(--radius-lg)',
              flexShrink: 0,
              transition: `transform var(--duration-normal) var(--ease-out)`,
              transform: isHovered && !compact ? 'scale(1.04)' : 'scale(1)',
            }}
          />
        )}

        {/* Featured star overlay on image */}
        {isFeatured && !compact && (
          <div style={{
            position: 'absolute',
            top: '-4px',
            right: '-4px',
            width: '18px',
            height: '18px',
            borderRadius: '50%',
            background: 'var(--color-featured-gold)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '10px',
            boxShadow: '0 2px 4px rgba(217,119,6,0.3)',
            animation: 'badgePop var(--duration-slow) var(--ease-spring) both',
          }}>
            ⭐
          </div>
        )}
      </div>

      {/* Product Info — middle section */}
      <div style={{
        flex: 1,
        minWidth: 0,
        display: 'flex',
        flexDirection: 'column',
        gap: compact ? 'var(--space-1)' : 'var(--space-2)',
      }}>
        {/* Title */}
        <div style={{
          fontSize: compact ? 'var(--text-sm)' : 'var(--text-md)',
          fontWeight: 'var(--weight-semibold)',
          color: 'var(--color-text-primary)',
          letterSpacing: 'var(--tracking-tight)',
          lineHeight: 'var(--leading-snug)',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
        }}>
          {product.title}
        </div>

        {/* Vendor + Category */}
        <div style={{
          fontSize: 'var(--text-xs)',
          color: 'var(--color-text-tertiary)',
          fontWeight: 'var(--weight-medium)',
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--space-1)',
        }}>
          <span>{product.vendor}</span>
          <span style={{
            width: '3px',
            height: '3px',
            borderRadius: '50%',
            background: 'var(--color-text-tertiary)',
            flexShrink: 0,
            display: 'inline-block',
          }} />
          <span>{product.category}</span>
        </div>

        {/* Description — only in full view */}
        {!compact && (
          <div style={{
            fontSize: 'var(--text-sm)',
            color: 'var(--color-text-secondary)',
            lineHeight: 'var(--leading-relaxed)',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            maxWidth: '520px',
          }}>
            {product.description}
          </div>
        )}

        {/* Status Badge — clickable */}
        <div>
          <button
            onClick={handleToggleStatus}
            title={`Click to set as ${isActive ? 'Draft' : 'Active'}`}
            aria-label={`Status: ${product.status}. Click to toggle`}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              padding: '3px 10px',
              borderRadius: 'var(--radius-full)',
              fontSize: 'var(--text-xs)',
              fontWeight: 'var(--weight-semibold)',
              cursor: 'pointer',
              border: 'none',
              transition: `all var(--duration-fast) var(--ease-out)`,
              background: isActive ? 'var(--color-success-bg)' : '#f3f4f6',
              color: isActive ? 'var(--color-success)' : 'var(--color-text-secondary)',
              outline: 'none',
              letterSpacing: 'var(--tracking-wide)',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = isActive ? '#d4eddf' : '#e5e7eb';
              e.currentTarget.style.transform = 'scale(1.03)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = isActive
                ? 'var(--color-success-bg)'
                : '#f3f4f6';
              e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            <svg width="7" height="7" viewBox="0 0 10 10" style={{ flexShrink: 0 }}>
              <circle cx="5" cy="5" r="5" fill={isActive ? 'var(--color-success)' : '#9ca3af'}/>
            </svg>
            {product.status}
          </button>
        </div>
      </div>

      {/* Right Section — price + inventory + toggle */}
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        gap: 'var(--space-2)',
        flexShrink: 0,
        minWidth: compact
          ? '80px'
          : width < 640 ? '90px' : '140px',
      }}>
        {/* Price */}
        <div style={{
          fontSize: compact ? 'var(--text-md)' : 'var(--text-xl)',
          fontWeight: 'var(--weight-bold)',
          color: 'var(--color-primary)',
          letterSpacing: 'var(--tracking-tight)',
          lineHeight: 1,
        }}>
          ${product.price.toFixed(2)}
        </div>

        {/* Inventory */}
        {!compact && (
          <div style={{
            fontSize: 'var(--text-xs)',
            color: product.inventory === 0
              ? 'var(--color-danger)'
              : product.inventory < 20
                ? 'var(--color-warning)'
                : 'var(--color-text-tertiary)',
            fontWeight: 'var(--weight-medium)',
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
          }}>
            <span>{product.inventory === 0 ? '⚠️' : product.inventory < 20 ? '⚡' : ''}</span>
            {product.inventory} in stock
          </div>
        )}

        {/* Featured Badge */}
        {isFeatured && (
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '3px',
            padding: '2px 8px',
            borderRadius: 'var(--radius-full)',
            fontSize: 'var(--text-xs)',
            fontWeight: 'var(--weight-semibold)',
            background: 'var(--color-featured-gold-light)',
            color: 'var(--color-featured-gold)',
            border: '1px solid var(--color-featured-gold-border)',
            animation: 'badgePop var(--duration-slow) var(--ease-spring) both',
            letterSpacing: 'var(--tracking-wide)',
          }}>
            ⭐ Featured
          </div>
        )}

        {/* Toggle Switch */}
        <div
          onClick={handleToggleFeatured}
          role="switch"
          aria-checked={isFeatured}
          aria-label={`Toggle featured for ${product.title}`}
          tabIndex={0}
          onKeyDown={e => e.key === 'Enter' || e.key === ' ' ? handleToggleFeatured() : null}
          style={{
            width: '42px',
            height: '24px',
            borderRadius: 'var(--radius-full)',
            background: isFeatured
              ? 'linear-gradient(135deg, var(--color-primary), #00a878)'
              : '#d1d5db',
            position: 'relative',
            cursor: 'pointer',
            transition: `background var(--duration-normal) var(--ease-out)`,
            boxShadow: isFeatured
              ? '0 2px 8px rgba(0,128,96,0.35)'
              : 'inset 0 1px 3px rgba(0,0,0,0.1)',
            animation: isToggling ? 'toggleOn 300ms var(--ease-spring)' : 'none',
            flexShrink: 0,
          }}
        >
          <div style={{
            position: 'absolute',
            top: '3px',
            left: isFeatured ? '21px' : '3px',
            width: '18px',
            height: '18px',
            borderRadius: '50%',
            background: 'white',
            transition: `left var(--duration-normal) var(--ease-spring)`,
            boxShadow: '0 1px 4px rgba(0,0,0,0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '8px',
          }}>
            {isFeatured ? '★' : ''}
          </div>
        </div>
      </div>
    </div>
  );
}
