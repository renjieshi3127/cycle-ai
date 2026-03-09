import { ChevronLeft, Plus } from 'lucide-react';
import { useState, useEffect } from 'react';

interface ReportDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (reason: string, description: string) => void;
}

const reportReasons = [
  'Unauthorized image use',
  'Copyright',
  'Zoophilia',
  'Other'
];

export function ReportDrawer({ open, onOpenChange, onSubmit }: ReportDrawerProps) {
  const [selectedReason, setSelectedReason] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [imageCount, setImageCount] = useState<number>(0);

  // Reset state when drawer closes
  useEffect(() => {
    if (!open) {
      setSelectedReason('');
      setDescription('');
      setImageCount(0);
    }
  }, [open]);

  const handleSubmit = () => {
    if (selectedReason) {
      onSubmit(selectedReason, description);
      setSelectedReason('');
      setDescription('');
      setImageCount(0);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-[#1a1a1a] flex flex-col max-w-screen-sm mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between px-4 pt-14 pb-4 border-b border-zinc-800">
        <button 
          onClick={() => onOpenChange(false)}
          className="p-2 -ml-2 text-white"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>
        <h1 className="text-lg font-semibold text-white absolute left-1/2 -translate-x-1/2">
          Report
        </h1>
        <div className="w-10" /> {/* Spacer for centering */}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 py-6">
        {/* Report reasons */}
        <div className="space-y-3 mb-8">
          {reportReasons.map((reason) => (
            <button
              key={reason}
              onClick={() => setSelectedReason(reason)}
              className="w-full flex items-center gap-4 py-4 text-left"
            >
              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                selectedReason === reason
                  ? 'border-white bg-white'
                  : 'border-zinc-600'
              }`}>
                {selectedReason === reason && (
                  <div className="w-3 h-3 rounded-full bg-[#1a1a1a]" />
                )}
              </div>
              <span className="text-white text-base">{reason}</span>
            </button>
          ))}
        </div>

        {/* Report description */}
        <div className="mb-8">
          <label className="text-zinc-400 text-sm mb-3 block">
            Report description
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value.slice(0, 400))}
            placeholder="Detailed information"
            className="w-full h-40 bg-transparent border border-zinc-700 rounded-lg px-4 py-3 text-white placeholder:text-zinc-600 text-sm resize-none focus:outline-none focus:border-zinc-600"
            maxLength={400}
          />
          <div className="text-right text-zinc-600 text-sm mt-2">
            {description.length}/400
          </div>
        </div>

        {/* Image evidence */}
        <div className="mb-6">
          <label className="text-zinc-400 text-sm mb-3 block">
            Image evidence
          </label>
          <button 
            className="w-20 h-20 border-2 border-dashed border-zinc-700 rounded-lg flex flex-col items-center justify-center gap-1 bg-transparent"
            onClick={() => {
              if (imageCount < 3) {
                setImageCount(imageCount + 1);
              }
            }}
          >
            <Plus className="w-6 h-6 text-zinc-600" />
            <span className="text-zinc-600 text-xs">{imageCount}/3</span>
          </button>
        </div>
      </div>

      {/* Submit button */}
      <div className="px-4 pb-8 pt-4">
        <button
          onClick={handleSubmit}
          disabled={!selectedReason}
          className="w-full py-4 bg-zinc-700 text-zinc-400 rounded-full text-base font-medium transition-colors disabled:opacity-100 disabled:cursor-not-allowed"
        >
          Submit
        </button>
      </div>
    </div>
  );
}