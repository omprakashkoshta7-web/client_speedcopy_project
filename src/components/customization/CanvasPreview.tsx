import React from 'react';

interface CanvasPreviewProps {
  template: any;
  slotValues: Record<string, any>;
}

const CanvasPreview: React.FC<CanvasPreviewProps> = ({ template, slotValues }) => {
  // This is a placeholder. In a real app, use canvas or SVG for rendering.
  return (
    <div className="border w-full h-96 bg-gray-100 flex items-center justify-center relative">
      <img
        src={template.assets?.editorBaseImage}
        alt="Base"
        className="absolute top-0 left-0 w-full h-full object-contain z-0"
        style={{ pointerEvents: 'none' }}
      />
      {/* Render slots (images/text) as overlays here */}
      {/* ... */}
      <span className="z-10 text-gray-400">Live Preview (Canvas)</span>
    </div>
  );
};

export default CanvasPreview;
