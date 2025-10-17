import React, { useRef, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import BrushSelector from './BrushSelector';
import Layers from './Layers';
import BrushPresets from './BrushPresets';
import { saveProject, getProjectsByUser, createBrushPreset, getBrushPresetsByUser } from '@/lib/supabase';
import { useAuth } from '@/hooks/useAuth';

interface Layer {
  id: number;
  name: string;
  visible: boolean;
  data?: string; // Add data property to store canvas data
}

interface BrushPreset {
  id: string;
  name: string;
  settings: {
    size: number;
    color: string;
  };
}

const Canvas: React.FC = () => {
  const { user } = useAuth();
  const [searchParams] = useSearchParams();
  const projectId = searchParams.get('project');
  const canvasRefs = useRef<{ [key: number]: HTMLCanvasElement | null }>({});
  const [isDrawing, setIsDrawing] = useState(false);
  const [brushSize, setBrushSize] = useState(2);
  const [brushColor, setBrushColor] = useState('#000');
  const [layers, setLayers] = useState<Layer[]>([{ id: 1, name: 'Layer 1', visible: true }]);
  const [activeLayer, setActiveLayer] = useState(1);
  const [history, setHistory] = useState<{ [key: number]: ImageData[] }>({ 1: [] });
  const [historyIndex, setHistoryIndex] = useState<{ [key: number]: number }>({ 1: -1 });
  const [presets, setPresets] = useState<BrushPreset[]>([]);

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

  useEffect(() => {
    const loadProject = async () => {
      if (projectId && user) {
        const { data, error } = await getProjectsByUser(user.id);
        if (error) {
          console.error('Error fetching project:', error);
        } else {
          const project = data?.find(p => p.id === projectId);
          if (project && project.canvas_data) {
            const canvasData = project.canvas_data as { layers: Layer[] };
            setLayers(canvasData.layers);
            canvasData.layers.forEach(layer => {
              const canvas = canvasRefs.current[layer.id];
              const context = canvas?.getContext('2d');
              if (context && layer.data) {
                const image = new Image();
                image.onload = () => {
                  context.drawImage(image, 0, 0);
                };
                image.src = layer.data;
              }
            });
          }
        }
      }
    };

    loadProject();
  }, [projectId, user]);

  useEffect(() => {
    const fetchPresets = async () => {
      if (user) {
        const { data, error } = await getBrushPresetsByUser(user.id);
        if (error) {
          console.error('Error fetching presets:', error);
        } else {
          setPresets(data || []);
        }
      }
    };
    fetchPresets();
  }, [user]);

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

  const exportCanvas = (format: 'png' | 'jpeg' | 'svg') => {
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
      if (format === 'svg') {
        let svg = `<svg width="${mergedCanvas.width}" height="${mergedCanvas.height}" xmlns="http://www.w3.org/2000/svg">`;
        layers.forEach(layer => {
          if (layer.visible) {
            const canvas = canvasRefs.current[layer.id];
            if (canvas) {
              svg += `<image href="${canvas.toDataURL()}" width="100%" height="100%"/>`;
            }
          }
        });
        svg += '</svg>';
        link.download = 'kalaveeryam-canvas.svg';
        link.href = `data:image/svg+xml;base64,${btoa(svg)}`;
      } else {
        link.download = `kalaveeryam-canvas.${format}`;
        link.href = mergedCanvas.toDataURL(`image/${format}`);
      }
      link.click();
    }
  };

  const handleSaveProject = async () => {
    if (projectId) {
      const canvasData = {
        layers: layers.map(layer => {
          const canvas = canvasRefs.current[layer.id];
          return { ...layer, data: canvas?.toDataURL() };
        }),
      };
      await saveProject(projectId, canvasData);
    }
  };

  const handleSavePreset = async (name: string) => {
    if (user) {
      const settings = { size: brushSize, color: brushColor };
      const { data, error } = await createBrushPreset(user.id, name, settings);
      if (error) {
        console.error('Error saving preset:', error);
      } else {
        setPresets([...presets, ...data]);
      }
    }
  };

  const handleSelectPreset = (settings: { size: number; color: string }) => {
    setBrushSize(settings.size);
    setBrushColor(settings.color);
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
          setLayers={setLayers}
          activeLayer={activeLayer}
          onSelectLayer={setActiveLayer}
          onAddLayer={addLayer}
          onDeleteLayer={deleteLayer}
          onToggleVisibility={toggleVisibility}
        />
        <BrushPresets
          presets={presets}
          onSelectPreset={handleSelectPreset}
          onSavePreset={handleSavePreset}
        />
        <button onClick={undo} className="p-2 bg-white rounded-md shadow-md">Undo</button>
        <button onClick={redo} className="p-2 bg-white rounded-md shadow-md">Redo</button>
        <button onClick={handleSaveProject} className="p-2 bg-white rounded-md shadow-md">Save</button>
        <div className="p-2 bg-white rounded-md shadow-md">
          <button onClick={() => exportCanvas('png')} className="p-1">Export PNG</button>
          <button onClick={() => exportCanvas('jpeg')} className="p-1">Export JPEG</button>
          <button onClick={() => exportCanvas('svg')} className="p-1">Export SVG</button>
        </div>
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