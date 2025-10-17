import { expect, afterEach, vi } from 'vitest';
import { cleanup } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import React from 'react';

vi.mock('framer-motion', async () => {
  const motionModule = await vi.importActual('framer-motion');
  return {
    ...motionModule,
    AnimatePresence: ({ children }) => children,
    motion: {
      ...motionModule.motion,
      div: React.forwardRef((props, ref) => <div ref={ref} {...props} />),
      h1: React.forwardRef((props, ref) => <h1 ref={ref} {...props} />),
      span: React.forwardRef((props, ref) => <span ref={ref} {...props} />),
      img: React.forwardRef((props, ref) => <img ref={ref} {...props} />),
    },
  };
});

// runs a cleanup after each test case (e.g. clearing jsdom)
afterEach(() => {
  cleanup();
});