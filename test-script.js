// Simple test runner for script.js
const { generateMessage, getRandomElement, subjects, actions, twists } = require('./script.js');

console.log('Testing Message Generator...\n');

// Test 1: Basic functionality
console.log('Test 1: Generate 5 messages');
for (let i = 0; i < 5; i++) {
  console.log(`${i + 1}. ${generateMessage()}`);
}

// Test 2: Array lengths (positive case)
console.log('\nTest 2: Array lengths');
console.log(`Subjects: ${subjects.length} items`);
console.log(`Actions: ${actions.length} items`);
console.log(`Twists: ${twists.length} items`);

// Test 3: getRandomElement with empty array (edge case)
console.log('\nTest 3: Edge case - empty array');
try {
  const result = getRandomElement([]);
  console.log(`Empty array result: ${result}`);
} catch (error) {
  console.log(`Error with empty array: ${error.message}`);
}

// Test 4: getRandomElement with single item (edge case)
console.log('\nTest 4: Edge case - single item array');
const singleItem = getRandomElement(['only-item']);
console.log(`Single item result: ${singleItem}`);

// Test 5: Verify randomness distribution (negative case - should not be perfectly even)
console.log('\nTest 5: Randomness check (should vary)');
const testArray = ['A', 'B', 'C'];
const results = {};
for (let i = 0; i < 30; i++) {
  const item = getRandomElement(testArray);
  results[item] = (results[item] || 0) + 1;
}
console.log('Distribution after 30 selections:', results);

console.log('\nAll tests completed!');