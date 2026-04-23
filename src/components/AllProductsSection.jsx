/**
 * AllProductsSection - Premium Product List with Controls
 * Designed with Fitts's Law, Hick's Law, and cognitive load theory
 * Search debounced, controls grouped by function, empty states designed
 */

import React, { useRef, useState, useEffect } from 'react';
import { useProducts } from '../context/ProductContext';
import ProductCard from './ProductCard';
import { useWindowSize } from '../hooks/useWindowSize';

export default function AllProductsSection({ addToast, viewMode, onViewModeChange }) {
  const { filteredProducts, totalProducts, featuredCount, activeCount, dispatch, state } = useProducts();
  const { width } = useWindowSize();
  const [searchValue, setSearchValue] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const debounceRef = useRef(null);
  const sectionRef = useRef(null);
  const searchRef = useRef(null);
  const draftCount = totalProducts - activeCount;

  // Intersection Observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // Debounced search
  function handleSearch(value) {
    setSearchValue(value);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      dispatch({ type: 'SET_SEARCH', payload: value });
    }, 300);
  }

  function handleReset() {
    setSearchValue('');
    dispatch({ type: 'RESET_ALL' });
    if (searchRef.current) searchRef.current.focus();
  }

  const isFiltered = searchValue !== '' || (state && state.filter !== 'all') || (state && state.sortBy !== 'default');
  const showingAll = filteredProducts.length === totalProducts;

  const GridIcon = ({ active }) => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
      stroke={active ? 'var(--color-primary)' : 'var(--color-text-tertiary)'}
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7"/>
      <rect x="14" y="3" width="7" height="7"/>
      <rect x="3" y="14" width="7" height="7"/>
      <rect x="14" y="14" width="7" height="7"/>
    </svg>
  );

  const ListIcon = ({ active }) => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
      stroke={active ? 'var(--color-primary)' : 'var(--color-text-tertiary)'}
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="8" y1="6" x2="21" y2="6"/>
      <line x1="8" y1="12" x2="21" y2="12"/>
      <line x1="8" y1="18" x2="21" y2="18"/>
      <line x1="3" y1="6" x2="3.01" y2="6"/>
      <line x1="3" y1="12" x2="3.01" y2="12"/>
      <line x1="3" y1="18" x2="3.01" y2="18"/>
    </svg>
  );

  return (
    <section
      ref={sectionRef}
      aria-label="All products section"
      style={{
        background: 'var(--color-surface)',
        border: '1px solid var(--color-border)',
        borderRadius: 'var(--radius-2xl)',
        overflow: 'hidden',
        boxShadow: 'var(--shadow-card)',
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(24px)',
        transition: 'opacity 0.5s var(--ease-out) 0.1s, transform 0.5s var(--ease-out) 0.1s',
      }}
    >
      {/* Section Header */}
      <div style={{
        padding: width < 640
          ? 'var(--space-4) var(--space-4) 0'
          : 'var(--space-6) var(--space-6) 0',
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        marginBottom: 'var(--space-5)',
      }}>
        <div>
          <h2 style={{
            fontSize: 'var(--text-xl)',
            fontWeight: 'var(--weight-bold)',
            color: 'var(--color-text-primary)',
            letterSpacing: 'var(--tracking-tight)',
            lineHeight: 'var(--leading-tight)',
            marginBottom: 'var(--space-1)',
          }}>
            All Products
          </h2>
          <p style={{
            fontSize: 'var(--text-sm)',
            color: 'var(--color-text-tertiary)',
            fontWeight: 'var(--weight-regular)',
          }}>
            {isFiltered
              ? `Showing ${filteredProducts.length} of ${totalProducts} products`
              : `${totalProducts} products total`}
          </p>
        </div>

        {/* Reset button - only when filtered */}
        {isFiltered && (
          <button
            onClick={handleReset}
            aria-label="Reset all filters"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 'var(--space-1)',
              padding: 'var(--space-2) var(--space-3)',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--color-border)',
              background: 'var(--color-surface)',
              color: 'var(--color-text-secondary)',
              fontSize: 'var(--text-sm)',
              fontWeight: 'var(--weight-medium)',
              cursor: 'pointer',
              transition: `all var(--duration-fast) var(--ease-out)`,
              animation: 'scaleIn var(--duration-normal) var(--ease-spring) both',
              whiteSpace: 'nowrap',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = '#fef2f2';
              e.currentTarget.style.color = 'var(--color-danger)';
              e.currentTarget.style.borderColor = 'var(--color-danger-border)';
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'var(--color-surface)';
              e.currentTarget.style.color = 'var(--color-text-secondary)';
              e.currentTarget.style.borderColor = 'var(--color-border)';
            }}
          >
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
              <line x1="18" y1="6" x2="6" y2="18"/>
              <line x1="6" y1="6" x2="18" y2="18"/>
            </svg>
            Reset Filters
          </button>
        )}
      </div>

      {/* Controls Row */}
      <div style={{
        padding: width < 640
          ? '0 var(--space-4) var(--space-4)'
          : '0 var(--space-6) var(--space-5)',
        display: 'flex',
        gap: 'var(--space-2)',
        alignItems: 'center',
        flexWrap: 'wrap',
        marginBottom: 'var(--space-4)',
      }}>
        {/* Search Input */}
        <div style={{
          flex: width < 640 ? '0 0 100%' : 1,
          minWidth: width < 640 ? '100%' : '200px',
          position: 'relative',
          order: width < 640 ? -1 : 0,
        }}>
          {/* Search Icon */}
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke={isFocused ? 'var(--color-primary)' : 'var(--color-text-tertiary)'}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{
              position: 'absolute',
              left: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              pointerEvents: 'none',
              transition: 'stroke 0.15s ease',
            }}
          >
            <circle cx="11" cy="11" r="8"/>
            <line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          <input
            ref={searchRef}
            type="text"
            value={searchValue}
            placeholder="Search products..."
            onChange={e => handleSearch(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            aria-label="Search products"
            style={{
              width: '100%',
              padding: '10px 12px 10px 36px',
              border: isFocused
                ? '1.5px solid var(--color-primary)'
                : '1px solid var(--color-border)',
              borderRadius: 'var(--radius-lg)',
              fontSize: 'var(--text-sm)',
              color: 'var(--color-text-primary)',
              background: isFocused ? 'white' : 'var(--color-bg-subtle)',
              outline: 'none',
              transition: `all var(--duration-fast) var(--ease-out)`,
              boxShadow: isFocused ? 'var(--shadow-input-focus)' : 'none',
            }}
          />
          {/* Clear search button */}
          {searchValue && (
            <button
              onClick={() => handleSearch('')}
              style={{
                position: 'absolute',
                right: '10px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'var(--color-border)',
                border: 'none',
                borderRadius: '50%',
                width: '18px',
                height: '18px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '10px',
                color: 'var(--color-text-secondary)',
                cursor: 'pointer',
                lineHeight: 1,
              }}
            >
              ✕
            </button>
          )}
        </div>

        {/* Filter Select */}
        <div style={{ position: 'relative', minWidth: '160px' }}>
          <select
            onChange={e => dispatch({ type: 'SET_FILTER', payload: e.target.value })}
            value={state?.filter || 'all'}
            aria-label="Filter products"
            style={{
              width: '100%',
              padding: '10px 32px 10px 12px',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-lg)',
              fontSize: 'var(--text-sm)',
              color: 'var(--color-text-primary)',
              background: 'var(--color-bg-subtle)',
              cursor: 'pointer',
              outline: 'none',
              appearance: 'none',
              fontFamily: 'var(--font-family)',
              fontWeight: 'var(--weight-medium)',
              transition: `border-color var(--duration-fast) var(--ease-out)`,
            }}
            onFocus={e => e.target.style.borderColor = 'var(--color-primary)'}
            onBlur={e => e.target.style.borderColor = 'var(--color-border)'}
          >
            <option value="all">All Products ({totalProducts})</option>
            <option value="featured">⭐ Featured ({featuredCount})</option>
            <option value="active">✅ Active ({activeCount})</option>
            <option value="draft">📝 Draft ({draftCount})</option>
          </select>
          {/* Custom dropdown arrow */}
          <div style={{
            position: 'absolute',
            right: '10px',
            top: '50%',
            transform: 'translateY(-50%)',
            pointerEvents: 'none',
            fontSize: '10px',
            color: 'var(--color-text-tertiary)',
          }}>
            ▼
          </div>
        </div>

        {/* Sort Select */}
        <div style={{ position: 'relative', minWidth: '175px' }}>
          <select
            onChange={e => dispatch({ type: 'SET_SORT', payload: e.target.value })}
            value={state?.sortBy || 'default'}
            aria-label="Sort products"
            style={{
              width: '100%',
              padding: '10px 32px 10px 12px',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-lg)',
              fontSize: 'var(--text-sm)',
              color: 'var(--color-text-primary)',
              background: 'var(--color-bg-subtle)',
              cursor: 'pointer',
              outline: 'none',
              appearance: 'none',
              fontFamily: 'var(--font-family)',
              fontWeight: 'var(--weight-medium)',
              transition: `border-color var(--duration-fast) var(--ease-out)`,
            }}
            onFocus={e => e.target.style.borderColor = 'var(--color-primary)'}
            onBlur={e => e.target.style.borderColor = 'var(--color-border)'}
          >
            <option value="default">↕ Default Order</option>
            <option value="price_asc">↑ Price: Low to High</option>
            <option value="price_desc">↓ Price: High to Low</option>
            <option value="name_asc">A→Z Name</option>
          </select>
          <div style={{
            position: 'absolute',
            right: '10px',
            top: '50%',
            transform: 'translateY(-50%)',
            pointerEvents: 'none',
            fontSize: '10px',
            color: 'var(--color-text-tertiary)',
          }}>
            ▼
          </div>
        </div>

        {/* View Mode Toggle */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--space-2)',
          flexShrink: 0,
        }}>
          <span style={{
            fontSize: 'var(--text-xs)',
            color: 'var(--color-text-tertiary)',
            fontWeight: 'var(--weight-medium)',
            whiteSpace: 'nowrap',
            letterSpacing: 'var(--tracking-wide)',
          }}>
            View
          </span>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            border: '1.5px solid var(--color-border)',
            borderRadius: 'var(--radius-lg)',
            overflow: 'hidden',
            flexShrink: 0,
            background: 'var(--color-bg)',
            boxShadow: 'var(--shadow-xs)',
          }}>
          <button
            onClick={() => onViewModeChange('grid')}
            aria-label="Grid view"
            title="Grid view"
            style={{
              width: '40px',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: 'none',
              borderRight: '1px solid var(--color-border)',
              background: viewMode === 'grid'
                ? 'var(--color-primary)'
                : 'transparent',
              cursor: 'pointer',
              transition: `all var(--duration-fast) var(--ease-out)`,
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
              stroke={viewMode === 'grid' ? 'white' : 'var(--color-text-tertiary)'}
              strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="7" height="7"/>
              <rect x="14" y="3" width="7" height="7"/>
              <rect x="3" y="14" width="7" height="7"/>
              <rect x="14" y="14" width="7" height="7"/>
            </svg>
          </button>

          <button
            onClick={() => onViewModeChange('list')}
            aria-label="List view"
            title="List view"
            style={{
              width: '40px',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              border: 'none',
              background: viewMode === 'list'
                ? 'var(--color-primary)'
                : 'transparent',
              cursor: 'pointer',
              transition: `all var(--duration-fast) var(--ease-out)`,
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
              stroke={viewMode === 'list' ? 'white' : 'var(--color-text-tertiary)'}
              strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="8" y1="6" x2="21" y2="6"/>
              <line x1="8" y1="12" x2="21" y2="12"/>
              <line x1="8" y1="18" x2="21" y2="18"/>
              <line x1="3" y1="6" x2="3.01" y2="6"/>
              <line x1="3" y1="12" x2="3.01" y2="12"/>
              <line x1="3" y1="18" x2="3.01" y2="18"/>
            </svg>
          </button>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div style={{
        height: '1px',
        background: 'var(--color-border-subtle)',
        margin: '0 var(--space-6)',
        marginBottom: 'var(--space-5)',
      }} />

      {/* Products List */}
      <div
        aria-live="polite"
        style={{
          padding: '0 var(--space-6) var(--space-6)',
          display: 'flex',
          flexDirection: 'column',
          gap: 'var(--space-3)',
        }}
      >
        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            padding: 'var(--space-12) var(--space-6)',
            textAlign: 'center',
            animation: 'fadeIn var(--duration-slow) var(--ease-out) both',
          }}>
            <div style={{
              width: '64px',
              height: '64px',
              borderRadius: 'var(--radius-xl)',
              background: 'var(--color-warning-bg)',
              border: '1px solid var(--color-warning-border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 'var(--space-4)',
              boxShadow: 'var(--shadow-sm)',
            }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#b45309" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"/>
                <line x1="21" y1="21" x2="16.65" y2="16.65"/>
              </svg>
            </div>
            <h3 style={{
              fontSize: 'var(--text-lg)',
              fontWeight: 'var(--weight-semibold)',
              color: 'var(--color-text-primary)',
              marginBottom: 'var(--space-2)',
            }}>
              No products found
            </h3>
            <p style={{
              fontSize: 'var(--text-sm)',
              color: 'var(--color-text-secondary)',
              maxWidth: '280px',
              lineHeight: 'var(--leading-relaxed)',
              marginBottom: 'var(--space-5)',
            }}>
              No products match your current search or filters. Try adjusting your criteria.
            </p>
            <button
              onClick={handleReset}
              style={{
                padding: 'var(--space-2) var(--space-5)',
                borderRadius: 'var(--radius-lg)',
                border: 'none',
                background: 'var(--color-primary)',
                color: 'white',
                fontSize: 'var(--text-sm)',
                fontWeight: 'var(--weight-semibold)',
                cursor: 'pointer',
                boxShadow: '0 2px 8px rgba(0,128,96,0.3)',
                transition: `all var(--duration-fast) var(--ease-out)`,
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'var(--color-primary-hover)';
                e.currentTarget.style.transform = 'translateY(-1px)';
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'var(--color-primary)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              Clear all filters
            </button>
          </div>
        )}

        {/* Product Cards - Grid or List */}
        <div
          style={{
            display: viewMode === 'grid' ? 'grid' : 'flex',
            gridTemplateColumns: viewMode === 'grid'
              ? width < 640
                ? '1fr'
                : width < 1024
                  ? 'repeat(2, 1fr)'
                  : 'repeat(auto-fill, minmax(280px, 1fr))'
              : undefined,
            flexDirection: viewMode === 'list' ? 'column' : undefined,
            gap: viewMode === 'grid' ? 'var(--space-4)' : 'var(--space-3)',
            padding: width < 640
              ? '0 var(--space-4) var(--space-4)'
              : '0 var(--space-6) var(--space-6)',
          }}
        >
          {filteredProducts.map((product, index) => (
            <div
              key={product.id}
              style={{
                animation: `fadeInUp var(--duration-slow) var(--ease-out) ${Math.min(index * 50, 400)}ms both`,
                display: 'flex',
                flexDirection: 'column',
              }}
            >
              <ProductCard
                product={product}
                compact={false}
                grid={viewMode === 'grid'}
                addToast={addToast}
              />
            </div>
          ))}
          {/* Fill incomplete last row in grid mode */}
          {viewMode === 'grid' && filteredProducts.length % 3 !== 0 && (
            <>
              {Array.from({ length: 3 - (filteredProducts.length % 3) }).map((_, i) => (
                <div key={`placeholder-${i}`} style={{
                  visibility: 'hidden',
                  pointerEvents: 'none',
                }} />
              ))}
            </>
          )}
        </div>

        {/* Results summary */}
        {filteredProducts.length > 0 && isFiltered && (
          <div style={{
            textAlign: 'center',
            padding: 'var(--space-4)',
            fontSize: 'var(--text-xs)',
            color: 'var(--color-text-tertiary)',
            fontWeight: 'var(--weight-medium)',
            borderTop: '1px solid var(--color-border-subtle)',
            marginTop: 'var(--space-2)',
            letterSpacing: 'var(--tracking-wide)',
          }}>
            Showing {filteredProducts.length} of {totalProducts} products
          </div>
        )}

        {/* End of list marker */}
        {filteredProducts.length > 0 && showingAll && (
          <div style={{
            textAlign: 'center',
            padding: 'var(--space-4)',
            fontSize: 'var(--text-xs)',
            color: 'var(--color-text-tertiary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 'var(--space-2)',
          }}>
            <div style={{
              height: '1px',
              width: '40px',
              background: 'var(--color-border)',
            }} />
            <span>All {totalProducts} products shown</span>
            <div style={{
              height: '1px',
              width: '40px',
              background: 'var(--color-border)',
            }} />
          </div>
        )}
      </div>
    </section>
  );
}
