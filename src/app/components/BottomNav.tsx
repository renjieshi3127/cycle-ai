import { Home, MessageCircle, Plus, Compass, User } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router';
import { useEffect, useState } from 'react';

type NavItem = 'home' | 'chat' | 'explore' | 'me';

export function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();
  const [active, setActive] = useState<NavItem>('home');

  useEffect(() => {
    if (location.pathname === '/') {
      setActive('home');
    } else if (location.pathname === '/me') {
      setActive('me');
    } else if (location.pathname === '/chat') {
      setActive('chat');
    } else if (location.pathname === '/search') {
      setActive('explore');
    }
  }, [location.pathname]);

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-black border-t border-gray-800">
      <div className="flex items-center justify-around max-w-screen-sm mx-auto px-4 py-2">
        <button
          onClick={() => {
            setActive('home');
            navigate('/');
          }}
          className="flex flex-col items-center gap-1"
        >
          <Home 
            className={`w-6 h-6 ${active === 'home' ? 'text-red-500' : 'text-gray-400'}`}
            fill={active === 'home' ? 'currentColor' : 'none'}
          />
          <span className={`text-xs ${active === 'home' ? 'text-red-500' : 'text-gray-400'}`}>
            首頁
          </span>
        </button>

        <button
          onClick={() => {
            setActive('chat');
            navigate('/chat');
          }}
          className="flex flex-col items-center gap-1"
        >
          <MessageCircle 
            className={`w-6 h-6 ${active === 'chat' ? 'text-red-500' : 'text-gray-400'}`}
            fill={active === 'chat' ? 'currentColor' : 'none'}
          />
          <span className={`text-xs ${active === 'chat' ? 'text-red-500' : 'text-gray-400'}`}>
            聊天
          </span>
        </button>

        <button className="relative -top-4">
          <div className="bg-red-500 rounded-full p-3 shadow-lg shadow-red-500/50">
            <Plus className="w-7 h-7 text-white" strokeWidth={3} />
          </div>
        </button>

        <button
          onClick={() => {
            setActive('explore');
            navigate('/search');
          }}
          className="flex flex-col items-center gap-1"
        >
          <Compass 
            className={`w-6 h-6 ${active === 'explore' ? 'text-red-500' : 'text-gray-400'}`}
          />
          <span className={`text-xs ${active === 'explore' ? 'text-red-500' : 'text-gray-400'}`}>
            探索
          </span>
        </button>

        <button
          onClick={() => {
            setActive('me');
            navigate('/me');
          }}
          className="flex flex-col items-center gap-1"
        >
          <User 
            className={`w-6 h-6 ${active === 'me' ? 'text-red-500' : 'text-gray-400'}`}
          />
          <span className={`text-xs ${active === 'me' ? 'text-red-500' : 'text-gray-400'}`}>
            我
          </span>
        </button>
      </div>
    </div>
  );
}
