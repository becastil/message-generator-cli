# Message Generator CLI - Quickstart Guide

## Platform-Specific Setup Instructions

### Prerequisites Verification

**All Platforms**: Before starting, verify you have the required tools installed.

#### Check Node.js Installation

**Windows (PowerShell)**:
```powershell
node --version
# Should show v14.0.0 or higher
npm --version  
# Should show v6.0.0 or higher
```

**macOS/Linux (Terminal)**:
```bash
node --version
# Should show v14.0.0 or higher
npm --version
# Should show v6.0.0 or higher
```

**If Node.js is missing**:
- Download from [nodejs.org](https://nodejs.org)
- Install LTS version (recommended)
- Restart terminal/PowerShell after installation

---

## Installation and Setup

### Windows (PowerShell)

#### 1. Clone and Navigate
```powershell
# Option A: If you have git
git clone <repository-url> message-generator
cd message-generator

# Option B: If downloaded as ZIP
# Extract ZIP file to desired location
cd path\to\extracted\message-generator
```

#### 2. Install Development Dependencies (Optional)
```powershell
npm install
# Installs ESLint and Prettier for development
```

#### 3. Verify Installation
```powershell
# Test quickstart version
node script.js

# Test modular version  
node src\index.js

# Test with arguments
node src\index.js --help
```

#### 4. Run Tests
```powershell
# Run all tests
npm test

# Run with verbose output
npm run test:verbose

# Test individual components
node test-script.js
node test-modular.js
node tests\compose.test.js
```

### macOS/Linux (Terminal)

#### 1. Clone and Navigate
```bash
# Option A: If you have git
git clone <repository-url> message-generator
cd message-generator

# Option B: If downloaded as ZIP/TAR
# Extract archive to desired location
cd path/to/extracted/message-generator
```

#### 2. Install Development Dependencies (Optional)
```bash
npm install
# Installs ESLint and Prettier for development
```

#### 3. Verify Installation  
```bash
# Test quickstart version
node script.js

# Test modular version
node src/index.js

# Test with arguments
node src/index.js --help
```

#### 4. Run Tests
```bash
# Run all tests
npm test

# Run with verbose output
npm run test:verbose

# Test individual components
node test-script.js
node test-modular.js  
node tests/compose.test.js
```

---

## Basic Usage Examples

### Quick Start Commands

**Generate Single Message (Default)**:
```bash
# Windows
node src\index.js

# macOS/Linux  
node src/index.js
```

**Expected Output**:
```
Today you will transform the world dreams one bold step at a time.
```

**Generate Themed Messages**:
```bash
# Inspirational (default)
node src/index.js inspirational

# Astrology predictions
node src/index.js astrology

# Jokes/humor
node src/index.js jokes
```

**Generate Multiple Messages**:
```bash
# 3 inspirational messages
node src/index.js -c 3

# 5 astrology messages  
node src/index.js -t astrology -c 5
```

### Format Options

**JSON Output**:
```bash
node src/index.js -f json
```

**Expected Output**:
```json
{
  "message": "Today you will embrace cosmic energy rising sign when stars align.",
  "theme": "inspirational"
}
```

**Detailed Output with Metadata**:
```bash
node src/index.js -f detailed -m
```

**Expected Output**:
```
Message: Today you will pursue excellence dreams through small daily actions.
Theme: inspirational
Components: dreams + pursue excellence + through small daily actions
Word Count: 9
Generated: 2025-08-14T12:00:00.000Z
```

**Markdown Format**:
```bash
node src/index.js -f markdown -m
```

### Advanced Features

**Deterministic Output (Reproducible)**:
```bash
# Same seed always produces same result
node src/index.js --seed 42
node src/index.js --seed 42  # Identical to above
```

**Intensity Filtering**:
```bash
# High-intensity endings only
node src/index.js -i high

# Low-intensity for gentle messages
node src/index.js -i low  
```

**Prevent Duplicate Components**:
```bash
# Ensure unique subject, action, and twist
node src/index.js --no-duplicates -m
```

---

## Testing Workflow

### Quick Verification Tests

**1. Basic Functionality Test**:
```bash
# Should generate different messages each time
node src/index.js
node src/index.js  
node src/index.js
```

**2. Deterministic Test**:
```bash
# These should produce identical output
node src/index.js --seed 123
node src/index.js --seed 123
```

**3. Theme Test**:
```bash
# Test all themes
node src/index.js -t inspirational
node src/index.js -t astrology  
node src/index.js -t jokes
```

**4. Format Test**:
```bash
# Test all output formats
node src/index.js -f plain
node src/index.js -f json
node src/index.js -f detailed -m
node src/index.js -f markdown -m
```

**5. Error Handling Test**:
```bash
# These should show helpful error messages
node src/index.js -t invalid
node src/index.js -c 0
node src/index.js -f badformat
node src/index.js --seed notanumber
```

### Comprehensive Test Suite

**Run All Automated Tests**:
```bash
npm test
```

**Expected Test Output**:
```
Running tests for Message Generator...

✓ generateThemedMessage - basic functionality
✓ generateThemedMessage - all themes work  
✓ generateThemedMessage - seeded randomization
✓ formatMessage - all output formats
✓ CLI argument parsing - valid inputs
✓ CLI argument parsing - error handling

Tests completed: 6 passed, 0 failed
```

**Individual Test Execution**:
```bash
# Test quickstart version
node test-script.js

# Test modular version
node test-modular.js

# Test core composition logic
node tests/compose.test.js
```

---

## Troubleshooting

### Common Issues and Solutions

#### "command not found: node"
**Problem**: Node.js not installed or not in PATH  
**Solution**:
- Install Node.js from [nodejs.org](https://nodejs.org)
- Restart terminal/PowerShell  
- Verify with `node --version`

#### "Cannot find module" errors
**Problem**: Missing dependencies or incorrect paths  
**Solution**:
```bash
# Ensure you're in the right directory
pwd  # Should show message-generator path

# Install dependencies if needed
npm install

# Use correct path separators
# Windows: node src\index.js
# macOS/Linux: node src/index.js
```

#### Messages are identical every time
**Problem**: Accidentally using seed parameter  
**Solution**:
```bash
# Remove --seed parameter for random output
node src/index.js  # Random
node src/index.js --seed 42  # Deterministic
```

#### "Invalid theme" error
**Problem**: Typo in theme name  
**Solution**:
```bash
# Valid themes (case-sensitive)
node src/index.js -t inspirational  # ✓
node src/index.js -t astrology     # ✓
node src/index.js -t jokes         # ✓
node src/index.js -t Inspirational # ✗ (case mismatch)
```

#### Tests failing
**Problem**: Code changes broke functionality  
**Solution**:
```bash
# Run verbose tests for details
npm run test:verbose

# Check specific test files
node tests/compose.test.js

# Verify basic functionality
node src/index.js --help
```

### Performance Considerations

**Startup Time**: < 100ms typical  
**Memory Usage**: < 50MB typical  
**Message Generation**: Near-instantaneous for 1-100 messages

**Large Batch Testing**:
```bash
# Test maximum count
node src/index.js -c 100

# Verify performance with timing
time node src/index.js -c 50  # macOS/Linux
Measure-Command { node src/index.js -c 50 }  # Windows PowerShell
```

---

## Development Environment Setup

### Code Editor Configuration

**VS Code Users**:
- Install recommended extensions when prompted
- Use integrated terminal for commands
- Debugger configuration provided in `.vscode/launch.json`

**Command Line Debugging**:
```bash
# Run with Node.js debugger
node --inspect src/index.js --help

# Or with inspector break
node --inspect-brk src/index.js --help
```

### Git Workflow (Optional)

**Initialize Repository**:
```bash
git init
git add .
git commit -m "Initial message generator setup"
```

**Create Feature Branch**:
```bash
git checkout -b test-enhancements
# Make changes...
git add .
git commit -m "Add new test scenarios"
```

### Code Quality Tools

**Run Linting** (if npm install was run):
```bash
npx eslint src/**/*.js
```

**Format Code**:
```bash  
npx prettier --write src/**/*.js
```

---

## Next Steps

### Learn More
1. **Read Documentation**: `README.md` for complete feature guide
2. **Explore Code**: Start with `script.js` for educational version
3. **Run Tests**: `npm test` to see comprehensive test examples
4. **Experiment**: Try different combinations of options

### Extend Functionality
1. **Add New Themes**: Edit data files in `src/data/`
2. **Create Custom Formats**: Modify `formatMessage()` in `src/compose.js`
3. **Build New Features**: Add CLI options in `src/index.js`

### Testing Your Changes
```bash
# Always test after modifications
npm test

# Test specific scenarios  
node src/index.js -t yournewtheme
node src/index.js -f yournewformat
```

### Getting Help
- **Check Error Messages**: Usually contain helpful suggestions
- **Use Help Flag**: `node src/index.js --help` for all options
- **Review Examples**: Look at test files for usage patterns
- **Read Source Code**: Well-commented for learning

---

**Ready to start generating messages!** Try running `node src/index.js` to see your first randomized message.