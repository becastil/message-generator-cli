// Message Generator - JavaScript Teaching Demo
// Demonstrates: arrays, functions, randomization, string interpolation, and module patterns

// Part I Concepts: Arrays as data containers (mutable with const - we can modify contents)
const subjects = [
  'dreamers', 'innovators', 'creators', 'builders', 'leaders', 'visionaries',
  'pioneers', 'champions', 'artists', 'entrepreneurs', 'explorers', 'thinkers',
  'believers', 'achievers', 'risk-takers', 'changemakers', 'problem-solvers',
  'collaborators', 'mentors', 'students', 'teachers', 'healers', 'storytellers'
];

const actions = [
  'transform the world', 'break new ground', 'inspire others', 'overcome obstacles',
  'create lasting impact', 'build bridges', 'solve complex problems', 'embrace challenges',
  'pursue excellence', 'make a difference', 'push boundaries', 'ignite change',
  'discover possibilities', 'unlock potential', 'forge new paths', 'drive innovation',
  'cultivate growth', 'spark creativity', 'champion progress', 'foster collaboration',
  'lead with purpose', 'turn dreams into reality', 'shape the future'
];

const twists = [
  'one bold step at a time', 'through courage and persistence', 'by believing in themselves',
  'with unwavering determination', 'by embracing failure as learning', 'through small daily actions',
  'by staying curious and open', 'with passion as their guide', 'by helping others succeed',
  'through continuous learning', 'by questioning the status quo', 'with resilience and grit',
  'by connecting with their community', 'through authentic expression', 'by taking calculated risks',
  'with empathy and understanding', 'by focusing on solutions', 'through collaborative effort',
  'by maintaining a growth mindset', 'with consistent practice', 'by embracing diversity',
  'through purposeful action', 'by staying true to their values'
];

// Part I Concepts: Pure functions - same input always produces same output, no side effects
// This function demonstrates function parameters, Math.random(), and array indexing
function getRandomElement(array) {
  // Part I Concepts: Math.random() returns 0-0.999..., Math.floor() rounds down
  // Multiplying by array.length gives us 0 to (length-1), perfect for array indices
  const randomIndex = Math.floor(Math.random() * array.length);
  return array[randomIndex];
}

// Part I Concepts: Function composition - breaking complex logic into smaller, reusable pieces
// This function combines multiple pure functions to create a complete message
function generateMessage() {
  // Part I Concepts: Variable assignment with const - we won't reassign these values
  const subject = getRandomElement(subjects);
  const action = getRandomElement(actions);
  const twist = getRandomElement(twists);
  
  // Part I Concepts: Template literals (backticks) for string interpolation
  // ${variable} syntax embeds variables directly into strings
  return `True ${subject} ${action} ${twist}.`;
}

// Part I Concepts: Function scope - this function encapsulates the main program logic
// Side effects (console.log) are isolated to this function, keeping other functions pure
function runGenerator() {
  // Part I Concepts: Function calls and return values
  const message = generateMessage();
  
  // Part I Concepts: Built-in objects and methods - console.log() for output
  console.log(message);
}

// Part I Concepts: Conditional execution - only run if this file is executed directly
// This pattern allows the file to be imported as a module without auto-executing
if (require.main === module) {
  runGenerator();
}

// Part I Concepts: Module exports - make functions available to other files
// This demonstrates how to structure reusable code
module.exports = {
  generateMessage,
  getRandomElement,
  subjects,
  actions,
  twists
};

// Teaching Notes Summary:
// - Arrays: Used to store collections of related strings (subjects, actions, twists)
// - Functions: Broke down message generation into small, focused functions
// - Scope: Variables declared with const have block scope and cannot be reassigned
// - Pure Functions: getRandomElement() and generateMessage() have no side effects
// - Math.random(): Generates unbiased random numbers for fair selection
// - Template Literals: Modern string interpolation with ${} syntax
// - Module Pattern: Export functions for reuse while allowing direct execution