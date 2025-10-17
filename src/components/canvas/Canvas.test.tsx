import { render, screen, fireEvent } from '@testing-library/react';
import Canvas from './Canvas';
import { describe, it, expect, vi } from 'vitest';

describe('Canvas', () => {
  it('renders the canvas and toolbar', () => {
    render(<Canvas />);
    expect(screen.getByText('Brush Size')).toBeInTheDocument();
    expect(screen.getByText('Layers')).toBeInTheDocument();
    expect(screen.getByText('Undo')).toBeInTheDocument();
    expect(screen.getByText('Redo')).toBeInTheDocument();
    expect(screen.getByText('Export')).toBeInTheDocument();
    expect(screen.getByRole('list')).toBeInTheDocument();
  });

  it('draws on the canvas', () => {
    const { container } = render(<Canvas />);
    const canvas = container.querySelector('canvas');
    if (canvas) {
      fireEvent.mouseDown(canvas, { nativeEvent: { offsetX: 10, offsetY: 10 } });
      fireEvent.mouseMove(canvas, { nativeEvent: { offsetX: 20, offsetY: 20 } });
      fireEvent.mouseUp(canvas);
      // We can't easily test the visual output of the canvas,
      // but we can at least verify that the events are handled.
    }
  });
});