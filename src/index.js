#!/usr/bin/env node

/**
 * Main Entry Point - CLI Interface and Application Coordination
 * 
 * This module demonstrates:
 * - Application architecture and entry point design
 * - Command-line interface development with Node.js
 * - Module coordination and dependency injection patterns
 * - Error handling and user experience design
 * - Process management and exit codes
 */

// Import our core composition module
const composer = require('./compose');

/**
 * Command-line argument parser
 * Enhanced with advanced CLI features including seeded randomization
 * Demonstrates comprehensive argument handling and validation patterns
 * 
 * Educational Note: Command-line argument parsing
 * - process.argv contains all command-line arguments
 * - Proper validation prevents runtime errors
 * - Default values ensure graceful fallbacks
 * 
 * @returns {Object} - Parsed command options
 */
function parseArguments() {
  const args = process.argv.slice(2); // Remove 'node' and script name
  
  const options = {
    theme: 'inspirational',    // default theme
    count: 1,                  // default message count
    format: 'plain',           // default output format
    intensity: null,           // no intensity filter by default
    includeMetadata: false,    // don't include metadata by default
    help: false,              // help flag
    seed: null,               // seed for deterministic randomization
    noDuplicates: false       // prevent duplicate components in single message
  };
  
  // Simple argument parsing - demonstrates basic CLI pattern
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    
    switch (arg) {
      case '-h':
      case '--help':
        options.help = true;
        break;
        
      case '-t':
      case '--theme':
        if (i + 1 < args.length) {
          options.theme = args[++i];
        }
        break;
        
      case '-c':
      case '--count':
        if (i + 1 < args.length) {
          const count = parseInt(args[++i], 10);
          if (!isNaN(count) && count > 0) {
            options.count = count;
          }
        }
        break;
        
      case '-f':
      case '--format':
        if (i + 1 < args.length) {
          options.format = args[++i];
        }
        break;
        
      case '-i':
      case '--intensity':
        if (i + 1 < args.length) {
          options.intensity = args[++i];
        }
        break;
        
      case '-m':
      case '--metadata':
        options.includeMetadata = true;
        break;
        
      case '-s':
      case '--seed':
        if (i + 1 < args.length) {
          const seed = parseInt(args[++i], 10);
          if (!isNaN(seed)) {
            options.seed = seed;
          } else {
            // Store invalid seed for error handling in main function
            options.invalidSeed = args[i];
          }
        }
        break;
        
      case '--no-duplicates':
        options.noDuplicates = true;
        break;
        
      default:
        // If argument doesn't match any flag, try to parse as theme
        if (!arg.startsWith('-') && composer.isValidTheme(arg)) {
          options.theme = arg;
        } else if (!arg.startsWith('-')) {
          // Unknown non-flag argument
          throw new Error(`Unknown argument: ${arg}`);
        }
        break;
    }
  }
  
  return options;
}

/**
 * Help message display function
 * Enhanced with new CLI features and educational content
 * Demonstrates comprehensive CLI documentation practices
 */
function displayHelp() {
  console.log(`
Message Generator - Advanced CLI Tool with Deterministic Features

USAGE:
  node src/index.js [OPTIONS] [THEME]

THEMES:
  inspirational    Motivational and empowering messages (default)
  astrology        Cosmic and mystical messages  
  jokes            Humorous and relatable messages

OPTIONS:
  -h, --help              Show this help message
  -t, --theme THEME       Set the message theme
  -c, --count NUMBER      Generate multiple messages (1-100)
  -f, --format FORMAT     Output format: plain, json, detailed, markdown
  -i, --intensity LEVEL   Filter by intensity: low, medium, high
  -m, --metadata          Include generation metadata
  -s, --seed NUMBER       Seed for deterministic randomization
  --no-duplicates         Prevent repeated components in single message

FORMATS:
  plain      Simple text output (default)
  json       Structured JSON data
  detailed   Verbose text with metadata
  markdown   Formatted Markdown output

DETERMINISTIC FEATURES:
  --seed NUMBER           Use specific seed for reproducible output
  --no-duplicates         Ensure unique components within single message

EXAMPLES:
  node src/index.js                           # Generate one inspirational message
  node src/index.js jokes                     # Generate one joke message  
  node src/index.js -t astrology -c 3         # Generate 3 astrology messages
  node src/index.js -t jokes -f markdown -m   # Generate markdown joke with metadata
  node src/index.js -c 5 -i high             # Generate 5 high-intensity messages
  node src/index.js --seed 12345 -c 3         # Generate 3 reproducible messages
  node src/index.js --no-duplicates -m        # Ensure unique components, show metadata

EDUCATIONAL FEATURES:
This tool demonstrates advanced JavaScript concepts:
- Seeded random number generation for deterministic behavior
- Command-line argument parsing and validation
- Pure functions with controlled randomness
- Functional programming patterns and composition
- Module architecture with separation of concerns
- Error handling and user experience design

RANDOMNESS CONCEPTS:
- Deterministic: Same seed produces identical results (useful for testing)
- Non-deterministic: Different results each run (default behavior)
- Seeded generators enable reproducible "randomness" for consistency
`);
}

/**
 * Enhanced error handler function
 * Provides context-aware error messages and helpful suggestions
 * 
 * Educational Note: Error handling best practices
 * - Provide specific, actionable error messages
 * - Include context and suggestions for resolution
 * - Use appropriate exit codes for different error types
 * 
 * @param {Error} error - The error to handle
 * @param {number} exitCode - Process exit code (default 1)
 */
function handleError(error, exitCode = 1) {
  console.error(`Error: ${error.message}`);
  
  // Provide helpful suggestions based on error type
  if (error.message.includes('Invalid theme')) {
    console.error(`Available themes: ${composer.getAvailableThemes().join(', ')}`);
    console.error('Example: node src/index.js -t jokes');
  }
  
  if (error.message.includes('Invalid format')) {
    console.error('Available formats: plain, json, detailed, markdown');
    console.error('Example: node src/index.js -f markdown');
  }
  
  if (error.message.includes('Count must be')) {
    console.error('Count must be a number between 1 and 100');
    console.error('Example: node src/index.js -c 5');
  }
  
  if (error.message.includes('Seed must be')) {
    console.error('Seed must be a valid integer');
    console.error('Example: node src/index.js --seed 12345');
  }
  
  if (error.message.includes('Unknown argument')) {
    console.error('Check your command syntax. Unknown arguments are not allowed.');
  }
  
  console.error('\nUse --help for complete usage information.');
  process.exit(exitCode);
}

/**
 * Enhanced application function with advanced CLI features
 * Demonstrates comprehensive option handling and validation
 * 
 * Educational Note: Input validation and error handling
 * - Validate all inputs before processing to prevent runtime errors
 * - Provide helpful error messages for better user experience
 * - Use proper error handling patterns for robust applications
 * 
 * @param {Object} options - Parsed command-line options
 */
function runApplication(options) {
  try {
    // Check for invalid seed before other validations
    if (options.invalidSeed) {
      throw new Error(`Seed must be a valid integer, got: ${options.invalidSeed}`);
    }
    
    // Enhanced theme validation with better error messages
    if (!composer.isValidTheme(options.theme)) {
      throw new Error(`Invalid theme: ${options.theme}`);
    }
    
    // Enhanced format validation
    const validFormats = ['plain', 'json', 'detailed', 'markdown'];
    if (!validFormats.includes(options.format.toLowerCase())) {
      throw new Error(`Invalid format: ${options.format}. Valid formats: ${validFormats.join(', ')}`);
    }
    
    // Enhanced count validation
    if (options.count < 1 || options.count > 100) {
      throw new Error('Count must be between 1 and 100');
    }
    
    // Set seed if provided for deterministic output
    if (options.seed !== null) {
      composer.setSeed(options.seed);
      
      // Educational note about deterministic behavior
      if (options.includeMetadata) {
        console.log(`Using seed ${options.seed} for deterministic output`);
      }
    }
    
    // Prepare generation options
    const generationOptions = {
      intensity: options.intensity,
      includeMetadata: options.includeMetadata,
      noDuplicates: options.noDuplicates,
      seed: options.seed
    };
    
    // Generate message(s) using enhanced composition module
    const messages = options.count === 1 
      ? [composer.generateThemedMessage(options.theme, generationOptions)]
      : composer.generateMultipleMessages(options.theme, options.count, generationOptions);
    
    // Output results with enhanced formatting
    messages.forEach((messageObj, index) => {
      const formatted = composer.formatMessage(messageObj, options.format);
      
      // Enhanced output formatting based on format type
      if (options.count > 1) {
        switch (options.format.toLowerCase()) {
          case 'plain':
            console.log(`${index + 1}. ${formatted}`);
            break;
          case 'json':
            if (index === 0) console.log('[');
            console.log(formatted + (index < messages.length - 1 ? ',' : ''));
            if (index === messages.length - 1) console.log(']');
            break;
          case 'markdown':
            console.log(formatted);
            if (index < messages.length - 1) console.log('---\n');
            break;
          default:
            console.log(formatted);
            if (index < messages.length - 1) console.log('---');
        }
      } else {
        console.log(formatted);
      }
    });
    
    // Success exit
    process.exit(0);
    
  } catch (error) {
    handleError(error);
  }
}

/**
 * Application entry point
 * Demonstrates main function pattern and application initialization
 */
function main() {
  // Parse command-line arguments
  const options = parseArguments();
  
  // Handle help request
  if (options.help) {
    displayHelp();
    process.exit(0);
  }
  
  // Run the main application
  runApplication(options);
}

/**
 * Module pattern demonstration
 * Export functions for testing while maintaining CLI functionality
 */
module.exports = {
  main,
  parseArguments,
  runApplication,
  handleError,
  displayHelp
};

/**
 * Self-executing pattern
 * Only run main() if this file is executed directly (not required as module)
 * This demonstrates the difference between module usage and script execution
 */
if (require.main === module) {
  main();
}