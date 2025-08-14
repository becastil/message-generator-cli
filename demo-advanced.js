#!/usr/bin/env node

/**
 * Advanced Features Demo Script
 * 
 * Demonstrates the enhanced CLI features of the message generator:
 * - Seeded randomization for deterministic output
 * - Multiple output formats (plain, JSON, markdown, detailed)
 * - Duplicate prevention within single messages
 * - Theme validation and error handling
 * - Intensity filtering with seeded generation
 * 
 * Educational Notes:
 * - Shows practical applications of deterministic vs non-deterministic behavior
 * - Demonstrates command-line argument validation patterns
 * - Illustrates pure functions with controlled randomness
 */

const { execSync } = require('child_process');
const path = require('path');

function runDemo(description, command) {
  console.log(`\n${'='.repeat(60)}`);
  console.log(`DEMO: ${description}`);
  console.log(`Command: node src/index.js ${command}`);
  console.log(`${'='.repeat(60)}`);
  
  try {
    const output = execSync(`node src/index.js ${command}`, { 
      encoding: 'utf8',
      cwd: path.join(__dirname)
    });
    console.log(output);
  } catch (error) {
    console.log('ERROR OUTPUT:');
    console.log(error.stderr || error.message);
  }
}

console.log('🎯 ADVANCED MESSAGE GENERATOR FEATURES DEMO');
console.log('📚 Educational demonstration of deterministic randomness and CLI patterns');

// 1. Deterministic Behavior Demo
runDemo('Deterministic Behavior - Same Seed, Same Output', '--seed 12345');
runDemo('Verify Reproducibility - Same Command Again', '--seed 12345');

// 2. Different Seeds Demo
runDemo('Different Seed, Different Output', '--seed 99999');

// 3. Multiple Messages with Seeded Generation
runDemo('Multiple Seeded Messages', '--seed 777 -c 3 -t jokes');

// 4. Format Options Demo
runDemo('JSON Format Output', '--seed 555 -f json -m');
runDemo('Markdown Format Output', '--seed 444 -f markdown -m -t astrology');
runDemo('Detailed Format Output', '--seed 333 -f detailed -m --no-duplicates');

// 5. No Duplicates Feature
runDemo('No Duplicates Within Single Message', '--no-duplicates -f detailed -m');

// 6. Intensity Filtering
runDemo('High Intensity Inspirational', '--seed 888 -i high -t inspirational');
runDemo('Low Intensity Inspirational', '--seed 888 -i low -t inspirational');

// 7. Error Handling Demo
runDemo('Invalid Theme Error', '-t invalid-theme');
runDemo('Invalid Format Error', '-f invalid-format');
runDemo('Invalid Seed Error', '--seed not-a-number');
runDemo('Count Out of Range Error', '-c 150');

// 8. Backwards Compatibility
runDemo('Basic Usage (Backwards Compatible)', '');
runDemo('Theme Argument (Backwards Compatible)', 'astrology');
runDemo('Traditional Flags (Backwards Compatible)', '-t jokes -c 2 -f detailed');

console.log(`\n${'='.repeat(60)}`);
console.log('✨ EDUCATIONAL SUMMARY');
console.log(`${'='.repeat(60)}`);
console.log(`
KEY CONCEPTS DEMONSTRATED:

1. SEEDED RANDOMIZATION:
   - Deterministic: Same seed → Same output (useful for testing)
   - Non-deterministic: No seed → Different output each time
   - Reproducible sequences for consistent behavior

2. COMMAND-LINE PATTERNS:
   - Argument parsing and validation
   - Error handling with helpful messages
   - Flag combinations and option precedence

3. PURE FUNCTIONS WITH CONTROLLED RANDOMNESS:
   - Functions remain predictable when seeded
   - No side effects except controlled random state
   - Composable and testable behavior

4. FORMAT FLEXIBILITY:
   - Multiple output formats for different use cases
   - JSON for programmatic consumption
   - Markdown for documentation
   - Detailed for debugging and analysis

5. INPUT VALIDATION:
   - Early validation prevents runtime errors
   - Context-aware error messages guide users
   - Graceful degradation and helpful suggestions

6. BACKWARDS COMPATIBILITY:
   - Existing functionality preserved
   - New features are additive, not breaking
   - Default behaviors maintain expected results
`);

console.log('🎓 Run with different seeds and options to explore the features!');
console.log('📖 Use --help for complete documentation\n');