import { render, screen, fireEvent } from '@testing-library/react';
import Layers from './Layers';
import { describe, it, expect, vi } from 'vitest';
import React from 'react';

const mockLayers = [
  { id: 1, name: 'Layer 1', visible: true },
  { id: 2, name: 'Layer 2', visible: true },
];

describe('Layers', () => {
  it('renders the layers and controls', () => {
    render(
      <Layers
        layers={mockLayers}
        setLayers={() => {}}
        activeLayer={1}
        onSelectLayer={() => {}}
        onAddLayer={() => {}}
        onDeleteLayer={() => {}}
        onToggleVisibility={() => {}}
      />
    );
    expect(screen.getByText('Layers')).toBeInTheDocument();
    expect(screen.getByText('Layer 1')).toBeInTheDocument();
    expect(screen.getByText('Layer 2')).toBeInTheDocument();
    expect(screen.getByText('Add Layer')).toBeInTheDocument();
  });

  it('calls the correct functions when buttons are clicked', () => {
    const onAddLayer = vi.fn();
    const onDeleteLayer = vi.fn();
    const onToggleVisibility = vi.fn();
    const onSelectLayer = vi.fn();

    render(
      <Layers
        layers={mockLayers}
        setLayers={() => {}}
        activeLayer={1}
        onSelectLayer={onSelectLayer}
        onAddLayer={onAddLayer}
        onDeleteLayer={onDeleteLayer}
        onToggleVisibility={onToggleVisibility}
      />
    );

    fireEvent.click(screen.getByText('Add Layer'));
    expect(onAddLayer).toHaveBeenCalled();

    const layer1 = screen.getByText('Layer 1');
    fireEvent.click(layer1);
    expect(onSelectLayer).toHaveBeenCalledWith(1);

    const deleteButtons = screen.getAllByText('🗑️');
    fireEvent.click(deleteButtons[0]);
    expect(onDeleteLayer).toHaveBeenCalledWith(1);

    const visibilityButtons = screen.getAllByText('👁️');
    fireEvent.click(visibilityButtons[0]);
    expect(onToggleVisibility).toHaveBeenCalledWith(1);
  });
});