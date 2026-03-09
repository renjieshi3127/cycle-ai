import { useState } from 'react';

const categories = [
  'Latest',
  'For you',
  'Non Human',
  'IP',
  'LGBT',
  'Fantasy',
  'Sci-Fi',
  'Romance'
];

export function CategoryTabs() {
  const [activeCategory, setActiveCategory] = useState('For you');

  return (
    <div className="overflow-x-auto bg-black px-4 py-2 scrollbar-hide">
      <div className="flex gap-2 min-w-max">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              activeCategory === category
                ? 'bg-red-500 text-white'
                : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
}
