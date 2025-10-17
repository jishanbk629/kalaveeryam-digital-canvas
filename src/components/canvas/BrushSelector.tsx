import React from 'react';

interface BrushSelectorProps {
  brushSize: number;
  setBrushSize: (size: number) => void;
  brushColor: string;
  setBrushColor: (color: string) => void;
}

const BrushSelector: React.FC<BrushSelectorProps> = ({
  brushSize,
  setBrushSize,
  brushColor,
  setBrushColor,
}) => {
  return (
    <div className="p-2 bg-white rounded-md shadow-md flex items-center space-x-4">
      <div>
        <label htmlFor="brush-size" className="block text-sm font-medium text-gray-700">
          Brush Size
        </label>
        <input
          id="brush-size"
          type="range"
          min="1"
          max="50"
          value={brushSize}
          onChange={(e) => setBrushSize(Number(e.target.value))}
          className="w-full"
        />
      </div>
      <div>
        <label htmlFor="brush-color" className="block text-sm font-medium text-gray-700">
          Brush Color
        </label>
        <input
          id="brush-color"
          type="color"
          value={brushColor}
          onChange={(e) => setBrushColor(e.target.value)}
          className="w-16 h-8"
        />
      </div>
    </div>
  );
};

export default BrushSelector;