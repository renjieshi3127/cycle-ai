import { Drawer } from 'vaul';
import { useState } from 'react';
import { Frown, X } from 'lucide-react';

const reasons = [
  'Dislike this character',
  'Too similar',
  'Inappropriate',
  'Disturbing content',
  'Not interested',
  'Other'
];

interface FeedbackDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (reason: string) => void;
}

export function FeedbackDrawer({ open, onOpenChange, onSubmit }: FeedbackDrawerProps) {
  const [selectedReason, setSelectedReason] = useState<string | null>(null);
  const [otherReason, setOtherReason] = useState('');

  const handleSubmit = () => {
    if (selectedReason) {
      const finalReason = selectedReason === 'Other' ? otherReason : selectedReason;
      onSubmit(finalReason);
      setSelectedReason(null);
      setOtherReason('');
    }
  };

  return (
    <Drawer.Root open={open} onOpenChange={onOpenChange}>
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm" />
        <Drawer.Content className="fixed bottom-0 left-0 right-0 z-50 mt-24 flex flex-col rounded-t-[20px] bg-[#121212] focus:outline-none border-t border-zinc-800 max-h-[90vh]">
          <div className="flex flex-col p-4">
            <div className="mx-auto mb-8 h-1.5 w-12 flex-shrink-0 rounded-full bg-zinc-800" />
            
            <div className="mx-auto flex w-full max-w-md flex-col">
              <div className="mb-6 flex flex-col gap-1">
                <Drawer.Title className="text-xl font-bold text-white">
                  Feedback Details
                </Drawer.Title>
                <Drawer.Description className="text-sm text-zinc-500">Please select a reason to help us optimize your recommendations.</Drawer.Description>
              </div>

              <div className="mb-6 grid grid-cols-2 gap-3">
                {reasons.map((reason) => (
                  <button
                    key={reason}
                    onClick={() => setSelectedReason(reason)}
                    className={`relative flex items-center justify-center rounded-xl p-3.5 text-sm font-medium transition-all ${
                      selectedReason === reason
                        ? 'bg-red-600 text-white shadow-lg shadow-red-900/20 ring-1 ring-red-500'
                        : 'bg-zinc-900 text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200 ring-1 ring-zinc-800/50'
                    }`}
                  >
                    {reason}
                  </button>
                ))}
              </div>

              {selectedReason === 'Other' && (
                <div className="relative mb-6 animate-in fade-in slide-in-from-top-2 duration-200">
                  <textarea
                    className="h-32 w-full resize-none rounded-xl bg-zinc-900 p-4 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-red-500/50 ring-1 ring-zinc-800 transition-all"
                    placeholder="Please enter details..."
                    value={otherReason}
                    onChange={(e) => setOtherReason(e.target.value)}
                  />
                </div>
              )}

              <div className="mt-2 pb-6">
                <button
                  onClick={handleSubmit}
                  disabled={!selectedReason || (selectedReason === 'Other' && !otherReason.trim())}
                  className={`w-full rounded-full py-3.5 text-base font-medium transition-all active:scale-[0.98] ${
                    selectedReason && (selectedReason !== 'Other' || otherReason.trim())
                      ? 'bg-red-600 text-white shadow-lg shadow-red-900/20 hover:bg-red-500'
                      : 'cursor-not-allowed bg-zinc-800 text-zinc-500'
                  }`}
                >Submit</button>
              </div>
            </div>
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}
