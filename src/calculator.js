#!/usr/bin/env node
// calculator.js
// Supported operations:
// - addition
// - subtraction
// - multiplication
// - division

// Exported functions for programmatic use
function add(a, b) {
  return a + b;
}

function sub(a, b) {
  return a - b;
}

function mul(a, b) {
  return a * b;
}

function div(a, b) {
  if (b === 0) {
    throw new Error('Division by zero');
  }
  return a / b;
}

module.exports = { add, sub, mul, div };

// CLI wrapper
if (require.main === module) {
  const [,, op, aRaw, bRaw] = process.argv;

  const usage = `Usage: node calculator.js <operation> <a> <b>\n
Supported operations: add, sub, mul, div\nExamples:\n  node calculator.js add 1 2  # => 3`;

  if (!op || !aRaw || !bRaw) {
    console.error(usage);
    process.exit(2);
  }

  const a = Number(aRaw);
  const b = Number(bRaw);
  if (Number.isNaN(a) || Number.isNaN(b)) {
    console.error('Error: operands must be valid numbers');
    process.exit(3);
  }

  try {
    let result;
    switch (op) {
      case 'add':
        result = add(a, b);
        break;
      case 'sub':
        result = sub(a, b);
        break;
      case 'mul':
        result = mul(a, b);
        break;
      case 'div':
        result = div(a, b);
        break;
      default:
        console.error(`Unknown operation: ${op}\n` + usage);
        process.exit(4);
    }
    // Print result (no extra formatting)
    console.log(result);
  } catch (err) {
    console.error('Error:', err.message);
    process.exit(1);
  }
}
