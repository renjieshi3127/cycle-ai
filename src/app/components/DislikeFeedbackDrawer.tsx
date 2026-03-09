import { Drawer } from 'vaul';
import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

interface DislikeFeedbackDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: (options: { blockCreator: boolean; blockedTags: string[] }) => void;
  creatorName?: string;
  tags?: string[];
}

export function DislikeFeedbackDrawer({
  open,
  onOpenChange,
  onConfirm,
  creatorName = '@unknown',
  tags = [],
}: DislikeFeedbackDrawerProps) {
  const [blockCreator, setBlockCreator] = useState(false);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  useEffect(() => {
    if (!open) {
      setBlockCreator(false);
      setSelectedTags([]);
    }
  }, [open]);

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleConfirm = () => {
    onConfirm({ blockCreator, blockedTags: selectedTags });
  };

  return (
    <Drawer.Root open={open} onOpenChange={onOpenChange}>
      <Drawer.Portal>
        <Drawer.Overlay className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm" />
        <Drawer.Content className="fixed bottom-0 left-0 right-0 z-50 flex flex-col rounded-t-[20px] bg-[#1a1a1a] focus:outline-none max-h-[85vh]">
          <div className="flex flex-col px-5 pb-6 pt-4 relative">
            {/* Drag handle */}
            <div className="mx-auto mb-4 h-1.5 w-12 flex-shrink-0 rounded-full bg-zinc-700" />

            {/* Close button */}
            <button
              onClick={() => onOpenChange(false)}
              className="absolute top-0 right-4 p-1 text-zinc-500 hover:text-zinc-300 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Main message */}
            <Drawer.Title className="text-white font-bold text-lg pr-8 mt-1">
              We will stop recommending this character to you.
            </Drawer.Title>
            <Drawer.Description className="text-zinc-400 text-sm mt-2 mb-4">
              You can also:
            </Drawer.Description>

            {/* Block Creator option */}
            <div className="bg-[#252525] rounded-xl p-4 mb-3">
              <button
                onClick={() => setBlockCreator(!blockCreator)}
                className="w-full flex items-center justify-between"
              >
                <div className="text-left">
                  <div className="flex items-baseline gap-1.5 flex-wrap">
                    <span className="text-white font-bold">Block Creator</span>
                    <span className="text-zinc-400 text-sm">{creatorName}</span>
                  </div>
                  <p className="text-zinc-500 text-sm mt-1">
                    You won't see characters from this creator
                  </p>
                </div>
                <div
                  className={`w-5 h-5 rounded-full border-2 flex-shrink-0 ml-3 flex items-center justify-center transition-colors ${
                    blockCreator
                      ? 'border-red-500 bg-red-500'
                      : 'border-zinc-500'
                  }`}
                >
                  {blockCreator && (
                    <div className="w-2 h-2 rounded-full bg-white" />
                  )}
                </div>
              </button>
            </div>

            {/* Block Similar Characters */}
            {tags.length > 0 && (
              <div className="bg-[#252525] rounded-xl p-4 mb-5">
                <div className="mb-3">
                  <span className="text-white font-bold">
                    Block Similar Characters
                  </span>
                  <p className="text-zinc-500 text-sm mt-1">
                    You won't see characters with these selected tags
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag) => (
                    <button
                      key={tag}
                      onClick={() => toggleTag(tag)}
                      className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
                        selectedTags.includes(tag)
                          ? 'bg-red-600 text-white'
                          : 'bg-[#3a3a3a] text-zinc-300'
                      }`}
                    >
                      {tag}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Confirm button */}
            <button
              onClick={handleConfirm}
              className="w-full py-3.5 bg-red-600 text-white font-bold rounded-full text-base active:scale-[0.98] transition-all hover:bg-red-500"
            >
              Confirm
            </button>
          </div>
        </Drawer.Content>
      </Drawer.Portal>
    </Drawer.Root>
  );
}