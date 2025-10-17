import React from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

interface Layer {
  id: number;
  name: string;
  visible: boolean;
}

interface LayersProps {
  layers: Layer[];
  setLayers: (layers: Layer[]) => void;
  activeLayer: number;
  onSelectLayer: (id: number) => void;
  onAddLayer: () => void;
  onDeleteLayer: (id: number) => void;
  onToggleVisibility: (id: number) => void;
}

const SortableLayer: React.FC<{
  layer: Layer;
  activeLayer: number;
  onSelectLayer: (id: number) => void;
  onDeleteLayer: (id: number) => void;
  onToggleVisibility: (id: number) => void;
}> = ({ layer, activeLayer, onSelectLayer, onDeleteLayer, onToggleVisibility }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id: layer.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <li
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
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
  );
};

const Layers: React.FC<LayersProps> = ({
  layers,
  setLayers,
  activeLayer,
  onSelectLayer,
  onAddLayer,
  onDeleteLayer,
  onToggleVisibility,
}) => {
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIndex = layers.findIndex((layer) => layer.id === active.id);
      const newIndex = layers.findIndex((layer) => layer.id === over.id);
      setLayers(arrayMove(layers, oldIndex, newIndex));
    }
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <div className="p-2 bg-white rounded-md shadow-md">
        <h3 className="text-lg font-semibold mb-2">Layers</h3>
        <SortableContext items={layers} strategy={verticalListSortingStrategy}>
          <ul>
            {layers.map((layer) => (
              <SortableLayer
                key={layer.id}
                layer={layer}
                activeLayer={activeLayer}
                onSelectLayer={onSelectLayer}
                onDeleteLayer={onDeleteLayer}
                onToggleVisibility={onToggleVisibility}
              />
            ))}
          </ul>
        </SortableContext>
        <button
          onClick={onAddLayer}
          className="mt-2 w-full p-2 bg-blue-500 text-white rounded-md"
        >
          Add Layer
        </button>
      </div>
    </DndContext>
  );
};

export default Layers;