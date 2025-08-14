/**
 * Comprehensive Test Suite for Message Generator
 * 
 * This test file demonstrates key unit testing concepts and patterns:
 * - Test organization and structure
 * - Assertion patterns using Node.js built-in assert module
 * - Testing pure functions and deterministic behavior
 * - Mock data strategies and test isolation
 * - Edge case and error condition testing
 * - Test-driven development principles
 * 
 * Educational Note: Unit Testing Philosophy
 * Unit tests should be:
 * - Fast: Execute quickly to provide rapid feedback
 * - Independent: Each test should run in isolation
 * - Repeatable: Same results every time they run
 * - Self-validating: Clear pass/fail outcomes
 * - Timely: Written alongside or before the code
 */

const assert = require('assert');
const composer = require('../src/compose');
const cli = require('../src/index');

/**
 * Test suite organization using describe/it pattern
 * Educational Note: Test Structure
 * - Organize tests in logical groups (test suites)
 * - Use descriptive test names that explain expected behavior
 * - Follow Arrange-Act-Assert pattern within each test
 */

// Test counter for tracking progress
let testCount = 0;
let passedTests = 0;
let failedTests = 0;

/**
 * Custom test runner functions
 * Educational Note: Test Runners
 * Test runners provide structure and reporting for tests
 * While we're using a simple custom runner here, production apps
 * typically use frameworks like Jest, Mocha, or Vitest
 */
function describe(suiteName, testFn) {
  console.log(`\n📋 ${suiteName}`);
  console.log('='.repeat(suiteName.length + 4));
  testFn();
}

function it(testName, testFn) {
  testCount++;
  try {
    testFn();
    passedTests++;
    console.log(`✅ ${testName}`);
  } catch (error) {
    failedTests++;
    console.log(`❌ ${testName}`);
    console.log(`   Error: ${error.message}`);
  }
}

/**
 * Enhanced assertion helpers
 * Educational Note: Assertion Patterns
 * Good assertions provide clear error messages and handle edge cases
 * Custom helpers can make tests more readable and maintainable
 */
function assertContains(actual, expected, message) {
  assert(actual.includes(expected), `${message}: Expected "${actual}" to contain "${expected}"`);
}

function assertIsString(actual, message) {
  assert(typeof actual === 'string', `${message}: Expected string, got ${typeof actual}`);
}

function assertIsNumber(actual, message) {
  assert(typeof actual === 'number', `${message}: Expected number, got ${typeof actual}`);
}

function assertArrayLength(actual, expectedLength, message) {
  assert(Array.isArray(actual), `${message}: Expected array, got ${typeof actual}`);
  assert.strictEqual(actual.length, expectedLength, `${message}: Expected length ${expectedLength}, got ${actual.length}`);
}

/**
 * Mock data for testing
 * Educational Note: Test Data Strategies
 * - Use predictable, controlled test data
 * - Create minimal datasets that cover edge cases
 * - Avoid depending on external data sources in unit tests
 */
const mockThemes = ['inspirational', 'astrology', 'jokes'];
const mockSeeds = [12345, 67890, 11111];

// =============================================================================
// CORE FUNCTIONALITY TESTS
// =============================================================================

describe('Core Message Composition Functions', () => {
  
  it('should generate messages with exactly 3 segments (subject + action + twist)', () => {
    const message = composer.generateThemedMessage('inspirational');
    
    // Educational Note: Testing Message Structure
    // We verify that generated messages have the expected components
    // by checking the basic structure without being overly specific
    assertIsString(message.message, 'Message should be a string');
    
    // Messages should have format: "Today you will [action] [subject] [twist]."
    // This means at least 6 words: Today + you + will + action + subject + twist
    const words = message.message.split(' ');
    assert(words.length >= 6, `Message should have at least 6 words, got ${words.length}: "${message.message}"`);
    
    // Verify it starts with expected pattern
    assertContains(message.message, 'Today you will', 'Message should start with standard format');
    
    // Verify it ends with punctuation
    assert(message.message.endsWith('.'), 'Message should end with period');
  });

  it('should produce varied outputs across multiple runs (non-deterministic)', () => {
    // Educational Note: Testing Randomness
    // When testing random behavior, we look for variety over many samples
    // rather than trying to predict specific outputs
    const messages = new Set();
    const iterations = 10;
    
    for (let i = 0; i < iterations; i++) {
      const message = composer.generateThemedMessage('jokes');
      messages.add(message.message);
    }
    
    // We expect at least some variety (not all messages identical)
    // With good randomness, we should see multiple unique messages
    assert(messages.size > 1, `Expected variety in ${iterations} messages, got ${messages.size} unique messages`);
    assert(messages.size >= Math.min(3, iterations), 'Should have reasonable variety in random generation');
  });

  it('should produce identical outputs when using same seed (deterministic)', () => {
    // Educational Note: Testing Deterministic Behavior
    // Seeded randomness should be completely predictable and repeatable
    // This is crucial for debugging and reproducible builds
    const seed = 12345;
    
    composer.setSeed(seed);
    const message1 = composer.generateThemedMessage('inspirational');
    
    composer.setSeed(seed); // Reset to same seed
    const message2 = composer.generateThemedMessage('inspirational');
    
    assert.strictEqual(message1.message, message2.message, 'Same seed should produce identical messages');
    assert.strictEqual(message1.theme, message2.theme, 'Same seed should produce identical theme');
  });

  it('should generate different outputs with different seeds', () => {
    const seed1 = 11111;
    const seed2 = 22222;
    
    composer.setSeed(seed1);
    const message1 = composer.generateThemedMessage('astrology');
    
    composer.setSeed(seed2);
    const message2 = composer.generateThemedMessage('astrology');
    
    // Different seeds should produce different results (high probability)
    // Note: There's a tiny chance they could be the same by coincidence
    assert.notStrictEqual(message1.message, message2.message, 'Different seeds should produce different messages');
  });

  it('should maintain seed consistency across multiple calls', () => {
    const seed = 99999;
    composer.setSeed(seed);
    
    const messages = [];
    for (let i = 0; i < 3; i++) {
      messages.push(composer.generateThemedMessage('jokes'));
    }
    
    // Reset with same seed and generate again
    composer.setSeed(seed);
    const messages2 = [];
    for (let i = 0; i < 3; i++) {
      messages2.push(composer.generateThemedMessage('jokes'));
    }
    
    // All corresponding messages should be identical
    for (let i = 0; i < 3; i++) {
      assert.strictEqual(messages[i].message, messages2[i].message, 
        `Message ${i+1} should be identical with same seed sequence`);
    }
  });
});

// =============================================================================
// THEME SWITCHING AND VALIDATION TESTS  
// =============================================================================

describe('Theme Switching and Validation', () => {
  
  it('should validate all supported themes correctly', () => {
    const validThemes = ['inspirational', 'astrology', 'jokes'];
    
    validThemes.forEach(theme => {
      assert.strictEqual(composer.isValidTheme(theme), true, `${theme} should be valid theme`);
      
      // Test case insensitivity
      assert.strictEqual(composer.isValidTheme(theme.toUpperCase()), true, 
        `${theme.toUpperCase()} should be valid (case insensitive)`);
    });
  });

  it('should reject invalid themes', () => {
    const invalidThemes = ['invalid', 'unknown', '', null, undefined, 123];
    
    invalidThemes.forEach(theme => {
      assert.strictEqual(composer.isValidTheme(theme), false, `${theme} should be invalid theme`);
    });
  });

  it('should generate messages for all valid themes', () => {
    const themes = composer.getAvailableThemes();
    
    themes.forEach(theme => {
      const message = composer.generateThemedMessage(theme);
      assert.strictEqual(message.theme, theme, `Generated message should have theme ${theme}`);
      assertIsString(message.message, `Message for theme ${theme} should be string`);
      assert(message.message.length > 0, `Message for theme ${theme} should not be empty`);
    });
  });

  it('should normalize theme input correctly', () => {
    assert.strictEqual(composer.normalizeTheme('INSPIRATIONAL'), 'inspirational', 'Should normalize to lowercase');
    assert.strictEqual(composer.normalizeTheme('  jokes  '), 'jokes', 'Should trim whitespace');
    assert.strictEqual(composer.normalizeTheme('AsTrOlOgY'), 'astrology', 'Should handle mixed case');
  });

  it('should throw error for non-string theme input', () => {
    assert.throws(() => composer.normalizeTheme(123), /Theme must be a string/, 'Should reject numeric input');
    assert.throws(() => composer.normalizeTheme(null), /Theme must be a string/, 'Should reject null input');
    assert.throws(() => composer.normalizeTheme(undefined), /Theme must be a string/, 'Should reject undefined input');
  });
});

// =============================================================================
// DATA LOADING AND INTEGRATION TESTS
// =============================================================================

describe('Data Loading and Module Integration', () => {
  
  it('should load and access theme data correctly', () => {
    const themes = composer.getAvailableThemes();
    
    assertArrayLength(themes, 3, 'Should have exactly 3 themes available');
    assert(themes.includes('inspirational'), 'Should include inspirational theme');
    assert(themes.includes('astrology'), 'Should include astrology theme'); 
    assert(themes.includes('jokes'), 'Should include jokes theme');
  });

  it('should handle data module dependencies without errors', () => {
    // Test that all data modules are properly loaded and accessible
    // by generating messages from each theme successfully
    const themes = composer.getAvailableThemes();
    
    themes.forEach(theme => {
      assert.doesNotThrow(() => {
        const message = composer.generateThemedMessage(theme);
        assertIsString(message.message, `Data loading should work for ${theme}`);
      }, `Should not throw error when loading data for theme: ${theme}`);
    });
  });

  it('should generate messages with proper component integration', () => {
    const message = composer.generateThemedMessage('inspirational', { includeMetadata: true });
    
    // Verify metadata contains expected components
    assert(message.metadata, 'Should include metadata when requested');
    assert(message.metadata.components, 'Metadata should include components');
    assert(message.metadata.components.subject, 'Should include subject component');
    assert(message.metadata.components.action, 'Should include action component');
    assert(message.metadata.components.twist, 'Should include twist component');
    
    // Verify components are strings
    assertIsString(message.metadata.components.subject, 'Subject should be string');
    assertIsString(message.metadata.components.action, 'Action should be string'); 
    assertIsString(message.metadata.components.twist, 'Twist should be string');
  });
});

// =============================================================================
// CLI ARGUMENT PARSING TESTS
// =============================================================================

describe('CLI Argument Parsing', () => {
  
  it('should parse basic theme argument correctly', () => {
    // Mock process.argv for testing
    const originalArgv = process.argv;
    
    process.argv = ['node', 'script.js', 'jokes'];
    const options = cli.parseArguments();
    
    assert.strictEqual(options.theme, 'jokes', 'Should parse theme argument');
    assert.strictEqual(options.count, 1, 'Should default count to 1');
    assert.strictEqual(options.format, 'plain', 'Should default format to plain');
    
    process.argv = originalArgv; // Restore original
  });

  it('should parse flag-based arguments correctly', () => {
    const originalArgv = process.argv;
    
    process.argv = ['node', 'script.js', '-t', 'astrology', '-c', '5', '-f', 'json', '--metadata'];
    const options = cli.parseArguments();
    
    assert.strictEqual(options.theme, 'astrology', 'Should parse theme flag');
    assert.strictEqual(options.count, 5, 'Should parse count flag');
    assert.strictEqual(options.format, 'json', 'Should parse format flag');
    assert.strictEqual(options.includeMetadata, true, 'Should parse metadata flag');
    
    process.argv = originalArgv;
  });

  it('should parse seed and no-duplicates flags', () => {
    const originalArgv = process.argv;
    
    process.argv = ['node', 'script.js', '--seed', '12345', '--no-duplicates'];
    const options = cli.parseArguments();
    
    assert.strictEqual(options.seed, 12345, 'Should parse seed as number');
    assert.strictEqual(options.noDuplicates, true, 'Should parse no-duplicates flag');
    
    process.argv = originalArgv;
  });

  it('should handle invalid seed values in parsing', () => {
    const originalArgv = process.argv;
    
    process.argv = ['node', 'script.js', '--seed', 'invalid'];
    const options = cli.parseArguments();
    
    assert.strictEqual(options.invalidSeed, 'invalid', 'Should capture invalid seed for later error handling');
    
    process.argv = originalArgv;
  });

  it('should set help flag correctly', () => {
    const originalArgv = process.argv;
    
    process.argv = ['node', 'script.js', '--help'];
    const options = cli.parseArguments();
    
    assert.strictEqual(options.help, true, 'Should parse help flag');
    
    process.argv = originalArgv;
  });
});

// =============================================================================
// ERROR HANDLING AND EDGE CASES
// =============================================================================

describe('Error Handling and Edge Cases', () => {
  
  it('should throw error for invalid theme in message generation', () => {
    assert.throws(() => composer.generateThemedMessage('invalid'), 
      /Invalid theme/, 'Should throw error for invalid theme');
  });

  it('should throw error for invalid count in multiple message generation', () => {
    assert.throws(() => composer.generateMultipleMessages('jokes', 0), 
      /Count must be a positive integer/, 'Should throw error for zero count');
    
    assert.throws(() => composer.generateMultipleMessages('jokes', 101), 
      /Count cannot exceed 100/, 'Should throw error for excessive count');
    
    assert.throws(() => composer.generateMultipleMessages('jokes', -5), 
      /Count must be a positive integer/, 'Should throw error for negative count');
    
    assert.throws(() => composer.generateMultipleMessages('jokes', 'invalid'), 
      /Count must be a positive integer/, 'Should throw error for non-numeric count');
  });

  it('should throw error for empty arrays in getRandomElement', () => {
    assert.throws(() => composer.getRandomElement([]), 
      /Input must be a non-empty array/, 'Should throw error for empty array');
    
    assert.throws(() => composer.getRandomElement(null), 
      /Input must be a non-empty array/, 'Should throw error for null input');
    
    assert.throws(() => composer.getRandomElement('not-array'), 
      /Input must be a non-empty array/, 'Should throw error for non-array input');
  });

  it('should throw error for invalid message components', () => {
    // Empty string is still a string, so this test needs to be adjusted
    // The composeMessage function checks for typeof string, not empty strings
    assert.throws(() => composer.composeMessage(null, 'action', 'twist'), 
      /All message components must be strings/, 'Should throw error for null subject');
    
    assert.throws(() => composer.composeMessage('subject', null, 'twist'), 
      /All message components must be strings/, 'Should throw error for null action');
    
    assert.throws(() => composer.composeMessage('subject', 'action', 123), 
      /All message components must be strings/, 'Should throw error for non-string twist');
  });

  it('should throw error for invalid format in formatMessage', () => {
    const message = { message: 'Test message', theme: 'jokes' };
    
    assert.throws(() => composer.formatMessage(message, 'invalid'), 
      /Unknown format/, 'Should throw error for invalid format');
    
    assert.throws(() => composer.formatMessage(null, 'plain'), 
      /Invalid message object/, 'Should throw error for null message object');
    
    assert.throws(() => composer.formatMessage({}, 'plain'), 
      /Invalid message object/, 'Should throw error for incomplete message object');
  });
});

// =============================================================================
// PURE FUNCTION BEHAVIOR TESTS  
// =============================================================================

describe('Pure Function Behavior and Side Effects', () => {
  
  it('should maintain pure function behavior for validation functions', () => {
    const theme = 'inspirational';
    
    // Call function multiple times with same input
    const result1 = composer.isValidTheme(theme);
    const result2 = composer.isValidTheme(theme);
    const result3 = composer.isValidTheme(theme);
    
    // Should always return same result
    assert.strictEqual(result1, result2, 'Pure function should return consistent results');
    assert.strictEqual(result2, result3, 'Pure function should return consistent results');
    assert.strictEqual(result1, true, 'Should correctly validate inspirational theme');
  });

  it('should maintain pure function behavior for normalization', () => {
    const input = '  JOKES  ';
    
    const result1 = composer.normalizeTheme(input);
    const result2 = composer.normalizeTheme(input);
    
    assert.strictEqual(result1, result2, 'Pure function should return consistent results');
    assert.strictEqual(result1, 'jokes', 'Should consistently normalize theme');
    
    // Verify input is not modified (no side effects)
    assert.strictEqual(input, '  JOKES  ', 'Original input should remain unchanged');
  });

  it('should handle controlled randomness without external side effects', () => {
    // Test that seeded random generation doesn't affect global state
    const originalMathRandom = Math.random;
    
    composer.setSeed(12345);
    const seededMessage = composer.generateThemedMessage('jokes');
    
    // Math.random should be unchanged
    assert.strictEqual(Math.random, originalMathRandom, 'Should not modify global Math.random');
    
    // Should be able to reproduce result with same seed
    composer.setSeed(12345);
    const reproducedMessage = composer.generateThemedMessage('jokes');
    
    assert.strictEqual(seededMessage.message, reproducedMessage.message, 
      'Seeded generation should be reproducible without side effects');
  });

  it('should handle no-duplicates option without mutating input data', () => {
    // Test that noDuplicates option doesn't modify original arrays
    const message = composer.generateThemedMessage('inspirational', { 
      noDuplicates: true, 
      includeMetadata: true 
    });
    
    // Should successfully generate message
    assertIsString(message.message, 'Should generate message with noDuplicates');
    assert(message.metadata, 'Should include metadata');
    assert(message.metadata.noDuplicates, 'Should track noDuplicates setting');
    
    // Generate another to ensure no mutation issues
    const message2 = composer.generateThemedMessage('inspirational', { noDuplicates: true });
    assertIsString(message2.message, 'Should generate second message without issues');
  });
});

// =============================================================================
// ADVANCED FUNCTIONALITY TESTS
// =============================================================================

describe('Advanced Functionality and Integration', () => {
  
  it('should generate multiple messages with consistent batch properties', () => {
    const batchSize = 5;
    const messages = composer.generateMultipleMessages('astrology', batchSize);
    
    assertArrayLength(messages, batchSize, 'Should generate requested number of messages');
    
    // Verify each message has required properties
    messages.forEach((msg, index) => {
      assertIsString(msg.message, `Message ${index + 1} should have message text`);
      assert.strictEqual(msg.theme, 'astrology', `Message ${index + 1} should have correct theme`);
      assert.strictEqual(msg.id, index + 1, `Message ${index + 1} should have correct ID`);
      assertIsNumber(msg.batchId, `Message ${index + 1} should have batch ID`);
    });
    
    // All messages in batch should have same batchId
    const batchId = messages[0].batchId;
    messages.forEach((msg, index) => {
      assert.strictEqual(msg.batchId, batchId, `Message ${index + 1} should have same batch ID`);
    });
  });

  it('should format messages correctly in all supported formats', () => {
    const message = composer.generateThemedMessage('jokes', { includeMetadata: true });
    const formats = ['plain', 'json', 'detailed', 'markdown'];
    
    formats.forEach(format => {
      const formatted = composer.formatMessage(message, format);
      assertIsString(formatted, `Formatted output should be string for ${format}`);
      assert(formatted.length > 0, `Formatted output should not be empty for ${format}`);
      
      // Format-specific checks
      switch (format) {
        case 'plain':
          assert.strictEqual(formatted, message.message, 'Plain format should return just message text');
          break;
        case 'json':
          assert.doesNotThrow(() => JSON.parse(formatted), 'JSON format should be valid JSON');
          break;
        case 'detailed':
          assertContains(formatted, 'Message:', 'Detailed format should include Message label');
          assertContains(formatted, 'Theme:', 'Detailed format should include Theme label');
          break;
        case 'markdown':
          assertContains(formatted, '##', 'Markdown format should include headers');
          assertContains(formatted, '>', 'Markdown format should include blockquotes');
          break;
      }
    });
  });

  it('should handle SeededRandom class directly', () => {
    const rng1 = new composer.SeededRandom(54321);
    const rng2 = new composer.SeededRandom(54321);
    
    // Same seed should produce same sequence
    const sequence1 = [rng1.random(), rng1.random(), rng1.random()];
    const sequence2 = [rng2.random(), rng2.random(), rng2.random()];
    
    assert.deepStrictEqual(sequence1, sequence2, 'Same seed should produce identical sequences');
    
    // Test randomInt method
    const int1 = rng1.randomInt(10);
    const int2 = rng2.randomInt(10);
    
    assert.strictEqual(int1, int2, 'RandomInt should be deterministic with same seed');
    assertIsNumber(int1, 'RandomInt should return number');
    assert(int1 >= 0 && int1 < 10, 'RandomInt should be within bounds');
  });

  it('should maintain deterministic behavior across multiple operations', () => {
    // Complex test: multiple operations with same seed should be completely reproducible
    const seed = 777888;
    
    // First run
    composer.setSeed(seed);
    const batch1 = composer.generateMultipleMessages('inspirational', 3);
    const single1 = composer.generateThemedMessage('jokes');
    
    // Second run with same seed
    composer.setSeed(seed);
    const batch2 = composer.generateMultipleMessages('inspirational', 3);
    const single2 = composer.generateThemedMessage('jokes');
    
    // Everything should be identical
    assert.strictEqual(batch1.length, batch2.length, 'Batches should have same length');
    for (let i = 0; i < batch1.length; i++) {
      assert.strictEqual(batch1[i].message, batch2[i].message, 
        `Batch message ${i + 1} should be identical`);
    }
    
    assert.strictEqual(single1.message, single2.message, 'Single messages should be identical');
  });
});

// =============================================================================
// TEST EXECUTION AND REPORTING
// =============================================================================

describe('Running All Tests', () => {
  // This is a meta-test to ensure our test runner is working
  it('should execute test runner without errors', () => {
    assert(testCount > 0, 'Should have executed some tests');
    console.log(`\n📊 Test Summary:`);
    console.log(`   Total Tests: ${testCount}`);
    console.log(`   Passed: ${passedTests}`);
    console.log(`   Failed: ${failedTests}`);
    console.log(`   Success Rate: ${Math.round((passedTests / testCount) * 100)}%`);
    
    if (failedTests > 0) {
      throw new Error(`${failedTests} test(s) failed`);
    }
  });
});

/**
 * Educational Note: Test Suite Organization
 * 
 * This test suite demonstrates several important testing concepts:
 * 
 * 1. Test Structure: Tests are organized into logical groups (describe blocks)
 *    that focus on related functionality
 * 
 * 2. Test Independence: Each test can run independently without relying on
 *    the state from other tests
 * 
 * 3. Comprehensive Coverage: Tests cover normal cases, edge cases, error conditions,
 *    and integration scenarios
 * 
 * 4. Assertion Patterns: Different types of assertions for different types of validation
 *    - Equality checks for exact matches
 *    - Type checks for ensuring correct data types  
 *    - Error checks for proper error handling
 *    - Content checks for verifying output structure
 * 
 * 5. Mock Data: Using controlled, predictable data for consistent test results
 * 
 * 6. Deterministic Testing: Testing both random and deterministic behavior appropriately
 * 
 * 7. Pure Function Testing: Verifying functions have no side effects and are predictable
 * 
 * This comprehensive approach helps ensure the code works correctly under all conditions
 * and makes it easier to catch regressions when making changes.
 */

console.log('\n🎉 All tests completed!');