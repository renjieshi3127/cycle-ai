import { ArrowLeft, MessageSquare, Filter, Search, X, ArrowUpLeft } from 'lucide-react';
import { useNavigate } from 'react-router';
import { useState, useEffect } from 'react';

// Import images from Figma assets (same as HomePage)
import imgSlaves from '@/assets/8910c8f77d11b0943e8ac4a36d42a3d1dd6ded8e.png';
import imgGeorgia from '@/assets/8807a86fa061e487905b3e49486a71c74076ae99.png';
import imgSilvie from '@/assets/11e9da7b89852d02a36380fb287b47268102df21.png';
import imgTheStreets from '@/assets/0bc7681bb388784041ec6feac1cf32e81171773d.png';
import imgMystic from '@/assets/01e4b98929489b84e2ab9de9ca6de1d99dd05f09.png';

export function SearchResultsPage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('Christmas');
  const [suggestions, setSuggestions] = useState<string[]>([]);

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

  const filters = [
    { id: 'all', label: 'All', active: true },
    { id: 'fake', label: 'Fake to Real', active: false },
    { id: 'yandere', label: 'Yandere', active: false },
    { id: 'triangle', label: 'Love Triangle', active: false },
  ];

  const results = [
    {
      id: 1,
      name: 'Pierrot [TFC]',
      description: 'Pierrot makes you mad, so you ignore him.',
      image: imgSlaves,
      tags: ['Possessive', 'Dark', 'OC'],
      author: 'ShedChicken',
      chats: '13.8K',
    },
    {
      id: 2,
      name: 'Christmas',
      description: 'Christmas is tempting you; she\'s so excited that her love fluid keeps flowing from her pr...',
      image: imgGeorgia,
      tags: ['Romance', 'Sweet', 'Clingy'],
      author: 'A',
      chats: '2.1K',
    },
    {
      id: 3,
      name: 'Zoe',
      description: '《 《YOUR BABYSITTER CATCHES YOU AWAKE IN THE MIDDLE OF THE NIGHT》 》',
      image: imgSilvie,
      tags: ['Adult Content', 'Dark', 'Dominant'],
      author: 'Mega P.E.K.K.A.',
      chats: '16.6K',
    },
    {
      id: 4,
      name: 'Kai',
      description: 'Under the glow of Christmas lights, Kai\'s body is outlined in an alluring silhouette, hi...',
      image: imgTheStreets,
      tags: ['OC', 'Sweet', 'Reunion'],
      author: 'bananaubergine😂',
      chats: '560',
    },
    {
      id: 5,
      name: 'Ellie',
      description: 'Ellie is the classmate of User\'s younger sister. When User once picked up his sister f...',
      image: imgMystic,
      tags: ['Fake to Real', 'Moe', 'Shy'],
      author: 'DIOSAMA',
      chats: '119.2K',
    },
  ];

  // Debounce effect for search suggestions
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchQuery.trim()) {
        const lowerQuery = searchQuery.toLowerCase();
        
        // Demo specific logic:
        // Only trigger suggestions if input matches "mha" related content
        // OR if it matches items in the list.
        const filtered = DEMO_SUGGESTIONS.filter(item => 
          item.toLowerCase().includes(lowerQuery)
        );
        
        // Special logic for "mha" demo to show suggestions when typing "m", "mh", "mha" even if not exact match start
        // but avoid showing for "Christmas"
        if (filtered.length > 0) {
           setSuggestions(filtered.slice(0, 10));
        } else if ("mha".includes(lowerQuery) && lowerQuery.length > 0) {
           setSuggestions(DEMO_SUGGESTIONS);
        } else {
           setSuggestions([]);
        }
      } else {
        setSuggestions([]);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      console.log('Searching for:', searchQuery);
      // Clear suggestions to show results
      setSuggestions([]);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setSearchQuery(suggestion);
    setSuggestions([]);
    // In a real app, this would trigger the search fetch
    console.log('Searching via suggestion:', suggestion);
  };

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
    <div className="min-h-screen bg-black text-white flex flex-col max-w-screen-sm mx-auto font-sans">
      {/* Header with Search Input */}
      <div className="flex items-center gap-3 px-4 py-4 sticky top-0 bg-black z-10">
        <button 
          onClick={() => navigate(-1)}
          className="text-white p-1 -ml-1 hover:bg-white/10 rounded-full transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        
        <form onSubmit={handleSearch} className="flex-1 relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#1C1C1E] text-white px-4 py-2.5 pl-10 pr-10 rounded-full focus:outline-none placeholder-gray-500 text-sm border border-transparent focus:border-gray-700 transition-colors"
            placeholder="Search..."
          />
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          {searchQuery && (
            <button 
              type="button"
              onClick={clearSearch}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 p-0.5 rounded-full hover:bg-gray-700 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </form>
      </div>

      {showSuggestions ? (
        <div className="flex-1 overflow-y-auto px-4 pt-2">
          <div className="flex flex-col">
            {suggestions.map((item, index) => (
              <div 
                key={index}
                onClick={() => handleSuggestionClick(item)}
                className="flex items-center justify-between py-3.5 cursor-pointer group border-b border-gray-900/50 last:border-0"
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
        </div>
      ) : (
        <>
          {/* Tabs */}
          <div className="flex items-center gap-6 px-4 mt-2 mb-4">
            <button className="relative">
              <span className="text-xl font-black italic tracking-wide text-white" style={{ fontFamily: 'system-ui' }}>
                Characters
              </span>
              {/* Red swoosh underline */}
              <div className="absolute -bottom-1 left-0 w-full h-1.5 bg-[#FF0033] rounded-full -rotate-1 skew-x-12"></div>
            </button>
            <button className="relative opacity-50">
              <span className="text-xl font-black italic tracking-wide text-white" style={{ fontFamily: 'system-ui' }}>
                User
              </span>
            </button>
          </div>

          {/* Filters */}
          <div className="flex items-center gap-2 px-4 mb-6 overflow-x-auto scrollbar-hide pb-2">
            {filters.map((filter) => (
              <button
                key={filter.id}
                className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors border ${
                  filter.active 
                    ? 'bg-[#FF0033] text-white border-[#FF0033]' 
                    : 'bg-[#1C1C1E] text-gray-300 border-[#2C2C2E]'
                }`}
              >
                {filter.label}
              </button>
            ))}
            <button className="p-2 rounded-full bg-[#1C1C1E] border border-[#2C2C2E] shrink-0 ml-1">
              <Filter className="w-4 h-4 text-gray-300" />
            </button>
          </div>

          {/* Results List */}
          <div className="flex-1 overflow-y-auto px-4 pb-8 space-y-5">
            {results.map((item) => (
              <div key={item.id} className="flex gap-4 group cursor-pointer">
                {/* Image */}
                <div className="w-[100px] h-[100px] shrink-0 overflow-hidden rounded-2xl bg-gray-800">
                  <img 
                    src={item.image} 
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0 flex flex-col h-[100px]">
                  <div className="mb-auto">
                    <h3 className="font-bold text-lg text-white truncate leading-tight mb-1">{item.name}</h3>
                    <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-1">
                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-2">
                      {item.tags.map((tag, idx) => (
                        <span 
                          key={idx}
                          className="px-2.5 py-0.5 text-[10px] font-medium rounded-full border border-gray-700 text-gray-300 bg-[#1C1C1E]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Footer Metadata */}
                    <div className="flex items-center text-xs text-gray-500 gap-3">
                      <span className="flex items-center gap-1 font-medium">
                        @ {item.author}
                      </span>
                      <span className="flex items-center gap-1">
                        <MessageSquare className="w-3 h-3 fill-gray-500" />
                        {item.chats}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
