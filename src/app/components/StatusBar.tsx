import { Battery, Wifi } from 'lucide-react';

export function StatusBar() {
  const currentTime = new Date().toLocaleTimeString('zh-CN', { 
    hour: '2-digit', 
    minute: '2-digit',
    hour12: false 
  });

  return (
    <div className="flex items-center justify-between px-4 py-2 bg-black text-white">
      <div className="flex items-center gap-2">
        <span className="text-sm">{currentTime}</span>
        <div className="flex items-center gap-1 bg-gray-800/50 rounded-full px-2 py-0.5">
          <img 
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=user" 
            alt="用户头像" 
            className="w-4 h-4 rounded-full"
          />
          <span className="text-xs">骑士</span>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-xs text-orange-400">送货中</span>
        <Wifi className="w-4 h-4" />
        <div className="flex items-center gap-0.5">
          <Battery className="w-4 h-4" />
          <span className="text-xs text-green-400">77%</span>
        </div>
      </div>
    </div>
  );
}
