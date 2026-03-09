import { Search } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router';

interface TabBarProps {
  onClick?: () => void;
}

export function TabBar({ onClick }: TabBarProps) {
  const [activeTab, setActiveTab] = useState<'foryou' | 'subscribe'>('foryou');
  const navigate = useNavigate();

  const handleTabClick = (tab: 'foryou' | 'subscribe') => {
    setActiveTab(tab);
    onClick?.();
  };

  return (
    <div className="flex items-center justify-between px-4 pt-12 pb-3 bg-black">
      <div className="flex gap-6">
        <button
          onClick={() => handleTabClick('foryou')}
          className="relative pb-1"
        >
          <span className={`text-lg font-medium ${
            activeTab === 'foryou' ? 'text-white' : 'text-gray-500'
          }`}>
            For you
          </span>
          {activeTab === 'foryou' && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-500" />
          )}
        </button>
        <button
          onClick={() => handleTabClick('subscribe')}
          className="relative pb-1"
        >
          <span className={`text-lg font-medium ${
            activeTab === 'subscribe' ? 'text-white' : 'text-gray-500'
          }`}>
            Subscribe
          </span>
          {activeTab === 'subscribe' && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-500" />
          )}
        </button>
      </div>
      <button 
        className="text-white"
        onClick={() => navigate('/search')}
      >
        <Search className="w-5 h-5" />
      </button>
    </div>
  );
}