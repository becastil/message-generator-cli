/**
 * Twists data module showcasing advanced modular patterns
 * 
 * This module demonstrates:
 * - Complex data structures (objects with metadata)
 * - Factory functions for creating themed content
 * - Conditional logic within data modules
 * - Documentation as part of the module interface
 */

// Inspirational twists - uplifting and motivational endings
const inspirational = [
  { text: 'and change the world forever', intensity: 'high' },
  { text: 'beyond your wildest dreams', intensity: 'high' },
  { text: 'one step at a time', intensity: 'medium' },
  { text: 'with unwavering determination', intensity: 'high' },
  { text: 'and inspire countless others', intensity: 'high' },
  { text: 'through the power of belief', intensity: 'medium' },
  { text: 'against all odds', intensity: 'high' },
  { text: 'and unlock your true potential', intensity: 'high' },
  { text: 'with grace and wisdom', intensity: 'medium' },
  { text: 'and leave a lasting legacy', intensity: 'high' },
  { text: 'in ways you never imagined', intensity: 'medium' },
  { text: 'and rewrite your story', intensity: 'high' },
  { text: 'with courage in your heart', intensity: 'medium' },
  { text: 'and light up the darkness', intensity: 'high' },
  { text: 'through persistent action', intensity: 'medium' },
  { text: 'and become unstoppable', intensity: 'high' },
  { text: 'with every breath you take', intensity: 'low' },
  { text: 'and create your own magic', intensity: 'medium' },
  { text: 'while others only dream', intensity: 'medium' },
  { text: 'and turn dreams into reality', intensity: 'high' },
  { text: 'with the fire within', intensity: 'high' },
  { text: 'and touch the stars', intensity: 'high' },
  { text: 'through mindful practice', intensity: 'low' },
  { text: 'and spread your wings', intensity: 'medium' },
  { text: 'in perfect harmony', intensity: 'low' }
];

// Astrology twists - mystical and cosmic endings
const astrology = [
  { text: 'as the universe conspires in your favor', intensity: 'high' },
  { text: 'under the guidance of ancient wisdom', intensity: 'medium' },
  { text: 'when the stars perfectly align', intensity: 'high' },
  { text: 'through cosmic synchronicity', intensity: 'medium' },
  { text: 'as written in the celestial tapestry', intensity: 'high' },
  { text: 'during this powerful lunar cycle', intensity: 'medium' },
  { text: 'with divine timing on your side', intensity: 'high' },
  { text: 'as the planets dance in harmony', intensity: 'medium' },
  { text: 'through sacred celestial geometry', intensity: 'low' },
  { text: 'when Mercury stations direct', intensity: 'low' },
  { text: 'under the protection of your guardian stars', intensity: 'medium' },
  { text: 'as foretold by the ancient ones', intensity: 'high' },
  { text: 'during the magic hour of twilight', intensity: 'low' },
  { text: 'when the veil between worlds is thin', intensity: 'high' },
  { text: 'through the wisdom of your ancestors', intensity: 'medium' },
  { text: 'as the cosmic winds shift direction', intensity: 'medium' },
  { text: 'during the season of your soul', intensity: 'low' },
  { text: 'when the universe whispers your name', intensity: 'high' },
  { text: 'through the portal of possibility', intensity: 'medium' },
  { text: 'as destiny fulfills its promise', intensity: 'high' },
  { text: 'in the sacred space between breaths', intensity: 'low' },
  { text: 'when the moon blesses your journey', intensity: 'medium' },
  { text: 'through the alchemy of transformation', intensity: 'high' },
  { text: 'as the cosmos celebrates your awakening', intensity: 'high' },
  { text: 'in divine perfect timing', intensity: 'medium' }
];

// Jokes twists - humorous and unexpected endings
const jokes = [
  { text: 'but only on Tuesdays', intensity: 'low' },
  { text: 'unless you forgot to charge your phone', intensity: 'low' },
  { text: 'while wearing mismatched socks', intensity: 'low' },
  { text: 'after three cups of coffee', intensity: 'low' },
  { text: 'but first, let me take a selfie', intensity: 'low' },
  { text: 'according to my horoscope app', intensity: 'low' },
  { text: 'or at least that what YouTube taught me', intensity: 'low' },
  { text: 'assuming the Wi-Fi cooperates', intensity: 'low' },
  { text: 'like a boss (but a very confused boss)', intensity: 'medium' },
  { text: 'until you realize you are an adult now', intensity: 'medium' },
  { text: 'while your cat judges you silently', intensity: 'low' },
  { text: 'despite what the instruction manual says', intensity: 'low' },
  { text: 'with the enthusiasm of a Monday morning', intensity: 'low' },
  { text: 'or until dinner time, whichever comes first', intensity: 'low' },
  { text: 'like you are starring in an infomercial', intensity: 'medium' },
  { text: 'but your browser has other plans', intensity: 'low' },
  { text: 'while pretending you know what you are doing', intensity: 'medium' },
  { text: 'assuming you can find your keys first', intensity: 'low' },
  { text: 'with the grace of a newborn giraffe', intensity: 'medium' },
  { text: 'or just order pizza instead', intensity: 'low' },
  { text: 'like a superhero with commitment issues', intensity: 'medium' },
  { text: 'until your subscription expires', intensity: 'low' },
  { text: 'while your neighbors wonder about your sanity', intensity: 'medium' },
  { text: 'assuming your GPS is not lying again', intensity: 'low' },
  { text: 'with all the confidence of autocorrect', intensity: 'medium' }
];

/**
 * Factory function demonstrating functional programming patterns
 * Creates twist objects with consistent structure
 */
function createTwist(text, intensity = 'medium') {
  return {
    text: text.trim(),
    intensity,
    wordCount: text.split(' ').length,
    category: intensity === 'high' ? 'dramatic' : intensity === 'low' ? 'subtle' : 'moderate'
  };
}

/**
 * Advanced module pattern with methods for data filtering and transformation
 * This showcases how modules can provide sophisticated interfaces
 */
module.exports = {
  inspirational,
  astrology,
  jokes,
  
  // Get twists by theme (standard interface)
  getByTheme: function(theme) {
    return this[theme] || [];
  },
  
  // Filter twists by intensity level
  getByIntensity: function(theme, intensity) {
    const twists = this.getByTheme(theme);
    return twists.filter(twist => twist.intensity === intensity);
  },
  
  // Get a random twist with optional intensity filter
  getRandomTwist: function(theme, intensity = null) {
    let twists = this.getByTheme(theme);
    
    if (intensity) {
      twists = this.getByIntensity(theme, intensity);
    }
    
    if (twists.length === 0) {
      return null;
    }
    
    return twists[Math.floor(Math.random() * twists.length)];
  },
  
  // Transform twist object to string (useful for message composition)
  getTwistText: function(theme, intensity = null) {
    const twist = this.getRandomTwist(theme, intensity);
    return twist ? twist.text : '';
  },
  
  // Statistics method demonstrating data analysis within modules
  getStats: function(theme) {
    const twists = this.getByTheme(theme);
    if (twists.length === 0) return null;
    
    const intensities = twists.reduce((acc, twist) => {
      acc[twist.intensity] = (acc[twist.intensity] || 0) + 1;
      return acc;
    }, {});
    
    return {
      total: twists.length,
      byIntensity: intensities,
      averageWordCount: twists.reduce((sum, twist) => sum + twist.wordCount, 0) / twists.length
    };
  },
  
  // Available themes
  getThemes: function() {
    return Object.keys(this).filter(key => Array.isArray(this[key]));
  },
  
  // Factory function exposure for external use
  createTwist
};