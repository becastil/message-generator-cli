#!/usr/bin/env node

/**
 * Simple Test Runner - No External Dependencies
 * 
 * This test runner demonstrates how to create a testing framework
 * without relying on external libraries like Jest or Mocha.
 * 
 * Educational Note: Test Runner Architecture
 * A test runner provides:
 * - Test discovery (finding test files)
 * - Test execution (running tests in isolation)
 * - Error handling (catching and reporting failures)
 * - Reporting (summarizing results)
 * - Process management (exit codes for CI/CD integration)
 * 
 * Key Concepts Demonstrated:
 * - Node.js module loading and execution
 * - Process management and exit codes
 * - Error capture and reporting
 * - File system operations for test discovery
 * - Console output formatting and colors
 */

const fs = require('fs');
const path = require('path');

/**
 * ANSI color codes for terminal output
 * Educational Note: Terminal Colors
 * ANSI escape codes allow colored output in terminals
 * This improves readability and user experience
 */
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  cyan: '\x1b[36m',
  bright: '\x1b[1m'
};

/**
 * Test runner configuration
 * Educational Note: Configuration Management
 * Centralizing configuration makes the test runner flexible
 * and easier to maintain
 */
const config = {
  testDirs: ['tests', 'test'], // Directories to search for tests
  testPattern: /\.test\.js$/, // Pattern to match test files
  timeout: 30000, // Test timeout in milliseconds
  verbose: process.argv.includes('--verbose') || process.argv.includes('-v'),
  watch: process.argv.includes('--watch') || process.argv.includes('-w')
};

/**
 * Test statistics tracking
 * Educational Note: Statistics Collection
 * Tracking metrics helps developers understand test health
 * and identify areas needing attention
 */
const stats = {
  totalFiles: 0,
  totalTests: 0,
  passedTests: 0,
  failedTests: 0,
  skippedTests: 0,
  startTime: Date.now(),
  failures: []
};

/**
 * Utility function to colorize console output
 * 
 * @param {string} text - Text to colorize
 * @param {string} color - Color name from colors object
 * @returns {string} - Colorized text
 */
function colorize(text, color) {
  if (process.stdout.isTTY) {
    return `${colors[color]}${text}${colors.reset}`;
  }
  return text;
}

/**
 * Print formatted header for test runner
 * Educational Note: User Experience
 * Clear, professional output helps developers quickly understand
 * what's happening and builds confidence in the tooling
 */
function printHeader() {
  console.log(colorize('\n🧪 Message Generator Test Suite', 'bright'));
  console.log(colorize('=' .repeat(50), 'cyan'));
  console.log(`Running tests at: ${new Date().toLocaleString()}`);
  console.log(`Node.js version: ${process.version}`);
  console.log(`Working directory: ${process.cwd()}`);
  
  if (config.verbose) {
    console.log(`Configuration:`, config);
  }
}

/**
 * Discover test files in specified directories
 * Educational Note: File Discovery
 * Automatic test discovery reduces maintenance overhead
 * and ensures new tests are automatically included
 * 
 * @returns {Array<string>} - Array of test file paths
 */
function discoverTestFiles() {
  const testFiles = [];
  
  for (const dir of config.testDirs) {
    const testDir = path.resolve(dir);
    
    if (fs.existsSync(testDir)) {
      const files = fs.readdirSync(testDir);
      
      for (const file of files) {
        if (config.testPattern.test(file)) {
          const filePath = path.join(testDir, file);
          testFiles.push(filePath);
          
          if (config.verbose) {
            console.log(`Found test file: ${filePath}`);
          }
        }
      }
    }
  }
  
  stats.totalFiles = testFiles.length;
  
  if (testFiles.length === 0) {
    console.log(colorize('⚠️  No test files found!', 'yellow'));
    console.log(`Searched in directories: ${config.testDirs.join(', ')}`);
    console.log(`Looking for files matching: ${config.testPattern}`);
  }
  
  return testFiles;
}

/**
 * Execute a single test file with error handling
 * Educational Note: Process Isolation
 * Running tests in separate processes would provide better isolation
 * but requires more complex implementation. Here we use try/catch
 * to isolate errors within the same process.
 * 
 * @param {string} filePath - Path to test file
 * @returns {Promise<Object>} - Test execution results
 */
async function runTestFile(filePath) {
  const fileName = path.basename(filePath);
  console.log(colorize(`\n📝 Running: ${fileName}`, 'blue'));
  console.log('-'.repeat(30));
  
  const fileStart = Date.now();
  let fileStats = {
    file: fileName,
    passed: 0,
    failed: 0,
    errors: [],
    duration: 0
  };
  
  try {
    // Clear require cache to ensure fresh test execution
    // Educational Note: Module Caching
    // Node.js caches required modules. For testing, we often want
    // fresh module instances to avoid state pollution between tests
    delete require.cache[require.resolve(path.resolve(filePath))];
    
    // Capture console output during test execution
    const originalLog = console.log;
    const originalError = console.error;
    const logs = [];
    
    if (!config.verbose) {
      console.log = (...args) => logs.push(args.join(' '));
      console.error = (...args) => logs.push(`ERROR: ${args.join(' ')}`);
    }
    
    // Execute the test file
    require(path.resolve(filePath));
    
    // Restore console functions
    console.log = originalLog;
    console.error = originalError;
    
    if (!config.verbose && logs.length > 0) {
      logs.forEach(log => console.log(log));
    }
    
    console.log(colorize(`✅ ${fileName} completed successfully`, 'green'));
    
  } catch (error) {
    console.log(colorize(`❌ ${fileName} failed`, 'red'));
    console.error(`Error: ${error.message}`);
    
    if (config.verbose && error.stack) {
      console.error(`Stack trace:\n${error.stack}`);
    }
    
    fileStats.errors.push({
      message: error.message,
      stack: error.stack
    });
    fileStats.failed++;
    stats.failures.push({
      file: fileName,
      error: error.message
    });
  }
  
  fileStats.duration = Date.now() - fileStart;
  return fileStats;
}

/**
 * Print comprehensive test summary
 * Educational Note: Result Reporting
 * Clear summaries help developers quickly understand test results
 * and identify what needs attention
 * 
 * @param {Array<Object>} fileResults - Results from all test files
 */
function printSummary(fileResults) {
  const totalDuration = Date.now() - stats.startTime;
  
  console.log(colorize('\n📊 Test Summary', 'bright'));
  console.log(colorize('=' .repeat(50), 'cyan'));
  
  console.log(`Files run: ${stats.totalFiles}`);
  console.log(`Total duration: ${totalDuration}ms`);
  
  // Per-file breakdown
  if (config.verbose && fileResults.length > 0) {
    console.log(colorize('\n📋 Per-file Results:', 'blue'));
    fileResults.forEach(result => {
      const status = result.errors.length > 0 ? '❌' : '✅';
      console.log(`  ${status} ${result.file} (${result.duration}ms)`);
      
      if (result.errors.length > 0) {
        result.errors.forEach(error => {
          console.log(`    Error: ${error.message}`);
        });
      }
    });
  }
  
  // Final status
  if (stats.failures.length === 0) {
    console.log(colorize('\n🎉 All tests passed!', 'green'));
    process.exit(0);
  } else {
    console.log(colorize(`\n💥 ${stats.failures.length} test file(s) failed:`, 'red'));
    stats.failures.forEach(failure => {
      console.log(`  ❌ ${failure.file}: ${failure.error}`);
    });
    
    console.log(colorize('\nRun with --verbose for detailed error information', 'yellow'));
    process.exit(1);
  }
}

/**
 * Handle process signals for clean shutdown
 * Educational Note: Process Management
 * Proper signal handling allows for graceful shutdown
 * and cleanup when tests are interrupted
 */
function setupSignalHandlers() {
  process.on('SIGINT', () => {
    console.log(colorize('\n\n⏹️  Test run interrupted by user', 'yellow'));
    process.exit(130); // Standard exit code for SIGINT
  });
  
  process.on('SIGTERM', () => {
    console.log(colorize('\n\n⏹️  Test run terminated', 'yellow'));
    process.exit(143); // Standard exit code for SIGTERM
  });
  
  // Handle uncaught errors gracefully
  process.on('uncaughtException', (error) => {
    console.error(colorize(`\n💥 Uncaught Exception: ${error.message}`, 'red'));
    if (config.verbose) {
      console.error(error.stack);
    }
    process.exit(1);
  });
  
  process.on('unhandledRejection', (reason, promise) => {
    console.error(colorize(`\n💥 Unhandled Rejection: ${reason}`, 'red'));
    if (config.verbose) {
      console.error('Promise:', promise);
    }
    process.exit(1);
  });
}

/**
 * Main test runner function
 * Educational Note: Async Coordination
 * The main function coordinates all test runner activities
 * and handles both synchronous and asynchronous operations
 */
async function main() {
  // Setup signal handlers for clean shutdown
  setupSignalHandlers();
  
  // Print header and configuration
  printHeader();
  
  // Discover test files
  const testFiles = discoverTestFiles();
  
  if (testFiles.length === 0) {
    process.exit(1);
  }
  
  // Execute all test files
  const fileResults = [];
  
  for (const filePath of testFiles) {
    const result = await runTestFile(filePath);
    fileResults.push(result);
  }
  
  // Print comprehensive summary
  printSummary(fileResults);
}

/**
 * Show usage information
 */
function showHelp() {
  console.log(`
${colorize('Message Generator Test Runner', 'bright')}

USAGE:
  node test-runner.js [OPTIONS]

OPTIONS:
  -h, --help     Show this help message
  -v, --verbose  Show detailed output and error traces
  -w, --watch    Watch for file changes (not implemented yet)

EXAMPLES:
  node test-runner.js           # Run all tests
  node test-runner.js -v        # Run with verbose output
  node test-runner.js --help    # Show this help

CONFIGURATION:
  Test directories: ${config.testDirs.join(', ')}
  Test file pattern: ${config.testPattern}
  Timeout: ${config.timeout}ms

The test runner automatically discovers test files and executes them
with proper error handling and reporting. Exit codes follow standard
conventions for CI/CD integration:
  0: All tests passed
  1: One or more tests failed
  130: Interrupted by user (SIGINT)
  143: Terminated by system (SIGTERM)
`);
}

// Handle command line arguments
if (process.argv.includes('--help') || process.argv.includes('-h')) {
  showHelp();
  process.exit(0);
}

// Export for potential programmatic usage
module.exports = {
  main,
  runTestFile,
  discoverTestFiles,
  config,
  stats
};

// Execute main function if this script is run directly
if (require.main === module) {
  main().catch(error => {
    console.error(colorize(`Fatal error: ${error.message}`, 'red'));
    if (config.verbose) {
      console.error(error.stack);
    }
    process.exit(1);
  });
}