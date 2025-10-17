import React from 'react';

interface BrushPreset {
  id: string;
  name: string;
  settings: {
    size: number;
    color: string;
  };
}

interface BrushPresetsProps {
  presets: BrushPreset[];
  onSelectPreset: (settings: { size: number; color: string }) => void;
  onSavePreset: (name: string) => void;
}

const BrushPresets: React.FC<BrushPresetsProps> = ({
  presets,
  onSelectPreset,
  onSavePreset,
}) => {
  const [name, setName] = React.useState('');

  const handleSave = () => {
    if (name) {
      onSavePreset(name);
      setName('');
    }
  };

  return (
    <div className="p-2 bg-white rounded-md shadow-md">
      <h3 className="text-lg font-semibold mb-2">Brush Presets</h3>
      <ul>
        {presets.map((preset) => (
          <li
            key={preset.id}
            className="flex items-center justify-between p-2 rounded-md cursor-pointer hover:bg-gray-100"
            onClick={() => onSelectPreset(preset.settings)}
          >
            <span>{preset.name}</span>
          </li>
        ))}
      </ul>
      <div className="mt-2">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Preset name"
          className="w-full p-2 border rounded-md"
        />
        <button
          onClick={handleSave}
          className="mt-2 w-full p-2 bg-blue-500 text-white rounded-md"
        >
          Save Preset
        </button>
      </div>
    </div>
  );
};

export default BrushPresets;