/**
 * Subject data module demonstrating CommonJS exports and data encapsulation
 * 
 * This module exports themed arrays of subjects, showcasing:
 * - Module pattern: each theme is a separate, encapsulated dataset
 * - Data organization: related subjects grouped by theme
 * - CommonJS syntax: module.exports for Node.js compatibility
 */

// Inspirational theme subjects - focus on growth and achievement
const inspirational = [
  'dreams', 'goals', 'success', 'courage', 'determination', 'passion',
  'creativity', 'innovation', 'leadership', 'wisdom', 'growth mindset',
  'resilience', 'potential', 'vision', 'purpose', 'excellence',
  'breakthrough', 'transformation', 'mastery', 'confidence', 'inspiration',
  'achievement', 'progress', 'momentum', 'opportunity'
];

// Astrology theme subjects - celestial and mystical elements
const astrology = [
  'Mercury retrograde', 'full moon', 'rising sign', 'Venus alignment',
  'cosmic energy', 'star charts', 'zodiac signs', 'planetary transit',
  'lunar eclipse', 'solar return', 'birth chart', 'constellation',
  'celestial bodies', 'astrological houses', 'moon phases', 'Saturn return',
  'Jupiter expansion', 'Mars energy', 'divine timing', 'cosmic shift',
  'spiritual awakening', 'karmic lessons', 'soul purpose', 'universal flow',
  'energy alignment'
];

// Jokes theme subjects - everyday situations and relatable topics
const jokes = [
  'Monday mornings', 'coffee addiction', 'Wi-Fi problems', 'autocorrect fails',
  'shopping carts', 'parking spots', 'pizza delivery', 'social media',
  'weather forecasts', 'traffic jams', 'alarm clocks', 'remote controls',
  'password requirements', 'battery life', 'group projects', 'diet plans',
  'exercise routines', 'cooking disasters', 'home repairs', 'pet behavior',
  'online meetings', 'tech support', 'grocery shopping', 'weekend plans',
  'fashion trends'
];

/**
 * Data encapsulation pattern: Export an object with themed collections
 * This demonstrates separation of concerns - each theme maintains its own data
 * while providing a consistent interface for access
 */
module.exports = {
  inspirational,
  astrology,
  jokes,
  
  // Utility method to get all subjects from a specific theme
  getByTheme: function(theme) {
    return this[theme] || [];
  },
  
  // Utility method to get available themes
  getThemes: function() {
    return Object.keys(this).filter(key => Array.isArray(this[key]));
  }
};