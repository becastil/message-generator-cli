# Message Generator CLI - Click-by-Click Testing Tours

## Testing Overview

This guide provides **exact, step-by-step instructions** for testing every feature of the Message Generator CLI. Each test includes the precise command to run, expected output patterns, and verification steps.

**What I did & why it matters**: Created comprehensive testing tours so anyone can systematically verify all functionality without missing edge cases or critical features.

---

## Tour 1: Basic Functionality Verification

### Test 1.1: Quickstart Version Basic Test
**Purpose**: Verify the educational single-file version works correctly

**Steps**:
1. Open terminal/PowerShell
2. Navigate to project directory: `cd /home/becastil/message-generator`
3. Execute command: `node script.js`
4. **Expected output pattern**: `True [subject] [action] [twist].`
5. **Example**: `True dreamers transform the world one bold step at a time.`

**Verification**:
- [ ] Message starts with "True"
- [ ] Message contains 3 distinct components
- [ ] Message ends with period
- [ ] Run 3 times - outputs should vary

**Commands to run**:
```bash
node script.js
node script.js  
node script.js
```

### Test 1.2: Modular Version Basic Test
**Purpose**: Verify the production CLI version works correctly

**Steps**:
1. Execute command: `node src/index.js`
2. **Expected output pattern**: `Today you will [action] [subject] [twist].`
3. **Example**: `Today you will pursue excellence dreams through small daily actions.`

**Verification**:
- [ ] Message starts with "Today you will"
- [ ] Message contains 3 distinct components  
- [ ] Message ends with period
- [ ] Run 3 times - outputs should vary

**Commands to run**:
```bash
node src/index.js
node src/index.js
node src/index.js
```

### Test 1.3: Help System Test
**Purpose**: Verify help documentation is accessible and complete

**Steps**:
1. Execute command: `node src/index.js --help`
2. **Expected output**: Multi-section help text
3. Verify sections present:
   - USAGE section
   - THEMES section  
   - OPTIONS section
   - EXAMPLES section

**Verification**:
- [ ] Help displays without errors
- [ ] All CLI options documented
- [ ] Examples provided for common use cases
- [ ] Exit code is 0 (success)

**Commands to run**:
```bash
node src/index.js --help
node src/index.js -h
echo $?  # Should show 0 (macOS/Linux)
```

---

## Tour 2: Theme System Testing

### Test 2.1: All Themes Basic Test
**Purpose**: Verify all three themes generate appropriate content

**Steps**:
1. Test inspirational theme: `node src/index.js -t inspirational`
2. Test astrology theme: `node src/index.js -t astrology`  
3. Test jokes theme: `node src/index.js -t jokes`

**Expected Content Patterns**:
- **Inspirational**: Growth, achievement, motivation keywords
- **Astrology**: Cosmic, celestial, mystical keywords
- **Jokes**: Everyday situations with absurd combinations

**Verification**:
- [ ] Inspirational contains positive/growth language
- [ ] Astrology contains cosmic/celestial terms
- [ ] Jokes contain everyday + absurd combinations
- [ ] All themes produce different styles

**Commands to run**:
```bash
node src/index.js -t inspirational
node src/index.js -t astrology
node src/index.js -t jokes
```

### Test 2.2: Theme Case Sensitivity Test
**Purpose**: Verify themes work regardless of case

**Steps**:
1. Test uppercase: `node src/index.js -t INSPIRATIONAL`
2. Test mixed case: `node src/index.js -t AsTrOlOgY`
3. Test lowercase: `node src/index.js -t jokes`

**Verification**:
- [ ] All case variations work correctly
- [ ] Output matches expected theme content
- [ ] No case-related errors

**Commands to run**:
```bash
node src/index.js -t INSPIRATIONAL
node src/index.js -t AsTrOlOgY  
node src/index.js -t jokes
```

### Test 2.3: Theme as Positional Argument Test
**Purpose**: Verify themes work without -t flag

**Steps**:
1. Test positional inspirational: `node src/index.js inspirational`
2. Test positional astrology: `node src/index.js astrology`
3. Test positional jokes: `node src/index.js jokes`

**Verification**:
- [ ] Same output as using -t flag
- [ ] No parsing errors
- [ ] Correct theme content generated

**Commands to run**:
```bash
node src/index.js inspirational
node src/index.js astrology  
node src/index.js jokes
```

---

## Tour 3: Count Parameter Testing

### Test 3.1: Single Message Test
**Purpose**: Verify explicit count=1 works correctly

**Steps**:
1. Execute command: `node src/index.js -c 1`
2. **Expected**: Exactly one message
3. **Format**: Single message without numbering

**Verification**:
- [ ] Only one message generated
- [ ] No numbering prefix (1., 2., etc.)
- [ ] Message follows standard format

**Commands to run**:
```bash
node src/index.js -c 1
```

### Test 3.2: Multiple Messages Test  
**Purpose**: Verify multiple message generation with numbering

**Steps**:
1. Execute command: `node src/index.js -c 3`
2. **Expected**: Three numbered messages
3. **Format**: `1. [message]`, `2. [message]`, `3. [message]`

**Verification**:
- [ ] Exactly 3 messages generated
- [ ] Messages numbered 1, 2, 3
- [ ] All messages different (if no seed used)
- [ ] Proper formatting maintained

**Commands to run**:
```bash
node src/index.js -c 3
node src/index.js -c 5
node src/index.js -c 10
```

### Test 3.3: Maximum Count Boundary Test
**Purpose**: Verify maximum count limit (100) works

**Steps**:
1. Execute command: `node src/index.js -c 100`
2. **Expected**: Exactly 100 numbered messages
3. Count messages manually or with pipe

**Verification**:
- [ ] Exactly 100 messages generated
- [ ] All messages numbered 1-100
- [ ] No errors or performance issues
- [ ] Reasonable execution time (< 5 seconds)

**Commands to run**:
```bash
node src/index.js -c 100
node src/index.js -c 100 | wc -l  # Count lines (macOS/Linux)
```

---

## Tour 4: Deterministic Randomization Testing

### Test 4.1: Basic Seed Test
**Purpose**: Verify seeded randomization produces consistent output

**Steps**:
1. Execute with seed: `node src/index.js --seed 42`
2. Record the exact output
3. Execute again: `node src/index.js --seed 42`
4. Compare outputs - they must be identical

**Verification**:
- [ ] Same seed produces identical output
- [ ] Message is well-formed
- [ ] Behavior is truly deterministic

**Commands to run**:
```bash
# Run these and compare outputs manually
node src/index.js --seed 42
node src/index.js --seed 42
node src/index.js --seed 42
```

### Test 4.2: Different Seeds Test
**Purpose**: Verify different seeds produce different outputs

**Steps**:
1. Execute: `node src/index.js --seed 42`
2. Execute: `node src/index.js --seed 43`  
3. Execute: `node src/index.js --seed 100`
4. Compare outputs - they should all differ

**Verification**:
- [ ] Different seeds produce different messages
- [ ] All messages are well-formed
- [ ] Clear variation between seeds

**Commands to run**:
```bash
node src/index.js --seed 42
node src/index.js --seed 43
node src/index.js --seed 100
```

### Test 4.3: Seed with Multiple Messages Test
**Purpose**: Verify seeded sequences are reproducible

**Steps**:
1. Execute: `node src/index.js --seed 123 -c 5`
2. Record all 5 messages and their order
3. Execute again: `node src/index.js --seed 123 -c 5`
4. Verify exact sequence match

**Verification**:
- [ ] Same sequence of 5 messages every time
- [ ] Same order maintained
- [ ] All 5 messages well-formed

**Commands to run**:
```bash
# Compare these outputs - should be identical
node src/index.js --seed 123 -c 5
node src/index.js --seed 123 -c 5
```

---

## Tour 5: Output Format Testing

### Test 5.1: Plain Format Test (Default)
**Purpose**: Verify default plain text output

**Steps**:
1. Execute: `node src/index.js -f plain`
2. Execute: `node src/index.js` (default)
3. Compare outputs - should be identical

**Expected Output**:
```
Today you will [action] [subject] [twist].
```

**Verification**:
- [ ] Simple message text only
- [ ] No extra formatting
- [ ] No metadata included
- [ ] Identical to default behavior

**Commands to run**:
```bash
node src/index.js -f plain
node src/index.js
```

### Test 5.2: JSON Format Test
**Purpose**: Verify JSON output is valid and complete

**Steps**:
1. Execute: `node src/index.js -f json`
2. Copy output and validate JSON syntax
3. Verify required fields present

**Expected Output Structure**:
```json
{
  "message": "Today you will pursue excellence dreams through small daily actions.",
  "theme": "inspirational"
}
```

**Verification**:
- [ ] Valid JSON syntax (test with JSON validator)
- [ ] Contains "message" field
- [ ] Contains "theme" field  
- [ ] Message content is correct
- [ ] Theme matches expected value

**Commands to run**:
```bash
node src/index.js -f json
node src/index.js -f json -t astrology
node src/index.js -f json | python -m json.tool  # Validate JSON
```

### Test 5.3: Detailed Format Test
**Purpose**: Verify detailed format includes all metadata

**Steps**:
1. Execute: `node src/index.js -f detailed -m`
2. Verify all metadata fields present
3. Check field formatting

**Expected Output Structure**:
```
Message: [actual message]
Theme: inspirational
Components: [subject] + [action] + [twist]
Word Count: [number]
Generated: [ISO timestamp]
```

**Verification**:
- [ ] All lines present with correct labels
- [ ] Components show actual values used
- [ ] Word count is accurate
- [ ] Timestamp is valid ISO format
- [ ] Message line contains full message

**Commands to run**:
```bash
node src/index.js -f detailed -m
node src/index.js -f detailed -m --seed 42
```

### Test 5.4: Markdown Format Test
**Purpose**: Verify Markdown formatting is correct

**Steps**:
1. Execute: `node src/index.js -f markdown -m`
2. Verify Markdown syntax elements
3. Check that it renders properly

**Expected Output Structure**:
```markdown
## Inspirational Message

> [actual message]

### Details

- **Theme:** inspirational
- **Components:** [components]
- **Word Count:** [number]
- **Generated:** [timestamp]
```

**Verification**:
- [ ] Contains H2 header (##)
- [ ] Contains blockquote (>) for message
- [ ] Contains H3 header (###) for details
- [ ] Contains bulleted list items (-) 
- [ ] Bold formatting (**) used correctly

**Commands to run**:
```bash
node src/index.js -f markdown -m
node src/index.js -f markdown -m -t jokes
```

### Test 5.5: JSON with Multiple Messages Test
**Purpose**: Verify JSON array format for multiple messages

**Steps**:
1. Execute: `node src/index.js -f json -c 3`
2. Verify valid JSON array syntax
3. Check array structure

**Expected Output Structure**:
```json
[
{
  "message": "...",
  "theme": "inspirational",
  "id": 1,
  "batchId": [timestamp]
},
{
  "message": "...",
  "theme": "inspirational", 
  "id": 2,
  "batchId": [timestamp]
},
{
  "message": "...",
  "theme": "inspirational",
  "id": 3,
  "batchId": [timestamp]
}
]
```

**Verification**:
- [ ] Valid JSON array syntax
- [ ] Exactly 3 objects in array
- [ ] Each object has id: 1, 2, 3
- [ ] All objects have same batchId
- [ ] All required fields present

**Commands to run**:
```bash
node src/index.js -f json -c 3
node src/index.js -f json -c 3 | python -m json.tool
```

---

## Tour 6: Advanced Features Testing

### Test 6.1: Intensity Filtering Test
**Purpose**: Verify intensity levels filter twist phrases correctly

**Steps**:
1. Execute low: `node src/index.js -i low -c 5`
2. Execute medium: `node src/index.js -i medium -c 5`  
3. Execute high: `node src/index.js -i high -c 5`
4. Compare ending phrases for intensity differences

**Expected Behavior**:
- **Low**: Gentle, subtle endings
- **Medium**: Moderate impact statements
- **High**: Bold, dramatic conclusions

**Verification**:
- [ ] Low intensity messages are gentle/subtle
- [ ] High intensity messages are bold/dramatic
- [ ] Clear differences between intensity levels
- [ ] All messages well-formed

**Commands to run**:
```bash
node src/index.js -i low -c 5
node src/index.js -i medium -c 5
node src/index.js -i high -c 5
```

### Test 6.2: No Duplicates Feature Test
**Purpose**: Verify --no-duplicates prevents component reuse

**Steps**:
1. Execute: `node src/index.js --no-duplicates -m`
2. Check metadata components
3. Verify no repeated words between subject/action/twist

**Expected Behavior**:
- Subject, action, and twist should have no overlapping words
- Metadata should show "noDuplicates: true"

**Verification**:
- [ ] No word appears in multiple components
- [ ] Metadata shows noDuplicates enabled
- [ ] Message quality maintained
- [ ] Feature works with other options

**Commands to run**:
```bash
node src/index.js --no-duplicates -m
node src/index.js --no-duplicates -m -c 3
node src/index.js --no-duplicates -f detailed -m
```

### Test 6.3: Metadata Display Test
**Purpose**: Verify metadata includes all relevant information

**Steps**:
1. Execute: `node src/index.js -m`
2. Execute: `node src/index.js -m --seed 42`
3. Execute: `node src/index.js -m --no-duplicates`
4. Verify metadata completeness

**Expected Metadata Fields**:
- components: {subject, action, twist}
- intensity: "mixed" or specific level
- timestamp: ISO format
- wordCount: accurate count
- seed: (when provided)
- noDuplicates: (when enabled)

**Verification**:
- [ ] All fields present when appropriate
- [ ] Values are accurate and meaningful
- [ ] Timestamp is valid ISO format
- [ ] Word count matches actual message

**Commands to run**:
```bash
node src/index.js -m
node src/index.js -m --seed 42
node src/index.js -m --no-duplicates
node src/index.js -m -i high
```

---

## Tour 7: Error Handling Testing

### Test 7.1: Invalid Theme Test
**Purpose**: Verify helpful error messages for invalid themes

**Steps**:
1. Execute: `node src/index.js -t invalidtheme`
2. Record error message
3. Verify exit code is non-zero

**Expected Error**:
```
Error: Invalid theme: invalidtheme
Available themes: inspirational, astrology, jokes
Example: node src/index.js -t jokes
```

**Verification**:
- [ ] Clear error message about invalid theme
- [ ] Lists all available themes
- [ ] Provides usage example
- [ ] Exit code is 1 (error)

**Commands to run**:
```bash
node src/index.js -t invalidtheme
echo $?  # Should show 1 (error)
node src/index.js -t wrongtheme
node src/index.js -t ""
```

### Test 7.2: Invalid Count Test
**Purpose**: Verify count validation and error messages

**Steps**:
1. Execute: `node src/index.js -c 0`
2. Execute: `node src/index.js -c -5`
3. Execute: `node src/index.js -c 150`
4. Execute: `node src/index.js -c abc`

**Expected Errors**:
- Count = 0: "Count must be between 1 and 100"
- Count = -5: "Count must be between 1 and 100"  
- Count = 150: "Count must be between 1 and 100"
- Count = abc: Error about invalid count format

**Verification**:
- [ ] Clear range error for 0, negative, > 100
- [ ] Type error for non-numeric input
- [ ] Helpful suggestions provided
- [ ] Exit code is 1 for all errors

**Commands to run**:
```bash
node src/index.js -c 0
node src/index.js -c -5
node src/index.js -c 150
node src/index.js -c abc
```

### Test 7.3: Invalid Format Test
**Purpose**: Verify format validation

**Steps**:
1. Execute: `node src/index.js -f invalidformat`
2. Verify error message quality

**Expected Error**:
```
Error: Invalid format: invalidformat. Valid formats: plain, json, detailed, markdown
```

**Verification**:
- [ ] Lists all valid formats
- [ ] Clear error message
- [ ] Exit code is 1

**Commands to run**:
```bash
node src/index.js -f invalidformat
node src/index.js -f xml
node src/index.js -f ""
```

### Test 7.4: Invalid Seed Test
**Purpose**: Verify seed validation

**Steps**:
1. Execute: `node src/index.js --seed abc`
2. Execute: `node src/index.js --seed 1.5`
3. Verify error handling

**Expected Error**:
```
Error: Seed must be a valid integer, got: abc
```

**Verification**:
- [ ] Clear error about seed format
- [ ] Shows invalid value that was provided
- [ ] Exit code is 1

**Commands to run**:
```bash
node src/index.js --seed abc
node src/index.js --seed 1.5
node src/index.js --seed ""
```

---

## Tour 8: Complex Combinations Testing

### Test 8.1: Multi-Option Combination Test
**Purpose**: Verify complex option combinations work correctly

**Steps**:
1. Execute: `node src/index.js -t astrology -c 3 -f json --seed 42`
2. Verify all options respected
3. Check output structure

**Expected Behavior**:
- 3 astrology-themed messages
- JSON array format
- Reproducible with seed 42
- All messages contain astrology content

**Verification**:
- [ ] Exactly 3 messages in JSON array
- [ ] All messages have astrology theme
- [ ] Output is reproducible
- [ ] Valid JSON structure

**Commands to run**:
```bash
node src/index.js -t astrology -c 3 -f json --seed 42
node src/index.js -t astrology -c 3 -f json --seed 42  # Should be identical
```

### Test 8.2: Maximum Complexity Test
**Purpose**: Test all major features together

**Steps**:
1. Execute: `node src/index.js -t jokes -c 5 --seed 123 -f markdown -m -i high --no-duplicates`
2. Verify all features working together
3. Check comprehensive output

**Expected Behavior**:
- 5 joke-themed messages
- High intensity only
- Seeded (reproducible)
- Markdown format with metadata
- No duplicate components in each message

**Verification**:
- [ ] Exactly 5 messages generated
- [ ] All jokes theme content
- [ ] Markdown formatting correct
- [ ] Metadata shows all features
- [ ] No component duplicates within messages
- [ ] Output reproducible with same command

**Commands to run**:
```bash
node src/index.js -t jokes -c 5 --seed 123 -f markdown -m -i high --no-duplicates
```

---

## Tour 9: Performance and Edge Cases

### Test 9.1: Performance Test
**Purpose**: Verify acceptable performance characteristics

**Steps**:
1. Time startup: `time node src/index.js`
2. Time large batch: `time node src/index.js -c 100`
3. Monitor memory usage if possible

**Expected Performance**:
- Startup: < 1 second
- 100 messages: < 5 seconds
- Memory: < 100MB

**Verification**:
- [ ] Startup time acceptable
- [ ] Large batch completes quickly
- [ ] No memory issues or crashes

**Commands to run**:
```bash
time node src/index.js
time node src/index.js -c 100
```

### Test 9.2: Boundary Value Test
**Purpose**: Test boundary conditions

**Steps**:
1. Minimum count: `node src/index.js -c 1`
2. Maximum count: `node src/index.js -c 100`
3. Large seed: `node src/index.js --seed 2147483647`
4. Zero seed: `node src/index.js --seed 0`
5. Negative seed: `node src/index.js --seed -123`

**Verification**:
- [ ] All boundary values handled correctly
- [ ] No errors or crashes
- [ ] Output quality maintained

**Commands to run**:
```bash
node src/index.js -c 1
node src/index.js -c 100
node src/index.js --seed 2147483647
node src/index.js --seed 0
node src/index.js --seed -123
```

---

## Tour 10: Script vs Modular Comparison

### Test 10.1: Basic Output Comparison
**Purpose**: Compare script.js vs src/index.js outputs

**Steps**:
1. Execute: `node script.js`
2. Execute: `node src/index.js`
3. Compare message structure and quality

**Expected Differences**:
- Script starts with "True", modular starts with "Today you will"
- Both should have 3 components
- Both should be grammatically correct

**Verification**:
- [ ] Both generate valid messages
- [ ] Different prefixes but similar structure
- [ ] Both use 3-component composition
- [ ] Both end with periods

**Commands to run**:
```bash
node script.js
node src/index.js
```

### Test 10.2: Feature Availability Comparison
**Purpose**: Verify feature differences between versions

**Steps**:
1. Test script.js with arguments: `node script.js --help`
2. Test modular help: `node src/index.js --help`
3. Compare available features

**Expected Behavior**:
- script.js: Basic generation only, no CLI arguments
- src/index.js: Full CLI with all options

**Verification**:
- [ ] Script.js doesn't support CLI arguments
- [ ] Modular version has comprehensive CLI
- [ ] Both core generation functions work

---

## Verification Checklist Summary

After completing all tours, verify:

**Core Functionality**:
- [ ] Both versions generate messages
- [ ] All three themes work correctly
- [ ] Count parameter functions (1-100)
- [ ] All output formats work

**Advanced Features**:
- [ ] Seeded randomization is deterministic
- [ ] Intensity filtering affects outputs
- [ ] No-duplicates prevents component reuse
- [ ] Metadata displays correctly

**Error Handling**:
- [ ] Invalid inputs show helpful errors
- [ ] All error conditions tested
- [ ] Exit codes correct (0 for success, 1 for error)
- [ ] Error messages provide actionable guidance

**Performance**:
- [ ] Startup time < 1 second
- [ ] Large batches complete quickly
- [ ] No memory issues

**Usability**:
- [ ] Help documentation complete
- [ ] Examples work as documented
- [ ] Output is readable and well-formatted

**What I did & why it matters**: Created systematic testing procedures that ensure complete coverage of all features, edge cases, and error conditions. This allows anyone to thoroughly validate the CLI without missing critical functionality or introducing regressions.