import React from 'react';

interface ImageSlotEditorProps {
  slot: any;
  value: any;
  onChange: (value: any) => void;
}

const ImageSlotEditor: React.FC<ImageSlotEditorProps> = ({ slot, value, onChange }) => {
  // Local state for crop/zoom/move
  const [zoom, setZoom] = React.useState(value?.zoom || 1);
  const [offsetX, setOffsetX] = React.useState(value?.offsetX || 0);
  const [offsetY, setOffsetY] = React.useState(value?.offsetY || 0);
  const [previewUrl, setPreviewUrl] = React.useState<string | null>(value?.previewUrl || null);

  // Handle file upload and preview
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      setZoom(1);
      setOffsetX(0);
      setOffsetY(0);
      onChange({ file, previewUrl: url, zoom: 1, offsetX: 0, offsetY: 0 });
    }
  };

  // Update parent on crop/zoom/move change
  React.useEffect(() => {
    if (previewUrl) {
      onChange({ ...value, previewUrl, zoom, offsetX, offsetY });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [zoom, offsetX, offsetY]);

  return (
    <div className="mb-4">
      <label className="block font-semibold mb-1">{slot.name}</label>
      <input
        type="file"
        accept={slot.imageConfig?.acceptedMimeTypes?.join(',') || 'image/*'}
        onChange={handleFileChange}
      />
      {previewUrl && (
        <div className="my-3 flex flex-col items-center">
          <div
            style={{
              width: 200,
              height: 200,
              overflow: 'hidden',
              border: '1.5px solid #e5e7eb',
              borderRadius: 12,
              background: '#fafafa',
              position: 'relative',
            }}
          >
            <img
              src={previewUrl}
              alt="preview"
              style={{
                width: `${zoom * 100}%`,
                height: `${zoom * 100}%`,
                objectFit: 'cover',
                transform: `translate(${offsetX}px, ${offsetY}px)`
              }}
            />
          </div>
          <div className="w-full mt-2">
            <label className="block text-xs mb-1">Zoom</label>
            <input type="range" min={1} max={3} step={0.01} value={zoom} onChange={e => setZoom(Number(e.target.value))} />
          </div>
          <div className="w-full flex gap-2 mt-2">
            <div className="flex-1">
              <label className="block text-xs mb-1">Move X</label>
              <input type="range" min={-100} max={100} value={offsetX} onChange={e => setOffsetX(Number(e.target.value))} />
            </div>
            <div className="flex-1">
              <label className="block text-xs mb-1">Move Y</label>
              <input type="range" min={-100} max={100} value={offsetY} onChange={e => setOffsetY(Number(e.target.value))} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ImageSlotEditor;
