import React from 'react';

interface Layer {
  id: number;
  name: string;
  visible: boolean;
}

interface LayersProps {
  layers: Layer[];
  activeLayer: number;
  onSelectLayer: (id: number) => void;
  onAddLayer: () => void;
  onDeleteLayer: (id: number) => void;
  onToggleVisibility: (id: number) => void;
}

const Layers: React.FC<LayersProps> = ({
  layers,
  activeLayer,
  onSelectLayer,
  onAddLayer,
  onDeleteLayer,
  onToggleVisibility,
}) => {
  return (
    <div className="p-2 bg-white rounded-md shadow-md">
      <h3 className="text-lg font-semibold mb-2">Layers</h3>
      <ul>
        {layers.map((layer) => (
          <li
            key={layer.id}
            className={`flex items-center justify-between p-2 rounded-md cursor-pointer ${
              layer.id === activeLayer ? 'bg-blue-100' : ''
            }`}
            onClick={() => onSelectLayer(layer.id)}
          >
            <span>{layer.name}</span>
            <div className="flex items-center space-x-2">
              <button onClick={() => onToggleVisibility(layer.id)}>
                {layer.visible ? '👁️' : '🙈'}
              </button>
              <button onClick={() => onDeleteLayer(layer.id)}>🗑️</button>
            </div>
          </li>
        ))}
      </ul>
      <button
        onClick={onAddLayer}
        className="mt-2 w-full p-2 bg-blue-500 text-white rounded-md"
      >
        Add Layer
      </button>
    </div>
  );
};

export default Layers;