import { afterEach, describe, expect, it, vi } from 'vitest';
import { hasFinePointer, prefersReducedMotion } from './gsap.js';

function stubMatchMedia(matches) {
  vi.stubGlobal('matchMedia', (query) => ({ matches: matches.includes(query), media: query }));
}

describe('motion helpers', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('reports reduced motion only when the query matches', () => {
    stubMatchMedia(['(prefers-reduced-motion: reduce)']);
    expect(prefersReducedMotion()).toBe(true);
    stubMatchMedia([]);
    expect(prefersReducedMotion()).toBe(false);
  });

  it('detects a fine (mouse) pointer', () => {
    stubMatchMedia(['(pointer: fine)']);
    expect(hasFinePointer()).toBe(true);
    stubMatchMedia([]);
    expect(hasFinePointer()).toBe(false);
  });
});
