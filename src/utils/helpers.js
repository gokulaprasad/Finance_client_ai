import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Merge Tailwind CSS classes with proper precedence
 * @param  {...any} inputs - Class values to merge
 * @returns {string} - Merged class string
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

/**
 * Format number as currency
 * @param {number} amount - Amount to format
 * @param {string} currency - Currency code (default: USD)
 * @returns {string} - Formatted currency string
 */
export function formatCurrency(amount, currency = 'INR') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(amount || 0);
}

/**
 * Format date to readable string
 * @param {string|Date} date - Date to format
 * @param {object} options - Intl.DateTimeFormat options
 * @returns {string} - Formatted date string
 */
export function formatDate(date, options = {}) {
  if (!date) return '';
  
  const defaultOptions = {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    ...options
  };
  
  return new Intl.DateTimeFormat('en-US', defaultOptions).format(new Date(date));
}

/**
 * Format date to relative time (e.g., "2 days ago")
 * @param {string|Date} date - Date to format
 * @returns {string} - Relative time string
 */
export function formatRelativeTime(date) {
  if (!date) return '';
  
  const now = new Date();
  const then = new Date(date);
  const diffInSeconds = Math.floor((now - then) / 1000);
  
  if (diffInSeconds < 60) return 'just now';
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
  if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)}d ago`;
  
  return formatDate(date);
}

/**
 * Format percentage
 * @param {number} value - Value to format as percentage
 * @param {number} decimals - Number of decimal places
 * @returns {string} - Formatted percentage
 */
export function formatPercentage(value, decimals = 1) {
  return `${(value || 0).toFixed(decimals)}%`;
}

/**
 * Format large numbers (K, M, B)
 * @param {number} num - Number to format
 * @returns {string} - Formatted number
 */
export function formatNumber(num) {
  if (num === null || num === undefined) return '0';
  
  if (num >= 1000000000) {
    return (num / 1000000000).toFixed(1) + 'B';
  }
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString();
}

/**
 * Calculate percentage change
 * @param {number} current - Current value
 * @param {number} previous - Previous value
 * @returns {number} - Percentage change
 */
export function calculatePercentageChange(current, previous) {
  if (!previous || previous === 0) return 0;
  return ((current - previous) / previous) * 100;
}

/**
 * Truncate text with ellipsis
 * @param {string} text - Text to truncate
 * @param {number} maxLength - Maximum length
 * @returns {string} - Truncated text
 */
export function truncateText(text, maxLength = 50) {
  if (!text || text.length <= maxLength) return text;
  return text.substring(0, maxLength).trim() + '...';
}

/**
 * Generate a random color from a predefined palette
 * @param {number} index - Index for deterministic color selection
 * @returns {string} - Hex color code
 */
export function getChartColor(index) {
  const colors = [
    '#6366F1', // Indigo
    '#8B5CF6', // Violet
    '#EC4899', // Pink
    '#F43F5E', // Rose
    '#F59E0B', // Amber
    '#10B981', // Emerald
    '#06B6D4', // Cyan
    '#3B82F6', // Blue
    '#84CC16', // Lime
    '#F97316', // Orange
  ];
  return colors[index % colors.length];
}

/**
 * Get category icon and color mapping
 * @param {string} category - Category name
 * @returns {Object} - Icon name and color
 */
export function getCategoryMeta(category) {
  const categories = {
    // Income
    salary: { icon: 'Briefcase', color: '#10B981', label: 'Salary' },
    freelance: { icon: 'Laptop', color: '#3B82F6', label: 'Freelance' },
    investment: { icon: 'TrendingUp', color: '#8B5CF6', label: 'Investment' },
    gift: { icon: 'Gift', color: '#EC4899', label: 'Gift' },
    refund: { icon: 'RotateCcw', color: '#06B6D4', label: 'Refund' },
    other_income: { icon: 'PlusCircle', color: '#6B7280', label: 'Other Income' },
    
    // Expenses
    housing: { icon: 'Home', color: '#6366F1', label: 'Housing' },
    food: { icon: 'Utensils', color: '#F59E0B', label: 'Food' },
    transportation: { icon: 'Car', color: '#3B82F6', label: 'Transportation' },
    utilities: { icon: 'Zap', color: '#F59E0B', label: 'Utilities' },
    healthcare: { icon: 'Heart', color: '#EF4444', label: 'Healthcare' },
    entertainment: { icon: 'Film', color: '#8B5CF6', label: 'Entertainment' },
    shopping: { icon: 'ShoppingBag', color: '#EC4899', label: 'Shopping' },
    education: { icon: 'BookOpen', color: '#06B6D4', label: 'Education' },
    travel: { icon: 'Plane', color: '#10B981', label: 'Travel' },
    insurance: { icon: 'Shield', color: '#6366F1', label: 'Insurance' },
    debt: { icon: 'CreditCard', color: '#F43F5E', label: 'Debt' },
    savings: { icon: 'PiggyBank', color: '#10B981', label: 'Savings' },
    investment_expense: { icon: 'BarChart3', color: '#8B5CF6', label: 'Investment' },
    other_expense: { icon: 'MoreHorizontal', color: '#6B7280', label: 'Other' },
  };
  
  return categories[category] || { icon: 'Circle', color: '#6B7280', label: category };
}

/**
 * Debounce function
 * @param {Function} func - Function to debounce
 * @param {number} wait - Milliseconds to wait
 * @returns {Function} - Debounced function
 */
export function debounce(func, wait = 300) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} - Is valid email
 */
export function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Generate initials from name
 * @param {string} name - Full name
 * @returns {string} - Initials (up to 2 characters)
 */
export function getInitials(name) {
  if (!name) return '?';
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}
