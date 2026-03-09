import { Play, Eye, X, Flag, Frown } from 'lucide-react';
import { useState, useRef, useEffect, MouseEvent } from 'react';

interface ContentCardProps {
  id: string;
  image: string;
  title: string;
  description: string;
  views: string;
  tags: string[];
  hasVideo?: boolean;
  onDislike?: () => void;
  onReport?: () => void;
}

export function ContentCard({ 
  image, 
  title, 
  description, 
  views, 
  tags,
  hasVideo = false,
  onDislike,
  onReport
}: ContentCardProps) {
  const [showMenu, setShowMenu] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const isLongPress = useRef(false);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleStart = () => {
    isLongPress.current = false;
    timerRef.current = setTimeout(() => {
      isLongPress.current = true;
      setShowMenu(true);
    }, 500);
  };

  const handleEnd = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const handleMove = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const handleDislikeClick = (e: MouseEvent) => {
    e.stopPropagation();
    setShowMenu(false);
    onDislike?.();
  };

  const handleReportClick = (e: MouseEvent) => {
    e.stopPropagation();
    setShowMenu(false);
    onReport?.();
  };

  const handleOverlayClick = (e: MouseEvent) => {
    e.stopPropagation();
    setShowMenu(false);
  };

  const handleCloseClick = (e: MouseEvent) => {
    e.stopPropagation();
    setShowMenu(false);
  };

  return (
    <div 
      className="bg-gray-900 rounded-lg overflow-hidden relative select-none aspect-[3/4]"
      onTouchStart={handleStart}
      onTouchEnd={handleEnd}
      onTouchMove={handleMove}
      onMouseDown={handleStart}
      onMouseUp={handleEnd}
      onMouseLeave={handleEnd}
      onContextMenu={(e) => {
        e.preventDefault();
      }}
    >
      <div className="relative w-full h-full">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover"
        />
        {hasVideo && (
          <div className="absolute top-2 right-2 bg-black/60 rounded-full p-1.5">
            <Play className="w-4 h-4 text-white" fill="white" />
          </div>
        )}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent p-3">
          <div className="flex items-center gap-1 text-gray-300 text-xs mb-2">
            <Eye className="w-3 h-3" />
            <span>{views}</span>
          </div>
          <h3 className="text-white font-medium mb-1">{title}</h3>
          <p className="text-gray-300 text-xs mb-2 line-clamp-2">{description}</p>
          <div className="flex flex-wrap gap-1">
            {tags.map((tag, index) => (
              <span
                key={index}
                className="px-2 py-0.5 bg-black/60 border border-gray-700 rounded text-xs text-gray-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {showMenu && (
        <div 
          className="absolute inset-0 bg-black/60 z-20 flex flex-col items-center justify-center gap-4 animate-in fade-in duration-200"
          onClick={handleOverlayClick}
        >
          <button 
            onClick={handleCloseClick}
            className="absolute top-3 right-3 p-1.5 bg-white rounded-full text-gray-500 hover:text-gray-700 shadow-sm transition-all active:scale-95"
          >
            <X className="w-4 h-4" strokeWidth={2.5} />
          </button>
          
          <button 
            onClick={handleDislikeClick}
            className="flex items-center justify-center gap-2 bg-zinc-800/90 text-white border border-zinc-700/50 px-6 py-3 rounded-full shadow-lg backdrop-blur-md active:scale-95 transition-all w-36"
          >
            <Frown className="w-5 h-5 text-zinc-300" />
            <span className="font-medium">Dislike</span>
          </button>

          <button 
            onClick={handleReportClick}
            className="flex items-center justify-center gap-2 bg-zinc-800/90 text-white border border-zinc-700/50 px-6 py-3 rounded-full shadow-lg backdrop-blur-md active:scale-95 transition-all w-36"
          >
            <Flag className="w-5 h-5 text-zinc-300" />
            <span className="font-medium">Report</span>
          </button>
        </div>
      )}
    </div>
  );
}