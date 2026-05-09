import React from 'react';
import { resolveImageUrl } from '../../utils/image.utils';

interface CanvasPreviewProps {
  template: any;
  slotValues?: Record<string, any>;
  onSlotImageEdit?: (slotId: string, newImage: string) => void;
}

const CanvasPreview: React.FC<CanvasPreviewProps> = ({ template, slotValues = {} }) => {
  // Only handling first image slot for demo; extend for multiple slots as needed
  const imageSlot = template.slots?.find((slot: any) => slot.type === 'image');
  const editorBaseImage = resolveImageUrl(template.assets?.editorBaseImage);

  return (
    <div className="border w-full h-96 bg-gray-100 flex items-center justify-center relative">
      {editorBaseImage && (
        <img
          src={editorBaseImage}
          alt="Base"
          className="absolute top-0 left-0 w-full h-full object-contain z-0"
          style={{ pointerEvents: 'none' }}
        />
      )}
      {/* Render image slot overlay if present */}
      {imageSlot && slotValues[imageSlot.slotId]?.previewUrl && (
        <div
          className="absolute flex items-center justify-center"
          style={{
            top: '25%',
            left: '25%',
            width: '200px',
            height: '300px',
            zIndex: 2,
            pointerEvents: 'auto', // ensure overlay is clickable
          }}
        >
          <img
            src={slotValues[imageSlot.slotId].previewUrl}
            alt="Slot Preview"
            style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 12, boxShadow: '0 2px 8px #0002' }}
          />
        </div>
      )}
      <span className="z-10 text-gray-400">Live Preview (Canvas)</span>
    </div>
  );
};

export default CanvasPreview;
