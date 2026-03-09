import { Calendar, Settings, ChevronRight } from 'lucide-react';
import { BottomNav } from '../components/BottomNav';
import { LoginModal } from '../components/LoginModal';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useVip } from '../components/VipContext';

// Import images
import profileImage from '@/assets/c57303c0fc59f01072541dcea1914a23e3a62265.png';
import emptyStateIcon from '@/assets/8a45a341cae368da9e1870c1ef3dcd93c4e2f57a.png';

export function MePage() {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'public' | 'collection' | 'supporter'>('public');
  const navigate = useNavigate();
  const { isVip, toggleVip } = useVip();

  return (
    <div className="h-screen bg-black flex flex-col max-w-screen-sm mx-auto overflow-hidden">
      {/* 顶部图标栏 */}
      <div className="flex items-center justify-center gap-4 px-4 py-3 border-b border-gray-800">
        <button className="p-2 rounded-lg hover:bg-gray-800 transition-colors">
          <Calendar className="w-6 h-6 text-white" />
        </button>
        
        {/* TikTok 风格图标 */}
        <button className="p-1">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 via-pink-500 to-yellow-500 flex items-center justify-center">
            <div className="w-9 h-9 rounded-full bg-black flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
              </svg>
            </div>
          </div>
        </button>

        {/* Facebook 风格图标 */}
        <button className="p-1">
          <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
          </div>
        </button>

        {/* CED 标识图标 */}
        <button className="p-1">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center relative">
            <div className="w-5 h-5 bg-white rounded-full" />
            <span className="absolute text-[8px] font-bold text-purple-600">CED</span>
          </div>
        </button>

        {/* 设置图标 */}
        <button className="p-2 rounded-lg hover:bg-gray-800 transition-colors">
          <Settings className="w-6 h-6 text-white" />
        </button>
      </div>

      {/* 内容区域 */}
      <div className="flex-1 overflow-y-auto pb-20">
        {/* 用户信息部分 */}
        <div className="px-4 py-6">
          <div className="flex items-start gap-4">
            {/* 点击头像触发登录 */}
            <button 
              onClick={() => setIsLoginModalOpen(true)}
              className="flex-shrink-0"
            >
              <div className="w-16 h-16 rounded-full bg-gray-800 flex items-center justify-center overflow-hidden">
                <svg className="w-10 h-10 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                </svg>
              </div>
            </button>

            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h1 className="text-white text-xl">User88970531</h1>
                <button 
                  onClick={toggleVip}
                  className={`px-2 py-0.5 rounded-full text-xs border transition-all duration-200 ${
                    isVip 
                      ? 'bg-[#fce53b]/20 text-[#fce53b] border-[#fce53b] shadow-[0_0_8px_rgba(252,229,59,0.3)]' 
                      : 'bg-gray-700 text-gray-300 border-gray-600 opacity-50'
                  }`}
                >
                  VIP
                </button>
                <span className="px-2 py-0.5 rounded-full bg-green-600/20 text-green-400 text-xs border border-green-600 flex items-center gap-1">
                  <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z"/>
                  </svg>
                  LIVO
                </span>
              </div>
              <p className="text-gray-400 text-sm">用戶ID: 776741462</p>
            </div>
          </div>

          {/* 统计数据 */}
          <div className="flex items-center gap-6 mt-4 text-white">
            <div>
              <span className="text-lg">0</span>
              <span className="text-gray-400 text-sm ml-1">關注</span>
            </div>
            <div>
              <span className="text-lg">0</span>
              <span className="text-gray-400 text-sm ml-1">粉絲</span>
            </div>
            <div>
              <span className="text-lg">0</span>
              <span className="text-gray-400 text-sm ml-1">獲讚</span>
            </div>
          </div>

          {/* 功能按钮 */}
          <div className="flex gap-2 mt-4 overflow-x-auto no-scrollbar pb-1">
            <button className="whitespace-nowrap px-3 py-1.5 shrink-0 rounded-full border border-gray-700 text-white text-[13px] flex items-center gap-1.5 hover:bg-gray-800 transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              個人資料
            </button>
            <button 
              onClick={() => navigate('/wallet')}
              className="whitespace-nowrap px-3 py-1.5 shrink-0 rounded-full border border-gray-700 text-white text-[13px] flex items-center gap-1.5 hover:bg-gray-800 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
              </svg>
              錢包
            </button>
            <button className="whitespace-nowrap px-3 py-1.5 shrink-0 rounded-full border border-gray-700 text-white text-[13px] flex items-center gap-1.5 hover:bg-gray-800 transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
              </svg>
              創作者
            </button>
            <button className="whitespace-nowrap px-3 py-1.5 shrink-0 rounded-full border border-gray-700 text-white text-[13px] flex items-center gap-1.5 hover:bg-gray-800 transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              預設分身
            </button>
          </div>
        </div>

        {/* VIP 卡片 */}
        {!isVip && (
        <div className="px-4 mb-4">
          <div className="relative bg-[#0d0d0d] rounded-2xl border-[1.5px] border-[#fce53b] p-3 overflow-hidden">
            {/* Dotted background pattern */}
            <div 
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage: 'radial-gradient(circle, #fce53b 1.5px, transparent 1.5px)',
                backgroundSize: '10px 10px',
                maskImage: 'linear-gradient(135deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 60%)',
                WebkitMaskImage: 'linear-gradient(135deg, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 60%)'
              }}
            />

            <div className="relative z-10">
              {/* Header */}
              <div className="flex items-center justify-between mb-3 px-1">
                <div className="flex items-center gap-2">
                  <div className="flex items-center justify-center">
                    <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
                      <path d="M2 8l4 5L12 4l6 9 4-5v10H2V8z" fill="#fce53b" />
                      <path d="M10 12l2 3 2-3" stroke="#000" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <h3 className="text-[#fce53b] text-xl font-black italic tracking-wide">Cycle AI VIP</h3>
                </div>
                <ChevronRight className="w-5 h-5 text-[#fce53b]" />
              </div>

              {/* Inner Content */}
              <div className="bg-[#fce53b] rounded-[14px] p-3 pl-4 pr-3 relative h-[92px] flex flex-col justify-center">
                <div className="grid grid-cols-[130px_130px] gap-y-3">
                  {/* 沒有廣告 */}
                  <div className="flex items-center gap-2">
                    <div className="w-[34px] h-[34px] rounded-full bg-[#463f25] flex items-center justify-center border-[1.5px] border-[#a59556] shrink-0">
                      <div className="relative flex items-center justify-center w-full h-full">
                        <span className="text-[#fce53b] text-[10px] font-bold">AD</span>
                        <div className="absolute w-[80%] h-[1.5px] bg-[#fce53b] transform -rotate-45"></div>
                        <div className="absolute w-[85%] h-[85%] rounded-full border-[1.5px] border-[#fce53b] opacity-90"></div>
                      </div>
                    </div>
                    <span className="text-[#645513] text-[15px] font-medium tracking-wide">沒有廣告</span>
                  </div>

                  {/* 每日寶石 */}
                  <div className="flex items-center gap-2">
                    <div className="w-[34px] h-[34px] rounded-full bg-[#463f25] flex items-center justify-center border-[1.5px] border-[#a59556] shrink-0">
                      <svg className="w-[18px] h-[18px] text-[#fce53b]" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.5 9L12 21.5 21.5 9 17 3H7L2.5 9z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.5 9h19M7 3l3 6M17 3l-3 6M12 21.5L9 9M12 21.5L15 9" />
                      </svg>
                    </div>
                    <span className="text-[#645513] text-[15px] font-medium tracking-wide">每日寶石</span>
                  </div>

                  {/* 訊息數 */}
                  <div className="flex items-center gap-2">
                    <div className="w-[34px] h-[34px] rounded-full bg-[#463f25] flex items-center justify-center border-[1.5px] border-[#a59556] shrink-0">
                      <svg className="w-[20px] h-[20px] text-[#fce53b]" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 10.5a3.5 3.5 0 100 7 3.5 3.5 0 000-7zm11 0a3.5 3.5 0 100 7 3.5 3.5 0 000-7zM8 8.5c3.5 0 5.5 2.5 6 3 .5-.5 2.5-3 6-3a5.5 5.5 0 110 11c-3.5 0-5.5-2.5-6-3-.5.5-2.5 3-6 3a5.5 5.5 0 110-11z" />
                      </svg>
                    </div>
                    <span className="text-[#645513] text-[15px] font-medium tracking-wide">訊息數</span>
                  </div>
                </div>

                <button className="absolute right-3 bottom-3 bg-white text-[#946222] px-5 py-[6px] rounded-full font-bold text-[15px] flex items-center gap-1 shadow-sm">
                  獲取
                  <svg className="w-[10px] h-[10px] fill-current ml-0.5" viewBox="0 0 24 24">
                    <path d="M6 4v16l14-8z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
        )}

        {/* 标签页 */}
        <div className="px-4">
          <div className="flex border-b border-gray-800">
            <button
              onClick={() => setActiveTab('public')}
              className={`flex-1 py-3 text-center ${
                activeTab === 'public' ? 'text-red-500 border-b-2 border-red-500' : 'text-gray-400'
              }`}
            >
              公開角色
            </button>
            <button
              onClick={() => setActiveTab('collection')}
              className={`flex-1 py-3 text-center ${
                activeTab === 'collection' ? 'text-red-500 border-b-2 border-red-500' : 'text-gray-400'
              }`}
            >
              收藏
            </button>
            <button
              onClick={() => setActiveTab('supporter')}
              className={`flex-1 py-3 text-center ${
                activeTab === 'supporter' ? 'text-red-500 border-b-2 border-red-500' : 'text-gray-400'
              }`}
            >
              支持者
            </button>
          </div>

          {/* 空状态 */}
          <div className="flex flex-col items-center justify-center py-16">
            <img src={emptyStateIcon} alt="Empty state" className="mb-4" />
            <p className="text-gray-400">公開角色</p>
          </div>
        </div>
      </div>

      {/* 底部导航 */}
      <BottomNav />

      {/* 登录弹窗 */}
      <LoginModal isOpen={isLoginModalOpen} onClose={() => setIsLoginModalOpen(false)} />
    </div>
  );
}