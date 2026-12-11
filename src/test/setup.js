import { afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';

// jsdom has no IntersectionObserver; useReveal relies on it.
// Stub it so components render, and never report intersection.
class IntersectionObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}
globalThis.IntersectionObserver ??= IntersectionObserverStub;

afterEach(() => {
  cleanup();
});
