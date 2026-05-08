import React, { useRef } from 'react';
import type { TemplateConfig, TemplateSlot } from '../../services/design.service';
import type { SlotState } from '../../pages/CustomizationEditorPage';

interface EditorPreviewProps {
  template: TemplateConfig;
  slotStates: Record<string, SlotState>;
  activeSlotId: string | null;
  onSlotClick: (slotId: string) => void;
}

/**
 * Live product preview — renders the base image and overlays each slot
 * as an absolutely-positioned element scaled to the preview container.
 */
const EditorPreview: React.FC<EditorPreviewProps> = ({
  template,
  slotStates,
  activeSlotId,
  onSlotClick,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);

  const canvasW = template.canvas.width  || 600;
  const canvasH = template.canvas.height || 600;
  const aspectRatio = canvasH / canvasW;

  return (
    <div className="flex-1 flex items-center justify-center bg-gray-100 overflow-auto p-4 pb-24">
      {/* Outer wrapper — maintains aspect ratio */}
      <div
        ref={containerRef}
        className="relative bg-white rounded-2xl overflow-hidden shadow-xl"
        style={{
          width: '100%',
          maxWidth: 420,
          aspectRatio: `${canvasW} / ${canvasH}`,
        }}
      >
        {/* Base product image */}
        {template.assets.editorBaseImage && (
          <img
            src={template.assets.editorBaseImage}
            alt="Product base"
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            style={{ zIndex: 0 }}
          />
        )}

        {/* Slot overlays */}
        {template.slots.map(slot => (
          <SlotOverlay
            key={slot.slotId}
            slot={slot}
            state={slotStates[slot.slotId]}
            isActive={activeSlotId === slot.slotId}
            canvasW={canvasW}
            canvasH={canvasH}
            onClick={() => onSlotClick(slot.slotId)}
          />
        ))}

        {/* Overlay image (frame/mask on top) */}
        {template.assets.overlayImage && (
          <img
            src={template.assets.overlayImage}
            alt="Overlay"
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            style={{ zIndex: 50 }}
          />
        )}
      </div>
    </div>
  );
};

// ─── Slot Overlay ─────────────────────────────────────────────────────────────
interface SlotOverlayProps {
  slot: TemplateSlot;
  state?: SlotState;
  isActive: boolean;
  canvasW: number;
  canvasH: number;
  onClick: () => void;
}

const SlotOverlay: React.FC<SlotOverlayProps> = ({
  slot,
  state,
  isActive,
  canvasW,
  canvasH,
  onClick,
}) => {
  const g = slot.geometry;
  // Convert canvas-space coords to percentage for responsive layout
  const left   = (g.x / canvasW) * 100;
  const top    = (g.y / canvasH) * 100;
  const width  = (g.width  / canvasW) * 100;
  const height = (g.height / canvasH) * 100;

  const isCircle = g.shape === 'circle';
  const zIndex = (slot.zIndex ?? 10) + 1;

  const transform = state?.transform;
  const zoom = transform?.zoom ?? 1;
  const tx   = transform?.x ?? 0;
  const ty   = transform?.y ?? 0;
  const rot  = transform?.rotation ?? 0;

  return (
    <div
      onClick={onClick}
      className="absolute cursor-pointer transition-all"
      style={{
        left:   `${left}%`,
        top:    `${top}%`,
        width:  `${width}%`,
        height: `${height}%`,
        zIndex,
        borderRadius: isCircle ? '50%' : 8,
        overflow: 'hidden',
        outline: isActive ? '2.5px solid #f97316' : '1.5px dashed rgba(0,0,0,0.15)',
        outlineOffset: isActive ? 2 : 0,
        boxShadow: isActive ? '0 0 0 4px rgba(249,115,22,0.15)' : 'none',
        transform: `rotate(${g.rotation ?? 0}deg)`,
      }}
    >
      {/* Image slot content */}
      {slot.type === 'image' && state?.previewUrl && (
        <img
          src={state.previewUrl}
          alt={slot.name}
          className="w-full h-full"
          style={{
            objectFit: slot.imageConfig?.fitMode === 'contain' ? 'contain' : 'cover',
            transform: `scale(${zoom}) translate(${tx}px, ${ty}px) rotate(${rot}deg)`,
            transformOrigin: 'center',
          }}
        />
      )}

      {/* Image slot placeholder */}
      {slot.type === 'image' && !state?.previewUrl && (
        <div className="w-full h-full flex flex-col items-center justify-center bg-orange-50">
          {state?.uploading ? (
            <div className="flex flex-col items-center gap-1">
              <div className="w-5 h-5 border-2 border-orange-400 border-t-transparent rounded-full animate-spin" />
              <span className="text-[9px] text-orange-400 font-medium">{state.uploadProgress ?? 0}%</span>
            </div>
          ) : (
            <>
              <svg className="w-6 h-6 text-orange-300 mb-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <span className="text-[9px] text-orange-400 font-semibold text-center px-1 leading-tight">
                {slot.name}
              </span>
            </>
          )}
        </div>
      )}

      {/* Text slot content */}
      {slot.type === 'text' && (
        <div
          className="w-full h-full flex items-center justify-center px-1"
          style={{
            fontFamily: state?.text?.fontFamily ?? 'Roboto',
            fontSize: `clamp(8px, ${(state?.text?.fontSize ?? 20) / (canvasW / 100)}vw, 48px)`,
            fontWeight: state?.text?.fontWeight ?? 'normal',
            color: state?.text?.value ? (state.text.color ?? '#111') : '#d1d5db',
            textAlign: state?.text?.alignment ?? 'center',
            wordBreak: 'break-word',
            lineHeight: 1.2,
          }}
        >
          {state?.text?.value || slot.name}
        </div>
      )}

      {/* Active indicator badge */}
      {isActive && (
        <div
          className="absolute top-1 right-1 w-4 h-4 rounded-full flex items-center justify-center"
          style={{ background: '#f97316', zIndex: 99 }}
        >
          <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
          </svg>
        </div>
      )}
    </div>
  );
};

export default EditorPreview;
