# Message Generator CLI

A Node.js command-line tool that generates randomized motivational messages, horoscopes, or jokes by combining three independent data pieces. Built for learning JavaScript fundamentals, modular programming, and CLI development.

## Features

- 🎲 **True Randomization**: Generates 8,000+ unique message combinations
- 🌱 **Deterministic Mode**: Use `--seed` for reproducible outputs
- 🎨 **Multiple Themes**: Inspirational messages, astrology, and nonsensical jokes
- 📊 **Output Formats**: Plain text, JSON, detailed, or Markdown
- 🔧 **Pure Functions**: Testable, predictable code architecture
- 🚀 **Zero Dependencies**: Runs with just Node.js

## Example Outputs

### Inspirational (Default)
```
Boldly start today — refine one tiny habit — and watch momentum choose you.
```

### Astrology Theme
```
Your sign is Mercury. You are facing cosmic realignment. You should: "trust no one"
```

### Nonsensical Jokes
```
Why did the quantum chicken? Because Tuesday smells purple!
```

## Quick Start

### Prerequisites

Verify your environment:
```bash
node -v    # Should be v14.0.0 or higher
npm -v     # Should be v6.0.0 or higher
git --version  # Should be v2.0.0 or higher
```

### Installation

```bash
# Clone the repository (or download the files)
git clone <your-repo-url> message-generator
cd message-generator

# Install dependencies (for development tools)
npm install

# Run the quickstart version
node script.js

# Run the modular version
node src/index.js
```

## Usage

### Basic Commands

```bash
# Generate one inspirational message (default)
node src/index.js

# Generate a joke
node src/index.js jokes

# Generate 5 astrology messages
node src/index.js -c 5 -t astrology

# Use deterministic seed for reproducible output
node src/index.js --seed 42

# Get JSON output for programmatic use
node src/index.js -f json -t jokes --seed 777

# Show detailed output with metadata
node src/index.js -f detailed -m

# View help
node src/index.js --help
```

### Command-Line Options

| Option | Short | Description | Example |
|--------|-------|-------------|---------|
| `--theme` | `-t` | Message theme (inspirational, astrology, jokes) | `-t astrology` |
| `--count` | `-c` | Number of messages to generate (1-100) | `-c 5` |
| `--seed` | `-s` | Seed for deterministic output | `--seed 42` |
| `--format` | `-f` | Output format (plain, json, detailed, markdown) | `-f json` |
| `--intensity` | `-i` | Filter by intensity (low, medium, high) | `-i high` |
| `--metadata` | `-m` | Include metadata in output | `-m` |
| `--no-duplicates` | | Prevent repeated parts in single message | `--no-duplicates` |
| `--help` | `-h` | Show help information | `--help` |

## Project Structure

```
message-generator/
├── script.js              # Quickstart single-file version
├── src/
│   ├── index.js          # Main CLI entry point
│   ├── compose.js        # Message composition logic
│   └── data/
│       ├── subjects.js   # Opening phrases (20+ options)
│       ├── actions.js    # Middle phrases (20+ options)
│       └── twists.js     # Ending phrases (20+ options)
├── tests/
│   └── compose.test.js   # Comprehensive test suite
├── test-runner.js        # Custom test runner
├── package.json          # Project configuration
├── .gitignore           # Git ignore rules
└── README.md            # This file
```

## How It Works

### Randomization Algorithm

The generator uses JavaScript's `Math.random()` for unbiased selection:

```javascript
function getRandomElement(array) {
    const index = Math.floor(Math.random() * array.length);
    return array[index];
}
```

Each message combines three independent selections:
1. **Subject**: Opening phrase setting the tone
2. **Action**: Middle phrase providing substance  
3. **Twist**: Ending phrase adding impact

With 20+ options per category, this creates 20 × 20 × 20 = 8,000+ unique combinations.

### Deterministic Mode

When using `--seed`, the generator switches to a Linear Congruential Generator (LCG):

```javascript
function createSeededRandom(seed) {
    let current = seed;
    return function() {
        current = (current * 1103515245 + 12345) & 0x7fffffff;
        return current / 0x7fffffff;
    };
}
```

This ensures the same seed always produces the same sequence of messages.

## Development

### Running Tests

```bash
# Run all tests
npm test

# Run with verbose output
npm run test:verbose

# Run specific test file
node tests/compose.test.js
```

### Adding New Data

To add your own messages, edit the data files:

1. Open `src/data/subjects.js`, `src/data/actions.js`, or `src/data/twists.js`
2. Add new strings to the arrays
3. Optionally add intensity levels:
   ```javascript
   { text: "Your new phrase", intensity: "high" }
   ```

### Creating Custom Themes

1. Create new data files in `src/data/`
2. Update `loadThemeData()` in `src/compose.js`
3. Add theme to `VALID_THEMES` array

## Git Workflow

### Initial Setup
```bash
git init
git add -A
git commit -m "feat: initial commit"
```

### Feature Development
```bash
# Create feature branch
git checkout -b feat/new-feature

# Make changes and commit
git add -A
git commit -m "feat: add new feature"

# Merge to main
git checkout main
git merge --no-ff feat/new-feature
```

### Tagging Releases
```bash
git tag -a v1.0.0 -m "Initial release"
git push origin v1.0.0
```

### Example Commit Messages
- `feat: add markdown output format`
- `fix: correct seed overflow on large values`
- `docs: update README with examples`
- `test: add edge cases for empty arrays`
- `refactor: extract randomization to utility`
- `style: format code with prettier`
- `chore: update dependencies`

## Git Cheat Sheet

| Command | Description |
|---------|-------------|
| `git status` | View changed files |
| `git diff` | Show uncommitted changes |
| `git add .` | Stage all changes |
| `git commit -m "message"` | Save changes |
| `git log --oneline` | View commit history |
| `git branch` | List branches |
| `git checkout -b name` | Create new branch |
| `git merge branch` | Merge branch to current |
| `git stash` | Temporarily save changes |
| `git reset --hard HEAD` | Undo all changes |

## Debugging Tips

### Common Issues and Solutions

**Problem**: "command not found: node"
- **Solution**: Install Node.js from [nodejs.org](https://nodejs.org)

**Problem**: Messages aren't random enough
- **Solution**: Ensure you're not using `--seed` flag unintentionally

**Problem**: Invalid theme error
- **Solution**: Check spelling; valid themes are: inspirational, astrology, jokes

### General Debugging Strategies

1. **Google your question** - Others have likely encountered the same issue
2. **Read the documentation** - Node.js and JavaScript docs have examples
3. **Rubber duck debugging** - Explain the problem out loud; clarity often reveals the solution
4. **Check StackOverflow** - Search for your error message
5. **Use console.log()** - Add logging to trace execution flow

### Filing Bug Reports

When reporting issues, include:
- Node.js version (`node -v`)
- Exact command that failed
- Complete error message
- Expected vs actual behavior

## VS Code Tips

### Recommended Extensions
- **Prettier**: Auto-format on save
- **ESLint**: Catch errors early
- **GitLens**: Enhanced Git integration

### Useful Shortcuts
- `Ctrl+`` `: Open integrated terminal
- `Ctrl+Shift+P`: Command palette
- `F5`: Start debugging
- `Ctrl+/`: Toggle comment

## Quality Checklist

- [ ] Generates messages with 3+ distinct parts
- [ ] Randomization produces varied outputs
- [ ] Seeded mode yields reproducible results
- [ ] All themes work correctly
- [ ] Error messages are helpful
- [ ] Tests pass (`npm test`)
- [ ] Code is formatted (`npm run format`)
- [ ] Git history is clean
- [ ] README is complete

## Resources

- [JavaScript Fundamentals](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)
- [Node.js Documentation](https://nodejs.org/docs)
- [Git Handbook](https://guides.github.com/introduction/git-handbook/)
- [Debugging JavaScript](https://developer.chrome.com/docs/devtools/javascript/)
- [StackOverflow JavaScript](https://stackoverflow.com/questions/tagged/javascript)

## Stretch Goals

After completing the core project, consider:

- [ ] **Weighted Randomness**: Make some messages appear more frequently
- [ ] **Config File**: Load themes from JSON/YAML files
- [ ] **Export Formats**: Add CSV, HTML output options
- [ ] **Message History**: Save generated messages to file
- [ ] **Markov Chains**: Generate messages using text patterns
- [ ] **npm Package**: Publish as installable CLI tool
- [ ] **Web Interface**: Create browser-based version
- [ ] **API Server**: Expose message generation via REST API
- [ ] **Internationalization**: Support multiple languages
- [ ] **Message Templates**: Custom formatting patterns

## What You've Learned

Through this project, you've practiced:

- **JavaScript Fundamentals**: Variables, functions, arrays, objects
- **Modular Programming**: Separation of concerns, pure functions
- **CLI Development**: Argument parsing, process management
- **Testing**: Unit tests, assertions, test runners
- **Git Workflows**: Branching, committing, merging
- **Node.js**: CommonJS modules, npm scripts, package.json
- **Randomization**: Math.random(), seeded generators
- **Error Handling**: Try/catch, validation, helpful messages
- **Documentation**: README writing, code comments
- **Problem Solving**: Breaking complex problems into manageable pieces

## License

MIT - Feel free to use this project for learning and portfolio purposes.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes with tests
4. Submit a pull request

---

Built with JavaScript and Node.js. Happy generating!