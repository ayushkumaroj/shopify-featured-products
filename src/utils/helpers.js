/**
 * Utility functions for formatting and data manipulation.
 * @module helpers
 */

/**
 * Format price with currency symbol
 * @param {number} price
 * @param {string} currency - e.g. "USD"
 * @returns {string} - e.g. "$29.99"
 */
export function formatPrice(price, currency = 'USD') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
  }).format(price);
}

/**
 * Format date string to readable format
 * @param {string} dateString - ISO date string
 * @returns {string} - e.g. "Jan 15, 2024"
 */
export function formatDate(dateString) {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
}

/**
 * Truncate text to a given length and add ellipsis
 * @param {string} text
 * @param {number} maxLength - default 80
 * @returns {string}
 */
export function truncateText(text, maxLength = 80) {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + '...';
}

/**
 * Get status tone for Polaris badge
 * @param {string} status - "Active" | "Draft" | "Archived"
 * @returns {string} - Polaris tone value
 */
export function getStatusTone(status) {
  switch (status) {
    case 'Active':
      return 'success';
    case 'Draft':
      return 'info';
    case 'Archived':
      return 'critical';
    default:
      return 'default';
  }
}

/**
 * Calculate percentage of featured products
 * @param {number} featuredCount
 * @param {number} totalCount
 * @returns {string} - e.g. "20%"
 */
export function getFeaturedPercentage(featuredCount, totalCount) {
  if (totalCount === 0) return '0%';
  const percentage = Math.round((featuredCount / totalCount) * 100);
  return `${percentage}%`;
}

/**
 * Debounce a function call
 * @param {Function} fn
 * @param {number} delay - ms
 * @returns {Function}
 */
export function debounce(fn, delay = 300) {
  let timeoutId;
  return function (...args) {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
    timeoutId = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}
