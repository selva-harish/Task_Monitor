/**
 * TaskPilot Enterprise — Input Validation Utilities
 */

const validation = {
  isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  },

  isValidPhone(phone) {
    // Validates formats like +123456789, 555-1234, etc.
    const re = /^[\d\s\-+\(\)]{7,20}$/;
    return re.test(phone);
  },

  isNotEmpty(value) {
    return value !== undefined && value !== null && value.trim() !== '';
  },

  hasMinLength(value, len) {
    return value && value.length >= len;
  }
};
