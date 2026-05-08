import React, { useState, useCallback } from 'react';
import ImageSlotEditor from './ImageSlotEditor';
import TextSlotEditor from './TextSlotEditor';
import SlotToolbar from './SlotToolbar';
import CanvasPreview from './CanvasPreview';
import MockupPreview from './MockupPreview';
import FinalizeCustomizationButton from './FinalizeCustomizationButton';

interface CustomizationEditorProps {
  templateConfig: any;
}

const CustomizationEditor: React.FC<CustomizationEditorProps> = ({ templateConfig }) => {
  const [slotValues, setSlotValues] = useState<Record<string, any>>({});
  const [error, setError] = useState<string | null>(null);
  const [finalized, setFinalized] = useState(false);

  const handleSlotChange = useCallback((slotId: string, value: any) => {
    setSlotValues(prev => ({ ...prev, [slotId]: value }));
  }, []);

  const handleSlotAction = (slotId: string, action: string) => {
    // Placeholder for crop/zoom/move/rotate logic
    alert(`Action: ${action} on slot: ${slotId}`);
  };

  const handleFinalize = () => {
    // Placeholder for finalize API call
    setFinalized(true);
    setError(null);
    alert('Customization finalized! (API call to be implemented)');
  };

  if (!templateConfig?.template) return <div>No template loaded.</div>;

  return (
    <div className="space-y-4">
      <CanvasPreview template={templateConfig.template} slotValues={slotValues} />
      {templateConfig.template.slots.map((slot: any) => (
        <div key={slot.slotId} className="border p-3 rounded mb-2">
          <SlotToolbar slot={slot} value={slotValues[slot.slotId]} onAction={action => handleSlotAction(slot.slotId, action)} />
          {slot.type === 'image' ? (
            <ImageSlotEditor slot={slot} value={slotValues[slot.slotId]} onChange={val => handleSlotChange(slot.slotId, val)} />
          ) : slot.type === 'text' ? (
            <TextSlotEditor slot={slot} value={slotValues[slot.slotId]} onChange={val => handleSlotChange(slot.slotId, val)} />
          ) : null}
        </div>
      ))}
      <MockupPreview mockupUrl={templateConfig.template.assets?.mockupSceneImage} />
      {error && <div className="text-red-500">{error}</div>}
      <FinalizeCustomizationButton onFinalize={handleFinalize} disabled={finalized} />
    </div>
  );
};

export default CustomizationEditor;
