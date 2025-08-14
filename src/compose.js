/**
 * Message Composition Module - Pure Functions and Functional Programming
 * 
 * This module demonstrates key JavaScript concepts:
 * - Pure functions: no side effects, same input = same output
 * - Function composition: building complex behavior from simple functions
 * - Separation of concerns: composition logic separate from data
 * - Input validation and error handling
 * - Functional programming patterns in JavaScript
 */

// Import our data modules using CommonJS require syntax
const subjects = require('./data/subjects');
const actions = require('./data/actions');
const twists = require('./data/twists');

/**
 * Pure function to validate theme input
 * Returns boolean, no side effects, predictable output
 * 
 * @param {string} theme - The theme to validate
 * @returns {boolean} - True if theme is valid
 */
function isValidTheme(theme) {
  const validThemes = ['inspirational', 'astrology', 'jokes'];
  return typeof theme === 'string' && validThemes.includes(theme.toLowerCase());
}

/**
 * Pure function to normalize theme string
 * Handles case-insensitive input and returns consistent format
 * 
 * @param {string} theme - The theme to normalize
 * @returns {string} - Normalized theme string
 */
function normalizeTheme(theme) {
  if (typeof theme !== 'string') {
    throw new Error('Theme must be a string');
  }
  return theme.toLowerCase().trim();
}

/**
 * Seedable Random Number Generator
 * 
 * Implements a Linear Congruential Generator (LCG) for deterministic randomness.
 * This allows us to reproduce the same sequence of "random" numbers when given
 * the same seed value, which is crucial for testing and reproducible output.
 * 
 * LCG formula: next = (a * current + c) % m
 * Using parameters from Numerical Recipes: a=1664525, c=1013904223, m=2^32
 * 
 * Educational Note: Deterministic vs Non-deterministic behavior
 * - Non-deterministic: Math.random() produces different results each time
 * - Deterministic: Seeded generators produce predictable sequences
 * - Pure functions with controlled randomness maintain predictability for testing
 */
class SeededRandom {
  constructor(seed = null) {
    // Use current timestamp if no seed provided (non-deterministic fallback)
    this.seed = seed !== null ? seed : Date.now();
    this.current = this.seed;
  }
  
  /**
   * Generate next pseudo-random number between 0 and 1
   * Uses LCG algorithm for predictable sequence generation
   * 
   * @returns {number} - Pseudo-random number between 0 and 1
   */
  random() {
    // LCG parameters from Numerical Recipes
    const a = 1664525;
    const c = 1013904223;
    const m = Math.pow(2, 32);
    
    this.current = (a * this.current + c) % m;
    return this.current / m;
  }
  
  /**
   * Generate random integer between 0 (inclusive) and max (exclusive)
   * 
   * @param {number} max - Upper bound (exclusive)
   * @returns {number} - Random integer
   */
  randomInt(max) {
    return Math.floor(this.random() * max);
  }
}

/**
 * Module-level random generator instance
 * Allows us to maintain state while keeping functions pure from the outside
 */
let randomGenerator = new SeededRandom();

/**
 * Set seed for deterministic random number generation
 * This enables reproducible output for testing and consistent results
 * 
 * Educational Note: This demonstrates controlled side effects in functional programming
 * While the generator maintains internal state, the functions using it remain
 * predictable when given the same seed.
 * 
 * @param {number|null} seed - Seed value for random generation, null for non-deterministic
 */
function setSeed(seed) {
  randomGenerator = new SeededRandom(seed);
}

/**
 * Pure function to get random element from array
 * Now uses seeded random generator for deterministic behavior
 * Maintains backwards compatibility - functions work the same way
 * 
 * @param {Array} array - Array to select from
 * @param {Object} options - Options including noDuplicates and usedItems
 * @returns {*} - Random element from array
 */
function getRandomElement(array, options = {}) {
  if (!Array.isArray(array) || array.length === 0) {
    throw new Error('Input must be a non-empty array');
  }
  
  const { noDuplicates = false, usedItems = [] } = options;
  
  // If no duplicates requested, filter out already used items
  if (noDuplicates && usedItems.length > 0) {
    const availableItems = array.filter(item => !usedItems.includes(item));
    
    // If all items have been used, reset and use full array
    if (availableItems.length === 0) {
      console.warn('All items have been used, allowing duplicates to continue');
      return array[randomGenerator.randomInt(array.length)];
    }
    
    return availableItems[randomGenerator.randomInt(availableItems.length)];
  }
  
  return array[randomGenerator.randomInt(array.length)];
}

/**
 * Pure function to compose a basic message from components
 * Takes individual components and combines them into a coherent message
 * 
 * @param {string} subject - The subject of the message
 * @param {string} action - The action verb
 * @param {string} twist - The twist ending
 * @returns {string} - Composed message
 */
function composeMessage(subject, action, twist) {
  // Input validation - pure functions should validate their inputs
  if (typeof subject !== 'string' || typeof action !== 'string' || typeof twist !== 'string') {
    throw new Error('All message components must be strings');
  }
  
  // Simple composition - combine the parts with proper formatting
  const message = `Today you will ${action} ${subject} ${twist}`;
  
  // Capitalize first letter and ensure proper punctuation
  return message.charAt(0).toUpperCase() + message.slice(1) + '.';
}

/**
 * Pure function to generate a themed message
 * Enhanced with duplicate prevention and seeded randomization
 * Demonstrates controlled randomness in pure functions
 * 
 * @param {string} theme - The theme for the message
 * @param {Object} options - Optional configuration object
 * @returns {Object} - Message object with text and metadata
 */
function generateThemedMessage(theme, options = {}) {
  // Normalize and validate input
  const normalizedTheme = normalizeTheme(theme);
  
  if (!isValidTheme(normalizedTheme)) {
    throw new Error(`Invalid theme: ${theme}. Valid themes are: inspirational, astrology, jokes`);
  }
  
  // Extract options with defaults (demonstrating object destructuring)
  const { 
    intensity = null, 
    includeMetadata = false, 
    noDuplicates = false,
    seed = null 
  } = options;
  
  // Set seed if provided for this generation
  if (seed !== null && seed !== randomGenerator.seed) {
    setSeed(seed);
  }
  
  try {
    const usedItems = [];
    const randomOptions = { noDuplicates, usedItems };
    
    // Get random components from each data module
    // With noDuplicates, we track used items to prevent repetition within single message
    const subject = getRandomElement(subjects.getByTheme(normalizedTheme), randomOptions);
    if (noDuplicates) usedItems.push(subject);
    
    const action = getRandomElement(actions.getByTheme(normalizedTheme), randomOptions);
    if (noDuplicates) usedItems.push(action);
    
    // For twists, use the intensity filter if provided
    const availableTwists = intensity 
      ? twists.getByIntensity(normalizedTheme, intensity)
      : twists.getByTheme(normalizedTheme);
    
    const twistObj = getRandomElement(availableTwists, randomOptions);
    const twist = twistObj.text || twistObj; // Handle both object and string formats
    
    // Compose the final message
    const messageText = composeMessage(subject, action, twist);
    
    // Return message object with optional metadata
    const result = { message: messageText, theme: normalizedTheme };
    
    if (includeMetadata) {
      result.metadata = {
        components: { subject, action, twist },
        intensity: intensity || 'mixed',
        timestamp: new Date().toISOString(),
        wordCount: messageText.split(' ').length,
        seed: randomGenerator.seed,
        noDuplicates: noDuplicates
      };
    }
    
    return result;
    
  } catch (error) {
    throw new Error(`Failed to generate message for theme ${normalizedTheme}: ${error.message}`);
  }
}

/**
 * Pure function to generate multiple messages
 * Demonstrates functional programming with array methods
 * Shows how pure functions enable easy bulk operations
 * 
 * @param {string} theme - The theme for all messages
 * @param {number} count - Number of messages to generate
 * @param {Object} options - Optional configuration
 * @returns {Array} - Array of message objects
 */
function generateMultipleMessages(theme, count = 1, options = {}) {
  // Input validation
  if (!Number.isInteger(count) || count < 1) {
    throw new Error('Count must be a positive integer');
  }
  
  if (count > 100) {
    throw new Error('Count cannot exceed 100 messages');
  }
  
  // Use Array.from with a mapping function to generate messages
  // This demonstrates functional programming patterns in JavaScript
  return Array.from({ length: count }, (_, index) => {
    const messageData = generateThemedMessage(theme, options);
    return {
      ...messageData,
      id: index + 1,
      batchId: Date.now()
    };
  });
}

/**
 * Pure function to format message for display
 * Enhanced with markdown support and additional metadata
 * Demonstrates single responsibility principle - one function, one job
 * 
 * @param {Object} messageObject - Message object from generate functions
 * @param {string} format - Output format ('plain', 'json', 'detailed', 'markdown')
 * @returns {string} - Formatted message string
 */
function formatMessage(messageObject, format = 'plain') {
  if (!messageObject || typeof messageObject.message !== 'string') {
    throw new Error('Invalid message object');
  }
  
  switch (format.toLowerCase()) {
    case 'plain':
      return messageObject.message;
      
    case 'json':
      return JSON.stringify(messageObject, null, 2);
      
    case 'markdown':
      let mdOutput = `## ${messageObject.theme.charAt(0).toUpperCase() + messageObject.theme.slice(1)} Message\n\n`;
      mdOutput += `> ${messageObject.message}\n\n`;
      
      if (messageObject.metadata) {
        mdOutput += `### Details\n\n`;
        mdOutput += `- **Theme:** ${messageObject.theme}\n`;
        mdOutput += `- **Components:** ${Object.values(messageObject.metadata.components).join(' + ')}\n`;
        mdOutput += `- **Word Count:** ${messageObject.metadata.wordCount}\n`;
        mdOutput += `- **Generated:** ${messageObject.metadata.timestamp}\n`;
        
        if (messageObject.metadata.seed !== undefined) {
          mdOutput += `- **Seed:** ${messageObject.metadata.seed}\n`;
        }
        if (messageObject.metadata.noDuplicates) {
          mdOutput += `- **No Duplicates:** Enabled\n`;
        }
      }
      
      return mdOutput;
      
    case 'detailed':
      let output = `Message: ${messageObject.message}\n`;
      output += `Theme: ${messageObject.theme}\n`;
      
      if (messageObject.metadata) {
        output += `Components: ${Object.values(messageObject.metadata.components).join(' + ')}\n`;
        output += `Word Count: ${messageObject.metadata.wordCount}\n`;
        output += `Generated: ${messageObject.metadata.timestamp}\n`;
        
        if (messageObject.metadata.seed !== undefined) {
          output += `Seed: ${messageObject.metadata.seed}\n`;
        }
        if (messageObject.metadata.noDuplicates) {
          output += `No Duplicates: Enabled\n`;
        }
      }
      
      return output;
      
    default:
      throw new Error(`Unknown format: ${format}. Use 'plain', 'json', 'detailed', or 'markdown'`);
  }
}

/**
 * Utility function to get available themes
 * Demonstrates how modules can provide introspection capabilities
 * 
 * @returns {Array} - Array of available theme names
 */
function getAvailableThemes() {
  return subjects.getThemes();
}

/**
 * Export object demonstrating module interface design
 * Enhanced with seeded randomization capabilities
 * Groups related functions together while maintaining clean API
 * Uses object shorthand property syntax (ES6 feature compatible with CommonJS)
 */
module.exports = {
  // Core composition functions
  generateThemedMessage,
  generateMultipleMessages,
  formatMessage,
  
  // Utility functions
  isValidTheme,
  getAvailableThemes,
  getRandomElement,
  
  // Seeded randomization functions
  setSeed,
  SeededRandom,
  
  // Lower-level functions for advanced usage
  composeMessage,
  normalizeTheme
};