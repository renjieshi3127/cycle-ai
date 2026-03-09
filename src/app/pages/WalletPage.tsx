import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, Zap, Info } from 'lucide-react';
import balanceBg from '@/assets/f921a5bc790404b287cd8330b72a261c88de3e95.png';
import adBg from '@/assets/4f9a795a096c228d376496658ad6900f1a84ade8.png';
import pinkDiamond from '@/assets/9015116bccc33e9d048521ef7dbe5ab4ab416cce.png';

export function WalletPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'gems' | 'energy'>('energy');

  return (
    <div className="h-screen bg-[#050505] flex flex-col max-w-screen-sm mx-auto overflow-hidden font-sans relative">
      {/* Background Dot Pattern (Subtle at the top) */}
      <div 
        className="absolute inset-x-0 top-0 h-64 opacity-20 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, #5b21b6 1.5px, transparent 1.5px)',
          backgroundSize: '16px 16px',
          maskImage: 'linear-gradient(to bottom, black 0%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 0%, transparent 100%)'
        }}
      />

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between px-4 pt-12 pb-4">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 hover:bg-white/10 rounded-full transition">
          <ChevronLeft className="w-6 h-6 text-white" />
        </button>
        <div className="flex gap-8 absolute left-1/2 -translate-x-1/2">
          <div 
            className="relative flex flex-col items-center cursor-pointer group"
            onClick={() => setActiveTab('gems')}
          >
            <span className={`text-lg font-bold transition-colors ${activeTab === 'gems' ? 'text-white' : 'text-white/60 group-hover:text-white/80'}`}>寶石</span>
            {/* Red Brush Stroke */}
            {activeTab === 'gems' && (
              <div className="absolute -bottom-2 w-10 h-1.5 bg-red-600 rounded-full transform -skew-x-12 rotate-[-4deg]"></div>
            )}
          </div>
          <div 
            className="relative flex flex-col items-center cursor-pointer group"
            onClick={() => setActiveTab('energy')}
          >
            <span className={`text-lg font-bold transition-colors ${activeTab === 'energy' ? 'text-white' : 'text-white/60 group-hover:text-white/80'}`}>能量</span>
            {activeTab === 'energy' && (
              <div className="absolute -bottom-2 w-10 h-1.5 bg-red-600 rounded-full transform -skew-x-12 rotate-[-4deg]"></div>
            )}
          </div>
        </div>
        <div className="w-6" /> {/* Spacer for centering */}
      </div>

      <div className="flex-1 overflow-y-auto px-4 pb-10 scrollbar-hide relative z-10">
        
        {activeTab === 'gems' ? (
          <>
            {/* Account Balance Card */}
        <div className="relative w-full h-[100px] mt-2 rounded-[14px] overflow-hidden shadow-lg shadow-purple-900/20">
          <img src={balanceBg} alt="Balance Background" className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 p-5 flex flex-col justify-center">
            <span className="text-white/80 text-xs font-medium tracking-wide mb-1">帳戶餘額</span>
            <span className="text-white text-3xl font-bold tracking-tight">0</span>
          </div>
        </div>

        {/* Ad Banner */}
        <div className="relative w-full h-[60px] mt-4 rounded-xl overflow-hidden shadow-md flex items-center justify-between px-4 border border-[#f59e0b]/30">
          <img src={adBg} alt="Ad Background" className="absolute inset-0 w-full h-full object-cover" />
          
          <div className="relative z-10 flex-1 flex justify-center ml-16">
            <span className="text-white font-bold text-lg drop-shadow-md flex items-center gap-1">賺 10 <img src={pinkDiamond} alt="diamond" className="w-5 h-5 object-contain drop-shadow" /></span>
          </div>
          
          <button className="relative z-10 bg-white text-black px-4 py-1.5 rounded-full text-sm font-bold flex items-center gap-1.5 shadow-sm active:scale-95 transition-transform">
            <div className="bg-gray-800 text-white text-[8px] px-1 rounded-sm border border-gray-600">AD</div>
            觀看廣告
          </button>
        </div>

        {/* Section Title */}
        <div className="flex items-center justify-between mt-8 mb-4">
          <div className="flex items-center gap-2">
            <h2 className="text-white text-lg font-bold">寶石</h2>
            <div className="bg-[#1c1c1c] border border-gray-700/50 rounded-full px-2 py-0.5 flex items-center gap-1">
              <span className="text-[#a1a1aa] text-[10px] font-medium">10% VIP額外優惠</span>
              <span className="text-[10px]">🚀</span>
            </div>
          </div>
          <button className="bg-transparent border border-gray-600 text-gray-300 text-xs px-4 py-1.5 rounded-md hover:bg-white/5 transition">
            恢復
          </button>
        </div>

        {/* Limited Time Offer Banner */}
        <div className="mb-6">
          <h3 className="text-white text-sm font-bold mb-2">限時優惠</h3>
          
          <div className="relative w-full rounded-xl p-[1px] overflow-hidden">
            {/* Glowing gradient border */}
            <div className="absolute inset-0 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 opacity-60" />
            
            {/* Inner Content */}
            <div className="relative bg-gradient-to-r from-[#1b0a2b] via-[#2d113c] to-[#120720] rounded-xl p-3 flex items-center justify-between border border-purple-500/20">
              
              {/* Left decorative area (Simulating the gift box) */}
              <div className="flex items-center justify-center w-20 h-16 shrink-0 relative">
                 {/* Fake glowing box */}
                 <div className="absolute inset-0 bg-pink-500/20 rounded-lg blur-md"></div>
                 <img src={pinkDiamond} alt="diamond" className="w-11 h-11 drop-shadow-lg relative z-10" />
                 <div className="absolute bottom-1 right-1 bg-white/20 text-white text-[9px] px-1 rounded backdrop-blur-sm border border-white/30 z-20">x4K</div>
              </div>

              {/* Center Info */}
              <div className="flex-1 px-3 flex flex-col justify-center">
                <span className="text-[#fbbf24] text-sm font-bold mb-0.5">限時優惠</span>
                <span className="text-white/80 text-xs font-mono tracking-wider">00:00:00 (0/3)</span>
              </div>

              {/* Right Button */}
              <button className="bg-gradient-to-b from-[#ca9d4c] to-[#8d6928] text-[#3f2b13] rounded-full px-5 py-2 flex flex-col items-center shadow-lg active:scale-95 transition-transform border border-[#ebd881]">
                <span className="text-sm font-bold leading-none">¥68.00</span>
                <span className="text-[10px] line-through text-[#624719] font-medium mt-0.5">¥136.00</span>
              </button>

              {/* Decor elements */}
              <span className="absolute top-1 left-2 text-white/50 text-xs">♡</span>
              <span className="absolute bottom-1 right-24 text-white/50 text-xs">✧</span>
            </div>
          </div>
        </div>

        {/* Regular Offers Grid */}
        <div>
          <h3 className="text-white text-sm font-bold mb-3">常規優惠</h3>
          
          <div className="grid grid-cols-3 gap-3">
            {/* Item 1 */}
            <div className="bg-[#17171a] rounded-xl border border-[#2a2a2d] p-3 flex flex-col items-center relative overflow-hidden">
              <div className="absolute top-0 inset-x-0 bg-gradient-to-r from-purple-700 to-purple-600 text-white text-[9px] py-0.5 px-2 flex justify-between font-medium items-center">
                <span>雙倍的</span>
                <span className="text-purple-200 flex items-center gap-0.5">+100 <img src={pinkDiamond} className="w-2.5 h-2.5" alt="d" /></span>
              </div>
              <div className="mt-5 mb-3 flex items-center gap-1">
                <span className="text-white font-bold text-lg">100</span>
                <img src={pinkDiamond} alt="diamond" className="w-5 h-5 drop-shadow-md" />
              </div>
              <button className="w-full bg-[#fce53b] hover:bg-[#e6ce34] text-[#5c4912] font-bold text-xs py-1.5 rounded-full mt-auto transition">
                ¥8.00
              </button>
            </div>

            {/* Item 2 (Special Energy Pack) */}
            <div className="bg-[#17171a] rounded-xl border border-[#2a2a2d] p-3 flex flex-col items-center justify-center relative overflow-hidden">
              <div className="relative mt-2 mb-3">
                 <div className="w-12 h-12 bg-gradient-to-br from-[#2a2108] to-[#1a1505] rounded-full border border-yellow-500/40 relative shadow-[0_0_15px_rgba(250,204,21,0.25)] flex items-center justify-center">
                    <Zap className="w-6 h-6 text-yellow-400 fill-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.6)]" />
                    <div className="absolute -top-1 -left-2 bg-green-500 rounded-full w-5 h-5 flex items-center justify-center border border-green-300 shadow-sm z-10">
                      <span className="text-white text-[7px] font-bold leading-none">24h</span>
                    </div>
                    <div className="absolute -bottom-1 -right-1 bg-gray-800 rounded-full w-5 h-5 flex items-center justify-center border border-gray-400 z-10 shadow-sm">
                      <span className="text-white text-xs leading-none pb-0.5">∞</span>
                    </div>
                 </div>
              </div>
              <button className="w-full bg-[#fce53b] hover:bg-[#e6ce34] text-[#5c4912] font-bold text-xs py-1.5 rounded-full mt-auto transition">
                ¥22.00
              </button>
            </div>

            {/* Item 3 */}
            <div className="bg-[#17171a] rounded-xl border border-[#2a2a2d] p-3 flex flex-col items-center relative overflow-hidden">
              <div className="absolute top-0 inset-x-0 bg-gradient-to-r from-purple-700 to-purple-600 text-white text-[9px] py-0.5 px-2 flex justify-between font-medium items-center">
                <span>雙倍的</span>
                <span className="text-purple-200 flex items-center gap-0.5">+600 <img src={pinkDiamond} className="w-2.5 h-2.5" alt="d" /></span>
              </div>
              <div className="mt-5 mb-3 flex items-center gap-1">
                <span className="text-white font-bold text-lg">600</span>
                <img src={pinkDiamond} alt="diamond" className="w-5 h-5 drop-shadow-md" />
              </div>
              <button className="w-full bg-[#fce53b] hover:bg-[#e6ce34] text-[#5c4912] font-bold text-xs py-1.5 rounded-full mt-auto transition">
                ¥38.00
              </button>
            </div>

            {/* Item 4 */}
            <div className="bg-[#17171a] rounded-xl border border-[#2a2a2d] p-3 flex flex-col items-center relative overflow-hidden">
              <div className="absolute top-0 inset-x-0 bg-gradient-to-r from-purple-700 to-purple-600 text-white text-[9px] py-0.5 px-2 flex justify-between font-medium items-center">
                <span>雙倍的</span>
                <span className="text-purple-200 flex items-center gap-0.5">+2000 <img src={pinkDiamond} className="w-2.5 h-2.5" alt="d" /></span>
              </div>
              <div className="mt-5 mb-3 flex items-center gap-1">
                <span className="text-white font-bold text-lg">2000</span>
                <img src={pinkDiamond} alt="diamond" className="w-5 h-5 drop-shadow-md" />
              </div>
              <button className="w-full bg-[#fce53b] hover:bg-[#e6ce34] text-[#5c4912] font-bold text-xs py-1.5 rounded-full mt-auto transition">
                ¥128.00
              </button>
            </div>

            {/* Item 5 */}
            <div className="bg-[#17171a] rounded-xl border border-[#2a2a2d] p-3 flex flex-col items-center relative overflow-hidden">
              <div className="absolute top-0 inset-x-0 bg-gradient-to-r from-purple-700 to-purple-600 text-white text-[9px] py-0.5 px-2 flex justify-between font-medium items-center">
                <span>雙倍的</span>
                <span className="text-purple-200 flex items-center gap-0.5">+7000 <img src={pinkDiamond} className="w-2.5 h-2.5" alt="d" /></span>
              </div>
              <div className="mt-5 mb-3 flex items-center gap-1">
                <span className="text-white font-bold text-lg">7000</span>
                <img src={pinkDiamond} alt="diamond" className="w-5 h-5 drop-shadow-md" />
              </div>
              <button className="w-full bg-[#fce53b] hover:bg-[#e6ce34] text-[#5c4912] font-bold text-xs py-1.5 rounded-full mt-auto transition">
                ¥398.00
              </button>
            </div>

            {/* Item 6 */}
            <div className="bg-[#17171a] rounded-xl border border-[#2a2a2d] p-3 flex flex-col items-center relative overflow-hidden">
              <div className="absolute top-0 inset-x-0 bg-gradient-to-r from-purple-700 to-purple-600 text-white text-[9px] py-0.5 px-2 flex justify-between font-medium items-center">
                <span>雙倍的</span>
                <span className="text-purple-200 flex items-center gap-0.5">+10000 <img src={pinkDiamond} className="w-2.5 h-2.5" alt="d" /></span>
              </div>
              <div className="mt-5 mb-3 flex items-center gap-1 text-center">
                <span className="text-white font-bold text-[17px] tracking-tight">10000</span>
                <img src={pinkDiamond} alt="diamond" className="w-5 h-5 drop-shadow-md -ml-0.5" />
              </div>
              <button className="w-full bg-[#fce53b] hover:bg-[#e6ce34] text-[#5c4912] font-bold text-xs py-1.5 rounded-full mt-auto transition">
                ¥498.00
              </button>
            </div>

          </div>
        </div>

        </>
      ) : (
        <div className="animate-in fade-in duration-300">
          {/* Energy Account Balance Card */}
          <div className="relative w-full h-[100px] mt-2 rounded-[14px] overflow-hidden bg-gradient-to-br from-[#2a2108] to-[#12110c] border border-yellow-500/20 shadow-[0_0_20px_rgba(250,204,21,0.05)]">
            {/* Glowing background effects */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500/20 blur-[40px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 right-10 w-24 h-24 bg-orange-500/20 blur-[30px] rounded-full translate-y-1/2"></div>
            
            {/* Large background lightning icon */}
            <Zap className="absolute right-6 top-1/2 -translate-y-1/2 w-24 h-24 text-yellow-500/10 fill-yellow-500/10 -rotate-12" />
            
            <div className="absolute inset-0 p-5 flex flex-col justify-center">
              <span className="text-yellow-500/80 text-xs font-medium tracking-wide mb-1">帳戶餘額</span>
              <span className="text-white text-[40px] leading-none font-bold tracking-tight">∞</span>
            </div>
          </div>

          {/* Energy Reset Info */}
          <div className="mt-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg px-3 py-2.5 flex items-center gap-2 shadow-[0_0_10px_rgba(250,204,21,0.02)]">
            <Info className="w-4 h-4 text-yellow-500" />
            <span className="text-yellow-500/90 text-xs font-medium tracking-wide">每日 12:00 重置 1200 點能量</span>
          </div>

          {/* Section Title */}
          <div className="mt-6 mb-4">
            <h2 className="text-white text-sm font-bold">兌換能量</h2>
          </div>

          {/* Exchange Grid */}
          <div className="grid grid-cols-3 gap-3 mb-4">
            {/* Option 10 */}
            <div className="bg-[#1f1f22] rounded-xl flex flex-col items-center pt-6 pb-3 px-3">
              <div className="flex items-center gap-1.5 mb-6">
                <span className="text-white text-xl font-bold">10</span>
                <Zap className="w-5 h-5 text-yellow-400 fill-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.5)]" />
              </div>
              <button className="w-full bg-[#fce53b] hover:bg-[#e6ce34] transition-colors rounded-full py-1.5 flex items-center justify-center gap-1">
                <span className="text-[#5c4912] font-bold text-xs">10</span>
                <img src={pinkDiamond} alt="diamond" className="w-3.5 h-3.5 drop-shadow-sm" />
              </button>
            </div>

            {/* Option 50 */}
            <div className="bg-[#1f1f22] rounded-xl flex flex-col items-center pt-6 pb-3 px-3">
              <div className="flex items-center gap-1.5 mb-6">
                <span className="text-white text-xl font-bold">50</span>
                <Zap className="w-5 h-5 text-yellow-400 fill-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.5)]" />
              </div>
              <button className="w-full bg-[#fce53b] hover:bg-[#e6ce34] transition-colors rounded-full py-1.5 flex items-center justify-center gap-1">
                <span className="text-[#5c4912] font-bold text-xs">50</span>
                <img src={pinkDiamond} alt="diamond" className="w-3.5 h-3.5 drop-shadow-sm" />
              </button>
            </div>

            {/* Option 100 */}
            <div className="bg-[#1f1f22] rounded-xl flex flex-col items-center pt-6 pb-3 px-3">
              <div className="flex items-center gap-1.5 mb-6">
                <span className="text-white text-xl font-bold">100</span>
                <Zap className="w-5 h-5 text-yellow-400 fill-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.5)]" />
              </div>
              <button className="w-full bg-[#fce53b] hover:bg-[#e6ce34] transition-colors rounded-full py-1.5 flex items-center justify-center gap-1">
                <span className="text-[#5c4912] font-bold text-xs">100</span>
                <img src={pinkDiamond} alt="diamond" className="w-3.5 h-3.5 drop-shadow-sm" />
              </button>
            </div>
          </div>

          {/* Custom Input */}
          <div className="bg-[#1a1c1d] rounded-xl p-4 flex items-center gap-4 border border-white/5 shadow-lg">
            <div className="flex flex-col items-center justify-center shrink-0 w-14">
              <Zap className="w-7 h-7 text-yellow-400 fill-yellow-400 drop-shadow-[0_0_8px_rgba(250,204,21,0.5)] mb-1.5" />
              <span className="text-white text-xs font-medium">自定義</span>
            </div>
            
            <div className="flex-1 flex flex-col gap-2.5">
              <div className="w-full bg-transparent border border-gray-600/60 rounded-full px-4 py-2 flex items-center">
                <span className="text-gray-400 text-[13px]">輸入金額</span>
              </div>
              <div className="w-full bg-[#2a2a2c] rounded-full py-1.5 flex justify-center items-center shadow-inner">
                <svg className="w-5 h-5 text-gray-500" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </div>
            </div>
          </div>

        </div>
      )}

      </div>
    </div>
  );
}