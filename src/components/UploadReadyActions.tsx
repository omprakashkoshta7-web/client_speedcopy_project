type UploadReadyActionsProps = {
  onCancel: () => void;
  onChoose: () => void;
  chooseLabel?: string;
};

const UploadReadyActions = ({ onCancel, onChoose, chooseLabel = 'Choose Files' }: UploadReadyActionsProps) => (
  <div className="flex gap-3">
    <button
      onClick={onCancel}
      className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
    >
      Cancel
    </button>
    <button
      onClick={onChoose}
      className="flex-1 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 font-semibold"
    >
      {chooseLabel}
    </button>
  </div>
);

export default UploadReadyActions;
