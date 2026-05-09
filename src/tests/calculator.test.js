const { add, sub, mul, div } = require('../calculator');

describe('calculator basic operations', () => {
  test('2 + 3 = 5', () => {
    expect(add(2,3)).toBe(5);
  });

  test('10 - 4 = 6', () => {
    expect(sub(10,4)).toBe(6);
  });

  test('45 * 2 = 90', () => {
    expect(mul(45,2)).toBe(90);
  });

  test('20 / 5 = 4', () => {
    expect(div(20,5)).toBe(4);
  });
});

describe('calculator edge cases', () => {
  test('division by zero throws', () => {
    expect(() => div(1,0)).toThrow(/Division by zero/);
  });

  test('supports negative numbers', () => {
    expect(add(-2,3)).toBe(1);
    expect(sub(-5,-2)).toBe(-3);
    expect(mul(-3,4)).toBe(-12);
    expect(div(-8,2)).toBe(-4);
  });

  test('supports decimals', () => {
    expect(add(1.5,2.25)).toBeCloseTo(3.75);
    expect(div(1,3)).toBeCloseTo(1/3);
  });
});

