/**
 * Actions data module demonstrating themed verb collections
 * 
 * This module shows how to organize related data by functionality:
 * - Each theme has appropriate action verbs that match its tone
 * - Consistent structure across all themes enables polymorphic usage
 * - Private helper functions demonstrate encapsulation within modules
 */

// Inspirational actions - empowering and motivational verbs
const inspirational = [
  'achieve', 'transform', 'inspire', 'overcome', 'flourish', 'excel',
  'breakthrough', 'unleash', 'ignite', 'elevate', 'manifest', 'conquer',
  'rise above', 'soar beyond', 'transcend', 'revolutionize', 'illuminate',
  'amplify', 'cultivate', 'harness', 'embrace', 'pursue', 'create',
  'build', 'expand', 'strengthen', 'empower', 'discover'
];

// Astrology actions - mystical and cosmic verbs
const astrology = [
  'align with', 'channel', 'receive', 'harmonize', 'attune to',
  'resonate with', 'flow with', 'embrace', 'welcome', 'integrate',
  'activate', 'awaken', 'connect to', 'tune into', 'surrender to',
  'dance with', 'honor', 'celebrate', 'invoke', 'manifest through',
  'embody', 'reflect', 'absorb', 'radiate', 'commune with',
  'synchronize with', 'balance', 'ground'
];

// Jokes actions - humorous and relatable verbs
const jokes = [
  'struggle with', 'battle', 'survive', 'endure', 'wrestle with',
  'negotiate with', 'outsmart', 'defeat', 'tame', 'decode',
  'master', 'confront', 'avoid', 'escape from', 'hide from',
  'befriend', 'understand', 'tolerate', 'embrace the chaos of',
  'make peace with', 'laugh at', 'question', 'investigate',
  'solve the mystery of', 'adapt to', 'cope with', 'navigate'
];

/**
 * Private helper function demonstrating encapsulation
 * This function is not exported, showing how modules can have internal logic
 */
function validateTheme(theme) {
  const validThemes = ['inspirational', 'astrology', 'jokes'];
  return validThemes.includes(theme);
}

/**
 * Export object with methods demonstrating different module patterns:
 * - Direct property access
 * - Method-based access with validation
 * - Utility functions for module introspection
 */
module.exports = {
  inspirational,
  astrology,
  jokes,
  
  // Safe getter method with validation
  getByTheme: function(theme) {
    if (!validateTheme(theme)) {
      throw new Error(`Invalid theme: ${theme}. Available themes: ${this.getThemes().join(', ')}`);
    }
    return this[theme];
  },
  
  // Random action selector for a given theme
  getRandomAction: function(theme) {
    const actions = this.getByTheme(theme);
    return actions[Math.floor(Math.random() * actions.length)];
  },
  
  // Introspection method
  getThemes: function() {
    return Object.keys(this).filter(key => Array.isArray(this[key]));
  },
  
  // Get total count across all themes
  getTotalCount: function() {
    return this.getThemes().reduce((total, theme) => total + this[theme].length, 0);
  }
};