import React from 'react';

interface SlotToolbarProps {
  slot: any;
  value: any;
  onAction: (action: string) => void;
}

const SlotToolbar: React.FC<SlotToolbarProps> = ({ slot, value, onAction }) => {
  // Placeholder for crop/zoom/move/rotate actions
  return (
    <div className="flex space-x-2 mb-2">
      {slot.behavior?.cropEnabled && (
        <button className="px-2 py-1 bg-gray-200 rounded" onClick={() => onAction('crop')}>Crop</button>
      )}
      {slot.behavior?.zoomEnabled && (
        <button className="px-2 py-1 bg-gray-200 rounded" onClick={() => onAction('zoom')}>Zoom</button>
      )}
      {slot.behavior?.movable && (
        <button className="px-2 py-1 bg-gray-200 rounded" onClick={() => onAction('move')}>Move</button>
      )}
      {slot.behavior?.rotateEnabled && (
        <button className="px-2 py-1 bg-gray-200 rounded" onClick={() => onAction('rotate')}>Rotate</button>
      )}
    </div>
  );
};

export default SlotToolbar;
