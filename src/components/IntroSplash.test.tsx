import { render, screen, act } from '@testing-library/react';
import IntroSplash from './IntroSplash';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

describe('IntroSplash', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders the welcome text after a delay', () => {
    render(<IntroSplash onComplete={() => {}} />);

    expect(screen.queryByTestId('welcome-heading')).not.toBeInTheDocument();

    act(() => {
      vi.runAllTimers();
    });

    const heading = screen.getByTestId('welcome-heading');
    expect(heading).toBeInTheDocument();
    expect(heading.textContent).toBe('Welcome to Kalaveeryam – MIAC Arts Fest');
  });
});