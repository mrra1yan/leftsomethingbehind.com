import { describe, expect, it } from 'vitest';
import { isValidEmail } from './validateEmail.js';

describe('isValidEmail', () => {
  it.each(['a@b.co', 'first.last@sub.example.com', '  user@site.org  '])('accepts %j', (value) => {
    expect(isValidEmail(value)).toBe(true);
  });

  it.each(['', 'no-at-sign', 'missing@tld', 'two@@signs.com', 'spa ce@x.com', '@x.com'])('rejects %j', (value) => {
    expect(isValidEmail(value)).toBe(false);
  });
});
