import { useNavigate, useParams } from 'react-router';
import { ChevronLeft, Plus, Lightbulb, ChevronUp, Settings } from 'lucide-react';
import bgImage from '@/assets/8910c8f77d11b0943e8ac4a36d42a3d1dd6ded8e.png';

export function ChatRoomPage() {
  const navigate = useNavigate();
  const { id } = useParams();

  return (
    <div className="relative h-screen max-w-screen-sm mx-auto overflow-hidden bg-black flex flex-col font-sans">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img src={bgImage} alt="background" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/10" /> {/* Slight overlay for readability */}
      </div>

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between px-4 pt-12 pb-2">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2">
          <ChevronLeft className="w-8 h-8 text-white drop-shadow-md" />
        </button>
        <div className="flex items-center gap-3">
          {/* Pink Diamond badge */}
          <div className="relative flex items-center gap-1 bg-pink-500/80 border border-pink-400 rounded-full px-2 py-1 backdrop-blur-sm shadow-lg">
            <span className="text-white text-[10px] absolute -top-2 right-1 text-yellow-300 font-bold drop-shadow">免費</span>
            <span className="text-white text-xs font-bold flex items-center gap-1">
              💎 +10
            </span>
            <span className="absolute -bottom-3 right-2 text-[10px] text-white/80 font-medium">0/10</span>
          </div>
          {/* Pro badge */}
          <div className="bg-yellow-500 rounded-full w-9 h-9 flex flex-col items-center justify-center border-2 border-yellow-300 shadow-lg relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-tr from-yellow-600/50 to-transparent" />
            <span className="text-black text-[12px] font-black leading-none relative z-10">👑</span>
            <span className="text-black text-[9px] font-bold leading-none relative z-10">Pro</span>
          </div>
          {/* Settings Icon */}
          <button onClick={() => navigate(`/chat/${id || 1}/settings`)} className="p-1.5 -mr-2 text-white/90 hover:text-white transition-colors">
            <Settings className="w-6 h-6 drop-shadow-md" />
          </button>
        </div>
      </div>

      {/* Messages Area */}
      <div className="relative z-10 flex-1 overflow-y-auto px-4 pb-4 flex flex-col gap-5 pt-4 scrollbar-hide">
        {/* Message 1: Bot */}
        <div className="flex gap-2">
          <img src={bgImage} className="w-10 h-10 rounded-full object-cover border border-white/20 shrink-0 shadow-lg object-top" />
          <div className="flex flex-col gap-1 max-w-[82%]">
            <span className="text-white text-sm drop-shadow-md font-medium ml-1">加藤紗月</span>
            <div className="bg-[#5c7295]/95 backdrop-blur-md text-[#f0f0f0] p-3.5 rounded-2xl rounded-tl-sm text-[15px] leading-relaxed shadow-lg border border-white/10">
              <span className="italic text-white/70">低著頭，聲音細若蚊蠅</span> 我...我只是想省點錢...家裡最近不太好...我...我可以打工還錢，求求您不要告訴學校... <span className="italic text-white/70">眼眶泛紅，手指緊張地搓著裙擺</span> 我保證以後不會了...
            </div>
          </div>
        </div>

        {/* Message 2: User */}
        <div className="flex gap-2 justify-end mt-2">
          <div className="flex flex-col gap-1 max-w-[80%] items-end">
            <div className="bg-[#2d2c38]/95 backdrop-blur-md text-[#f0f0f0] px-4 py-3 rounded-2xl rounded-tr-sm text-[15px] shadow-lg border border-white/5">
              真的嗎？
            </div>
          </div>
          <div className="w-10 h-10 rounded-full bg-[#6b21a8] flex items-center justify-center shrink-0 border border-white/20 text-white font-medium text-lg shadow-lg">
            j
          </div>
        </div>

        {/* Message 3: Bot */}
        <div className="flex gap-2 mt-2">
          <img src={bgImage} className="w-10 h-10 rounded-full object-cover border border-white/20 shrink-0 shadow-lg object-top" />
          <div className="flex flex-col gap-1 max-w-[82%]">
            <span className="text-white text-sm drop-shadow-md font-medium ml-1">加藤紗月</span>
            <div className="bg-[#5c7295]/95 backdrop-blur-md text-[#f0f0f0] p-3.5 rounded-2xl rounded-tl-sm text-[15px] leading-relaxed shadow-lg border border-white/10">
              <span className="italic text-white/70">抬起頭，眼中閃爍著淚光</span> 我真的不會再偷了... <span className="italic text-white/70">聲音顫抖</span> 我只是...只是想省下錢給生病的弟弟買藥... <span className="italic text-white/70">咬著下唇</span> 我可以每天放學後來打工，一分一毫都還給您... <span className="italic text-white/70">雙手緊握</span> 我發誓，這是最後一次了... <span className="italic text-white/70">淚水終於滑落</span>
            </div>
          </div>
        </div>
      </div>

      {/* Latest Message Divider */}
      <div className="relative z-10 flex items-center gap-4 px-10 py-3 mt-auto">
        <div className="h-px bg-white/20 flex-1" />
        <span className="text-white/50 text-[11px] font-medium">最新信息</span>
        <div className="h-px bg-white/20 flex-1" />
      </div>

      {/* Bottom Area overlay container */}
      <div className="relative z-10 bg-gradient-to-t from-black via-black/80 to-transparent pt-12">
        {/* Character Info & Action Button */}
        <div className="px-5 pb-4 flex justify-between items-end">
          <div className="flex flex-col gap-1.5 drop-shadow-lg">
            <div className="flex items-center gap-2">
              <span className="text-white font-bold text-[19px] tracking-wide">加藤紗月</span>
              <div className="bg-[#1e3a8a] border border-[#3b82f6] rounded px-1.5 py-0.5 flex items-center shadow-inner">
                 <span className="text-white text-[10px] font-black italic tracking-wider">LV2</span>
              </div>
              <ChevronUp className="w-5 h-5 text-white/80" />
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-white/60 text-[13px]">@ 無極</span>
              <div className="bg-[#991b1b] rounded-full px-1.5 py-0.5 flex items-center gap-0.5 border border-[#ef4444] shadow-inner">
                 <span className="text-[10px] leading-none">🍓</span>
                 <span className="text-white text-[9px] font-black italic tracking-wider">LV3</span>
              </div>
            </div>
          </div>

          {/* Action Button */}
          <div className="relative mb-2">
            <button className="relative w-[42px] h-[52px] bg-[#450a0a] border-[1.5px] border-[#fbbf24] rounded-md flex items-center justify-center shadow-[0_0_15px_rgba(251,191,36,0.2)]">
               <div className="w-[28px] h-[28px] bg-[#991b1b] rounded-sm border border-[#f59e0b] flex items-center justify-center rotate-45">
                 <span className="text-black text-xl -rotate-45 drop-shadow-[0_0_2px_rgba(255,255,255,0.5)]">★</span>
               </div>
            </button>
            <span className="absolute -top-3 -right-3 text-yellow-200 text-xl animate-pulse">✨</span>
            <span className="absolute -bottom-2 -left-3 text-yellow-200 text-xl animate-pulse">✨</span>
          </div>
        </div>

        {/* Bottom Input Area */}
        <div className="p-4 pb-8">
          <div className="flex items-center gap-3">
            <div className="flex-1 bg-[#1a1a1a]/90 border border-white/10 rounded-full px-5 py-3.5 flex items-center shadow-inner">
              <input 
                type="text" 
                placeholder="對我說些什麼吧！" 
                className="bg-transparent border-none outline-none text-white w-full placeholder-white/40 text-[15px]"
              />
            </div>
            <button className="w-12 h-12 rounded-full bg-[#1a1a1a]/90 border border-white/10 flex items-center justify-center shrink-0 shadow-lg transition-transform active:scale-95">
              <Lightbulb className="w-6 h-6 text-white/80" />
            </button>
            <button className="w-12 h-12 rounded-full bg-[#1a1a1a]/90 border border-white/10 flex items-center justify-center shrink-0 shadow-lg transition-transform active:scale-95">
              <Plus className="w-6 h-6 text-white/80" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}