import React, { useRef, useEffect, useState } from 'react';
import BrushSelector from './BrushSelector';
import Layers from './Layers';

interface Layer {
  id: number;
  name: string;
  visible: boolean;
}

const Canvas: React.FC = () => {
  const canvasRefs = useRef<{ [key: number]: HTMLCanvasElement | null }>({});
  const [isDrawing, setIsDrawing] = useState(false);
  const [brushSize, setBrushSize] = useState(2);
  const [brushColor, setBrushColor] = useState('#000');
  const [layers, setLayers] = useState<Layer[]>([{ id: 1, name: 'Layer 1', visible: true }]);
  const [activeLayer, setActiveLayer] = useState(1);
  const [history, setHistory] = useState<{ [key: number]: ImageData[] }>({ 1: [] });
  const [historyIndex, setHistoryIndex] = useState<{ [key: number]: number }>({ 1: -1 });

  useEffect(() => {
    layers.forEach(layer => {
      const canvas = canvasRefs.current[layer.id];
      if (canvas) {
        const context = canvas.getContext('2d');
        if (context) {
          if (canvas.width !== window.innerWidth || canvas.height !== window.innerHeight) {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
          }
          context.strokeStyle = brushColor;
          context.lineWidth = brushSize;
          context.lineCap = 'round';
        }
      }
    });
  }, [brushColor, brushSize, layers]);

  const getActiveCanvas = () => canvasRefs.current[activeLayer];

  const startDrawing = (event: React.MouseEvent<HTMLCanvasElement>) => {
    const context = getActiveCanvas()?.getContext('2d');
    if (context) {
      context.beginPath();
      context.moveTo(event.nativeEvent.offsetX, event.nativeEvent.offsetY);
      setIsDrawing(true);
    }
  };

  const draw = (event: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const context = getActiveCanvas()?.getContext('2d');
    if (context) {
      context.lineTo(event.nativeEvent.offsetX, event.nativeEvent.offsetY);
      context.stroke();
    }
  };

  const stopDrawing = () => {
    const canvas = getActiveCanvas();
    const context = canvas?.getContext('2d');
    if (context && canvas) {
      context.closePath();
      setIsDrawing(false);
      const currentHistory = history[activeLayer] || [];
      const currentIndex = historyIndex[activeLayer] ?? -1;
      const newHistory = currentHistory.slice(0, currentIndex + 1);
      const newHistoryEntry = context.getImageData(0, 0, canvas.width, canvas.height);
      setHistory({ ...history, [activeLayer]: [...newHistory, newHistoryEntry] });
      setHistoryIndex({ ...historyIndex, [activeLayer]: newHistory.length });
    }
  };

  const undo = () => {
    const currentIndex = historyIndex[activeLayer];
    if (currentIndex > 0) {
      const newIndex = currentIndex - 1;
      setHistoryIndex({ ...historyIndex, [activeLayer]: newIndex });
      const context = getActiveCanvas()?.getContext('2d');
      if (context) {
        context.putImageData(history[activeLayer][newIndex], 0, 0);
      }
    }
  };

  const redo = () => {
    const currentIndex = historyIndex[activeLayer];
    const currentHistory = history[activeLayer] || [];
    if (currentIndex < currentHistory.length - 1) {
      const newIndex = currentIndex + 1;
      setHistoryIndex({ ...historyIndex, [activeLayer]: newIndex });
      const context = getActiveCanvas()?.getContext('2d');
      if (context) {
        context.putImageData(history[activeLayer][newIndex], 0, 0);
      }
    }
  };

  const addLayer = () => {
    const newLayerId = Date.now();
    const newLayerName = `Layer ${layers.length + 1}`;
    setLayers([...layers, { id: newLayerId, name: newLayerName, visible: true }]);
    setActiveLayer(newLayerId);
    setHistory({ ...history, [newLayerId]: [] });
    setHistoryIndex({ ...historyIndex, [newLayerId]: -1 });
  };

  const deleteLayer = (id: number) => {
    if (layers.length === 1) return; // Cannot delete the last layer
    setLayers(layers.filter(layer => layer.id !== id));
    if (activeLayer === id) {
      setActiveLayer(layers[0].id);
    }
  };

  const toggleVisibility = (id: number) => {
    setLayers(layers.map(layer => layer.id === id ? { ...layer, visible: !layer.visible } : layer));
  };

  const exportCanvas = () => {
    const mergedCanvas = document.createElement('canvas');
    const mergedContext = mergedCanvas.getContext('2d');
    if (mergedContext) {
      mergedCanvas.width = window.innerWidth;
      mergedCanvas.height = window.innerHeight;
      layers.forEach(layer => {
        if (layer.visible) {
          const canvas = canvasRefs.current[layer.id];
          if (canvas) {
            mergedContext.drawImage(canvas, 0, 0);
          }
        }
      });
      const link = document.createElement('a');
      link.download = 'kalaveeryam-canvas.png';
      link.href = mergedCanvas.toDataURL('image/png');
      link.click();
    }
  };

  return (
    <div className="relative w-full h-screen">
      <div className="absolute top-4 left-4 z-10 flex space-x-2">
        <BrushSelector
          brushSize={brushSize}
          setBrushSize={setBrushSize}
          brushColor={brushColor}
          setBrushColor={setBrushColor}
        />
        <Layers
          layers={layers}
          activeLayer={activeLayer}
          onSelectLayer={setActiveLayer}
          onAddLayer={addLayer}
          onDeleteLayer={deleteLayer}
          onToggleVisibility={toggleVisibility}
        />
        <button onClick={undo} className="p-2 bg-white rounded-md shadow-md">Undo</button>
        <button onClick={redo} className="p-2 bg-white rounded-md shadow-md">Redo</button>
        <button onClick={exportCanvas} className="p-2 bg-white rounded-md shadow-md">Export</button>
      </div>
      <div className="absolute inset-0">
        {layers.map(layer => (
          <canvas
            key={layer.id}
            ref={el => (canvasRefs.current[layer.id] = el)}
            className="absolute inset-0 w-full h-full"
            style={{ zIndex: layer.id, visibility: layer.visible ? 'visible' : 'hidden' }}
            onMouseDown={startDrawing}
            onMouseMove={draw}
            onMouseUp={stopDrawing}
            onMouseLeave={stopDrawing}
          />
        ))}
      </div>
    </div>
  );
};

export default Canvas;