// jest-dom adds custom jest matchers for asserting on DOM nodes.
// allows you to do things like:
// expect(element).toHaveTextContent(/react/i)
// learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom/vitest';

// Keep tests offline: any fetch a test doesn't mock fails like a network error.
// Tests that need data mock fetch themselves (see Blog.test.jsx).
beforeEach(() => {
  vi.stubGlobal('fetch', vi.fn(() => Promise.reject(new TypeError('Network disabled in tests'))));
});

afterEach(() => {
  vi.unstubAllGlobals();
});
