import { render, screen, fireEvent } from '@testing-library/react';
import BrushPresets from './BrushPresets';
import { describe, it, expect, vi } from 'vitest';

const mockPresets = [
  { id: '1', name: 'Preset 1', settings: { size: 5, color: '#ff0000' } },
  { id: '2', name: 'Preset 2', settings: { size: 10, color: '#00ff00' } },
];

describe('BrushPresets', () => {
  it('renders the presets and controls', () => {
    render(
      <BrushPresets
        presets={mockPresets}
        onSelectPreset={() => {}}
        onSavePreset={() => {}}
      />
    );
    expect(screen.getByText('Brush Presets')).toBeInTheDocument();
    expect(screen.getByText('Preset 1')).toBeInTheDocument();
    expect(screen.getByText('Preset 2')).toBeInTheDocument();
    expect(screen.getByText('Save Preset')).toBeInTheDocument();
  });

  it('calls the correct functions when buttons are clicked', () => {
    const onSelectPreset = vi.fn();
    const onSavePreset = vi.fn();

    render(
      <BrushPresets
        presets={mockPresets}
        onSelectPreset={onSelectPreset}
        onSavePreset={onSavePreset}
      />
    );

    fireEvent.click(screen.getByText('Preset 1'));
    expect(onSelectPreset).toHaveBeenCalledWith({ size: 5, color: '#ff0000' });

    const input = screen.getByPlaceholderText('Preset name');
    fireEvent.change(input, { target: { value: 'New Preset' } });
    fireEvent.click(screen.getByText('Save Preset'));
    expect(onSavePreset).toHaveBeenCalledWith('New Preset');
  });
});