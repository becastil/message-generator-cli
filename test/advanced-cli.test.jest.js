/**
 * Advanced CLI Features Test Suite
 * 
 * Tests the enhanced message generator with seeded randomization,
 * duplicate prevention, and advanced formatting options.
 * 
 * Educational Focus:
 * - Testing deterministic vs non-deterministic behavior
 * - CLI argument validation and error handling
 * - Seeded random number generation verification
 * - Format output validation
 */

const { execSync } = require('child_process');
const path = require('path');

// Helper function to run CLI commands
function runCLI(args) {
  const cmd = `node ${path.join(__dirname, '../src/index.js')} ${args}`;
  try {
    return execSync(cmd, { encoding: 'utf8' });
  } catch (error) {
    return { error: error.message, stderr: error.stderr, stdout: error.stdout };
  }
}

describe('Advanced CLI Features', () => {
  describe('Seeded Randomization', () => {
    test('same seed produces identical output', () => {
      const seed = 12345;
      const output1 = runCLI(`--seed ${seed}`);
      const output2 = runCLI(`--seed ${seed}`);
      
      expect(output1).toBe(output2);
      expect(output1).toContain('Today you will');
    });
    
    test('different seeds produce different output', () => {
      const output1 = runCLI('--seed 111');
      const output2 = runCLI('--seed 222');
      
      expect(output1).not.toBe(output2);
      expect(output1).toContain('Today you will');
      expect(output2).toContain('Today you will');
    });
    
    test('seeded multiple messages are reproducible', () => {
      const seed = 999;
      const output1 = runCLI(`--seed ${seed} -c 3`);
      const output2 = runCLI(`--seed ${seed} -c 3`);
      
      expect(output1).toBe(output2);
      expect(output1.split('\n')).toHaveLength(3);
    });
  });
  
  describe('Format Options', () => {
    test('markdown format produces proper structure', () => {
      const output = runCLI('--seed 777 -f markdown -m');
      
      expect(output).toContain('## Inspirational Message');
      expect(output).toContain('> Today you will');
      expect(output).toContain('### Details');
      expect(output).toContain('- **Theme:**');
      expect(output).toContain('- **Components:**');
      expect(output).toContain('- **Seed:** 777');
    });
    
    test('json format produces valid JSON', () => {
      const output = runCLI('--seed 555 -f json -m');
      
      expect(() => JSON.parse(output)).not.toThrow();
      const parsed = JSON.parse(output);
      expect(parsed).toHaveProperty('message');
      expect(parsed).toHaveProperty('theme');
      expect(parsed).toHaveProperty('metadata');
      expect(parsed.metadata).toHaveProperty('seed', 555);
    });
    
    test('detailed format includes metadata', () => {
      const output = runCLI('--seed 333 -f detailed -m');
      
      expect(output).toContain('Message:');
      expect(output).toContain('Theme:');
      expect(output).toContain('Components:');
      expect(output).toContain('Seed: 333');
      expect(output).toContain('Word Count:');
    });
  });
  
  describe('No Duplicates Feature', () => {
    test('no-duplicates flag prevents component repetition', () => {
      const output = runCLI('--no-duplicates -f detailed -m');
      
      expect(output).toContain('No Duplicates: Enabled');
      expect(output).toContain('Today you will');
      
      // Components should be different (extract from Components line)
      const componentsMatch = output.match(/Components: (.+)/);
      if (componentsMatch) {
        const components = componentsMatch[1].split(' + ');
        const uniqueComponents = [...new Set(components)];
        expect(components.length).toBe(uniqueComponents.length);
      }
    });
  });
  
  describe('Input Validation', () => {
    test('invalid theme shows helpful error', () => {
      const result = runCLI('-t invalid');
      
      expect(result.error).toBeTruthy();
      expect(result.stderr).toContain('Invalid theme: invalid');
      expect(result.stderr).toContain('Available themes: inspirational, astrology, jokes');
      expect(result.stderr).toContain('Example: node src/index.js -t jokes');
    });
    
    test('invalid format shows helpful error', () => {
      const result = runCLI('-f invalid');
      
      expect(result.error).toBeTruthy();
      expect(result.stderr).toContain('Invalid format: invalid');
      expect(result.stderr).toContain('Available formats: plain, json, detailed, markdown');
      expect(result.stderr).toContain('Example: node src/index.js -f markdown');
    });
    
    test('invalid seed shows helpful error', () => {
      const result = runCLI('--seed abc');
      
      expect(result.error).toBeTruthy();
      expect(result.stderr).toContain('Seed must be a valid integer, got: abc');
      expect(result.stderr).toContain('Example: node src/index.js --seed 12345');
    });
    
    test('count out of range shows helpful error', () => {
      const result = runCLI('-c 150');
      
      expect(result.error).toBeTruthy();
      expect(result.stderr).toContain('Count must be between 1 and 100');
    });
  });
  
  describe('Edge Cases', () => {
    test('zero seed works correctly', () => {
      const output = runCLI('--seed 0');
      
      expect(output).toContain('Today you will');
      expect(typeof output).toBe('string');
    });
    
    test('maximum count works correctly', () => {
      const output = runCLI('--seed 100 -c 100');
      const lines = output.trim().split('\n');
      
      expect(lines).toHaveLength(100);
      expect(lines[0]).toContain('1. Today you will');
      expect(lines[99]).toContain('100. Today you will');
    });
    
    test('intensity filtering works with seeded generation', () => {
      const highOutput = runCLI('--seed 200 -i high -t inspirational');
      const lowOutput = runCLI('--seed 200 -i low -t inspirational');
      
      // Should produce different messages even with same seed due to intensity filtering
      expect(highOutput).not.toBe(lowOutput);
      expect(highOutput).toContain('Today you will');
      expect(lowOutput).toContain('Today you will');
    });
  });
  
  describe('Backwards Compatibility', () => {
    test('basic usage still works without new flags', () => {
      const output = runCLI('');
      
      expect(output).toContain('Today you will');
      expect(typeof output).toBe('string');
    });
    
    test('theme argument still works', () => {
      const output = runCLI('jokes');
      
      expect(output).toContain('Today you will');
      // Should contain some typical joke elements
      expect(output.length).toBeGreaterThan(10);
    });
    
    test('existing flags work with new features', () => {
      const output = runCLI('-t astrology -c 2 -f json --seed 456');
      
      expect(() => JSON.parse(output)).not.toThrow();
      const parsed = JSON.parse(output);
      expect(Array.isArray(parsed)).toBe(true);
      expect(parsed).toHaveLength(2);
      expect(parsed[0].theme).toBe('astrology');
    });
  });
});

describe('Seeded Random Number Generator', () => {
  const composer = require('../src/compose');
  
  test('SeededRandom produces consistent sequences', () => {
    const rng1 = new composer.SeededRandom(123);
    const rng2 = new composer.SeededRandom(123);
    
    const sequence1 = [];
    const sequence2 = [];
    
    for (let i = 0; i < 10; i++) {
      sequence1.push(rng1.random());
      sequence2.push(rng2.random());
    }
    
    expect(sequence1).toEqual(sequence2);
  });
  
  test('different seeds produce different sequences', () => {
    const rng1 = new composer.SeededRandom(111);
    const rng2 = new composer.SeededRandom(222);
    
    const val1 = rng1.random();
    const val2 = rng2.random();
    
    expect(val1).not.toBe(val2);
  });
  
  test('setSeed function changes global generator', () => {
    composer.setSeed(999);
    const result1 = composer.generateThemedMessage('jokes', { seed: 999 });
    
    composer.setSeed(999);
    const result2 = composer.generateThemedMessage('jokes', { seed: 999 });
    
    expect(result1.message).toBe(result2.message);
  });
});