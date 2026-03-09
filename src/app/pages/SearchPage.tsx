import { Search, X, Trash2, ChevronDown, ArrowUpLeft } from 'lucide-react';
import { useNavigate } from 'react-router';
import { useState, useEffect } from 'react';

export function SearchPage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  
  // Data from the screenshot
  const [history, setHistory] = useState(['Christmas', 'cool boy', 'angry', 'mommy long leds', 'huggy wuggy']);
  
  const hotTags = [
    { text: 'Demon Slayer', type: 'fire-red' },
    { text: 'mha', type: 'fire-orange' },
    { text: 'futa', type: 'fire-yellow' },
    { text: 'sister', type: 'normal' },
    { text: 'femboy', type: 'normal' },
    { text: 'wife', type: 'normal' },
    { text: 'slave', type: 'normal' },
    { text: 'milf', type: 'normal' },
    { text: 'mother', type: 'normal' },
    { text: 'bully', type: 'normal' },
  ];

  const DEMO_SUGGESTIONS = [
    "Mha",
    "Mha Pick Me",
    "Mha New Student",
    "Mha War",
    "Mha Villain",
    "Mha Angst",
    "My Hero Academic",
    "Mha Rpg",
    "Mha Experiment",
    "Mha Vigilante"
  ];

  // Debounce effect for search suggestions
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchQuery.trim()) {
        // Simple case-insensitive match for demo purposes
        // In a real app, this would be an API call
        const lowerQuery = searchQuery.toLowerCase();
        // If the query contains "m", "h", or "a" (roughly matches "mha"), or simply if not empty for this demo
        // The requirement says "inputting mha Villain" -> show suggestions.
        // Let's filter slightly loosely to ensure the demo works well.
        
        const filtered = DEMO_SUGGESTIONS.filter(item => 
          item.toLowerCase().includes(lowerQuery)
        );
        
        // If no matches found from strict filtering but user typed something related to demo (e.g. just "m"), show all for demo
        if (filtered.length === 0 && "mha".includes(lowerQuery)) {
            setSuggestions(DEMO_SUGGESTIONS);
        } else {
            setSuggestions(filtered.slice(0, 10));
        }
      } else {
        setSuggestions([]);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handleSearch = (e: React.FormEvent, queryOverride?: string) => {
    if (e) e.preventDefault();
    const query = queryOverride || searchQuery;
    
    if (query.trim()) {
      console.log('Searching for:', query);
      // Add to history logic would go here
      if (!history.includes(query)) {
        setHistory(prev => [query, ...prev].slice(0, 10));
      }
      navigate('/search/results');
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setSearchQuery(suggestion);
    handleSearch(null as any, suggestion);
  };

  const clearHistory = () => setHistory([]);
  const clearSearch = () => {
    setSearchQuery('');
    setSuggestions([]);
  };

  // Helper to highlight matching text
  const HighlightMatch = ({ text, highlight }: { text: string, highlight: string }) => {
    if (!highlight.trim()) return <span>{text}</span>;
    
    const parts = text.split(new RegExp(`(${highlight})`, 'gi'));
    return (
      <span>
        {parts.map((part, i) => 
          part.toLowerCase() === highlight.toLowerCase() ? (
            <span key={i} className="text-red-600">{part}</span>
          ) : (
            <span key={i} className="text-white">{part}</span>
          )
        )}
      </span>
    );
  };

  const showSuggestions = searchQuery.trim().length > 0 && suggestions.length > 0;

  return (
    <div 
      className="min-h-screen bg-black text-white flex flex-col max-w-screen-sm mx-auto font-sans"
      onClick={() => {
        // Optional: click outside to close suggestions if needed, 
        // but typically mobile search keeps suggestions until cleared or searched.
      }}
    >
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-4">
        <form onSubmit={handleSearch} className="flex-1 relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search character, users, traits and ids"
            className="w-full bg-[#1C1C1E] text-white px-4 py-2.5 pl-10 pr-10 rounded-xl focus:outline-none placeholder-gray-500 text-sm"
            autoFocus
          />
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          {searchQuery && (
            <button 
              type="button"
              onClick={clearSearch}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 p-1"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </form>
        
        <button 
          onClick={() => navigate(-1)}
          className="text-white text-base font-normal whitespace-nowrap"
        >
          Cancel
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 pt-2">
        {showSuggestions ? (
          <div className="flex flex-col">
            {suggestions.map((item, index) => (
              <div 
                key={index}
                onClick={() => handleSuggestionClick(item)}
                className="flex items-center justify-between py-3.5 cursor-pointer group"
              >
                <div className="flex items-center gap-3 flex-1">
                  <Search className="w-5 h-5 text-gray-400 shrink-0" />
                  <span className="text-base font-medium">
                    <HighlightMatch text={item} highlight={searchQuery} />
                  </span>
                </div>
                <ArrowUpLeft className="w-5 h-5 text-gray-500 rotate-90" />
              </div>
            ))}
          </div>
        ) : (
          <>
            {/* History Section */}
            {history.length > 0 && (
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <div className="relative">
                     {/* Red swoosh underlay simulation */}
                    <div className="absolute -bottom-1 left-0 w-full h-2 bg-red-600 rounded-full opacity-80 -rotate-1 skew-x-12 blur-[1px]"></div>
                    <h3 className="relative font-black text-xl text-white italic tracking-wide z-10" style={{ fontFamily: 'system-ui' }}>
                      History
                    </h3>
                  </div>
                  <button 
                    onClick={clearHistory}
                    className="text-gray-500 hover:text-white transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
                
                <div className="flex flex-wrap gap-2 items-center">
                  {history.map((item, index) => (
                    <button
                      key={index}
                      onClick={() => setSearchQuery(item)}
                      className="px-4 py-1.5 rounded-full border border-gray-700 text-sm text-gray-200 hover:border-gray-500 transition-colors bg-transparent"
                    >
                      {item}
                    </button>
                  ))}
                  <button className="p-1 text-gray-400">
                    <ChevronDown className="w-5 h-5" />
                  </button>
                </div>
              </div>
            )}

            {/* Hot Section */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xl">🔥</span>
                <h3 className="font-black text-xl text-white italic tracking-wide">
                  Hot
                </h3>
              </div>
              
              <div className="flex flex-wrap gap-3">
                {hotTags.map((tag, i) => {
                  if (tag.type.startsWith('fire-')) {
                    let borderClass = '';
                    let bgGradient = '';
                    
                    if (tag.type === 'fire-red') {
                      borderClass = 'border-red-600 shadow-[0_0_10px_rgba(220,38,38,0.4)]';
                      bgGradient = 'bg-gradient-to-r from-red-900/40 to-black'; 
                    } else if (tag.type === 'fire-orange') {
                      borderClass = 'border-orange-600 shadow-[0_0_10px_rgba(234,88,12,0.4)]';
                      bgGradient = 'bg-gradient-to-r from-orange-900/40 to-black';
                    } else if (tag.type === 'fire-yellow') {
                      borderClass = 'border-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.4)]';
                      bgGradient = 'bg-gradient-to-r from-yellow-900/40 to-black';
                    }

                    return (
                      <button
                        key={i}
                        onClick={() => setSearchQuery(tag.text)}
                        className={`relative group px-4 py-1.5 rounded-full border ${borderClass} ${bgGradient} text-sm text-white font-medium`}
                      >
                        {tag.text}
                        <span className="absolute -top-2 -right-1 text-xs">🔥</span>
                      </button>
                    );
                  } else {
                    return (
                      <button
                        key={i}
                        onClick={() => setSearchQuery(tag.text)}
                        className="px-5 py-1.5 rounded-full border border-purple-900/80 bg-purple-900/10 text-sm text-gray-200 hover:border-purple-700 transition-colors"
                      >
                        {tag.text}
                      </button>
                    );
                  }
                })}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
