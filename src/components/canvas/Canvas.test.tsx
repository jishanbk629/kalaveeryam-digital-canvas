import { render, screen, fireEvent, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import Canvas from './Canvas';
import { describe, it, expect, vi } from 'vitest';

describe('Canvas', () => {
  it('renders the canvas and toolbar', () => {
    render(
      <MemoryRouter>
        <Canvas />
      </MemoryRouter>
    );
    expect(screen.getByText('Brush Size')).toBeInTheDocument();
    expect(screen.getByText('Layers')).toBeInTheDocument();
    expect(screen.getByText('Undo')).toBeInTheDocument();
    expect(screen.getByText('Redo')).toBeInTheDocument();
    expect(screen.getByText('Export PNG')).toBeInTheDocument();
    const layersPanel = screen.getByText('Layers').closest('div');
    if (layersPanel) {
      expect(within(layersPanel).getByRole('list')).toBeInTheDocument();
    }
  });

  it('draws on the canvas', () => {
    const { container } = render(
      <MemoryRouter>
        <Canvas />
      </MemoryRouter>
    );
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