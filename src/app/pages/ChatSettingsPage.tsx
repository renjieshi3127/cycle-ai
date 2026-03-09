import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, CheckCircle2, Circle, Settings2, Crown, Sparkles, Leaf, MessageCircle, BookOpen, X, Brain, PenTool, Cpu, Zap } from 'lucide-react';
import { useVip } from '../components/VipContext';

// Red brush stroke under headings
const BrushStroke = ({ className = "" }: { className?: string }) => (
  <svg 
    className={`absolute -bottom-1 left-[-2%] w-[110%] h-[12px] text-[#ff1133] -z-10 ${className}`} 
    viewBox="0 0 100 20" 
    preserveAspectRatio="none"
    fill="currentColor"
  >
    <path d="M0,12 C15,8 40,6 100,8 L100,18 C60,15 25,18 0,20 Z" />
  </svg>
);

const premiumModes = [
  {
    id: 'whisper',
    name: '輕語模式',
    enName: 'Whisper Mode',
    cost: '10 💎',
    baseCost: 10,
    costUnit: '💎',
    slogan: '日常聊天的類型。適合快速閒聊，日常陪伴，口語化、輕鬆、直接。極少動作描寫，像在和朋友聊天。',
    tag: 'Powered by Gemini',
    tagColor: 'text-[#a0a0a0] border-[#a0a0a0]/20 bg-[#a0a0a0]/5',
    icon: <MessageCircle className="w-[18px] h-[18px]" />,
    color: 'text-[#60a5fa]',
    borderColor: 'border-[#60a5fa]',
    bg: 'bg-gradient-to-r from-[#172554] to-[#0a192f]',
    iconBg: 'bg-[#60a5fa]/20 text-[#60a5fa]',
  },
  {
    id: 'immersive',
    name: '沉浸模式',
    enName: 'Immersive Mode',
    cost: '10 💎',
    baseCost: 10,
    costUnit: '💎',
    slogan: '均衡的帶有演繹的類型。帶有基本的動作和神態描寫，有畫面感，豐富的心理活動。',
    tag: 'Powered by ClaudeCode',
    tagColor: 'text-[#a0a0a0] border-[#a0a0a0]/20 bg-[#a0a0a0]/5',
    icon: <Sparkles className="w-[18px] h-[18px]" />,
    color: 'text-[#d946ef]',
    borderColor: 'border-[#d946ef]',
    bg: 'bg-gradient-to-r from-[#3b0764] to-[#1e0a2d]',
    iconBg: 'bg-[#d946ef]/20 text-[#d946ef]',
  },
  {
    id: 'director',
    name: '導演模式',
    enName: 'Director Mode',
    cost: '10 💎',
    baseCost: 10,
    costUnit: '💎',
    slogan: '強烈推動劇情發展的類型。極強的邏輯連貫性，極其細膩的文筆，能夠完美理解隱喻、多角色同場或極其複雜的設定約束。',
    tag: 'Powered by ClaudeCode',
    tagColor: 'text-[#a0a0a0] border-[#a0a0a0]/20 bg-[#a0a0a0]/5',
    icon: <Crown className="w-[18px] h-[18px]" />,
    color: 'text-[#ffdd22]',
    borderColor: 'border-[#ffdd22]',
    bg: 'bg-gradient-to-r from-[#422006] to-[#271c19]',
    iconBg: 'bg-[#ffdd22]/20 text-[#ffdd22]',
  },
];

const standardModes = [
  {
    id: 'novel',
    name: '小說模式',
    enName: 'Standard',
    cost: '5 ⚡/💎',
    baseCost: 5,
    costUnit: '⚡/💎',
    slogan: '推動劇情發展的類型',
    icon: <BookOpen className="w-[18px] h-[18px]" />,
    color: 'text-[#f472b6]',
    borderColor: 'border-[#f472b6]',
    bg: 'bg-[#2a1a24]',
    iconBg: 'bg-[#f472b6]/20 text-[#f472b6]',
  },
  {
    id: 'simple',
    name: '簡約模式',
    enName: 'Standard',
    cost: '5 ⚡/💎',
    baseCost: 5,
    costUnit: '⚡/💎',
    slogan: '日常聊天的類型',
    icon: <Leaf className="w-[18px] h-[18px]" />,
    color: 'text-[#34d399]',
    borderColor: 'border-[#34d399]',
    bg: 'bg-[#1a2e25]',
    iconBg: 'bg-[#34d399]/20 text-[#34d399]',
  },
];

const basicModes = [
  {
    id: 'normal',
    name: '一般模式',
    enName: 'Basic',
    cost: '1 ⚡/💎',
    baseCost: 1,
    costUnit: '⚡/💎',
    slogan: '均衡帶有演繹的類型',
    icon: <Zap className="w-[18px] h-[18px]" />,
    color: 'text-white',
    borderColor: 'border-[#444]',
    bg: 'bg-[#1a1a1c]',
    iconBg: 'bg-white/10 text-white',
  },
];

export function ChatSettingsPage() {
  const navigate = useNavigate();
  const { isVip } = useVip();
  const [activeMode, setActiveMode] = useState<string>('immersive');
  const [settingsMode, setSettingsMode] = useState<string | null>(null);
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [modeSettings, setModeSettings] = useState<Record<string, { memory: number, length: number }>>({});

  // Settings State for the bottom sheet
  const [memoryLevel, setMemoryLevel] = useState(0); // 0: Normal, 1: 2x
  const [lengthLevel, setLengthLevel] = useState(0); // 0: Normal, 1: 2x

  const openSettings = (e: React.MouseEvent, modeId: string) => {
    e.stopPropagation();
    setSettingsMode(modeId);
    const settings = modeSettings[modeId] || { memory: 0, length: 0 };
    setMemoryLevel(settings.memory);
    setLengthLevel(settings.length);
    setIsSheetOpen(true);
  };

  const closeSettings = () => {
    setIsSheetOpen(false);
    setTimeout(() => setSettingsMode(null), 300);
  };

  const getModeCost = (mode: any) => {
    const isPremium = premiumModes.some(m => m.id === mode.id);
    // VIP: basic & standard modes are free (base cost = 0, settings cost = 0)
    if (isVip && !isPremium) {
      return '0 (VIP免費)';
    }
    const settings = modeSettings[mode.id] || { memory: 0, length: 0 };
    const total = mode.baseCost + settings.memory + settings.length;
    return `${total} ${mode.costUnit}`;
  };

  const currentSettingsModeData = [...premiumModes, ...standardModes, ...basicModes].find(m => m.id === settingsMode);

  return (
    <div className="h-screen bg-[#070707] flex flex-col max-w-screen-sm mx-auto overflow-hidden font-sans relative">
      
      {/* Top Red Dotted Pattern Overlay */}
      <div 
        className="absolute top-0 left-0 w-full h-[250px] pointer-events-none opacity-50 z-0"
        style={{
          backgroundImage: 'radial-gradient(circle, #e60023 2px, transparent 2.5px)',
          backgroundSize: '16px 16px',
          maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)'
        }}
      />

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between px-4 pt-12 pb-4 shrink-0">
        <button onClick={() => navigate(-1)} className="p-2 -ml-2 rounded-full hover:bg-white/10 transition">
          <ChevronLeft className="w-7 h-7 text-white" />
        </button>
        <h1 className="text-white text-[19px] font-semibold tracking-wide absolute left-1/2 -translate-x-1/2">
          聊天設置
        </h1>
        <div className="w-8" />
      </div>

      <div className="relative z-10 flex-1 overflow-y-auto px-4 pt-2 pb-24 flex flex-col gap-8 scrollbar-hide">
        
        {/* Basic Modes */}
        <section className="flex flex-col gap-4">
          <div className="relative inline-block self-start mb-1 px-1">
            <h2 className="text-white text-lg font-bold tracking-wider flex items-center gap-2">
              🌱 基础模型
            </h2>
            <BrushStroke className="-bottom-[3px] h-[14px]" />
          </div>

          <div className="flex flex-col gap-3">
            {basicModes.map((mode) => {
              const isActive = activeMode === mode.id;
              return (
                <div 
                  key={mode.id}
                  onClick={() => setActiveMode(mode.id)}
                  className={`relative rounded-2xl p-4 cursor-pointer transition-all border ${
                    isActive ? mode.borderColor : 'border-transparent'
                  } ${mode.bg}`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${mode.iconBg}`}>
                      {mode.icon}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`text-base font-bold tracking-wide ${isActive ? mode.color : 'text-gray-200'}`}>
                          {mode.name}
                        </span>
                        <span className="text-[11px] font-medium px-2 py-0.5 rounded-sm bg-black/40 text-gray-300">
                          {getModeCost(mode)}
                        </span>
                      </div>
                      <p className="text-[#a0a0a0] text-xs leading-relaxed truncate">
                        {mode.slogan}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <button 
                        onClick={(e) => openSettings(e, mode.id)}
                        className="p-1.5 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                      >
                        <Settings2 className="w-5 h-5" />
                      </button>
                      
                      <div className="w-5 flex justify-center">
                        {isActive ? (
                          <CheckCircle2 className="w-[22px] h-[22px] text-white fill-white bg-black rounded-full" />
                        ) : (
                          <Circle className="w-[22px] h-[22px] text-white/30" />
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Standard Modes */}
        <section className="flex flex-col gap-4">
          <div className="relative inline-block self-start mb-1 px-1">
            <h2 className="text-white text-lg font-bold tracking-wider flex items-center gap-2">
              📦 标准模型
            </h2>
          </div>

          <div className="flex flex-col gap-3">
            {standardModes.map((mode) => {
              const isActive = activeMode === mode.id;
              return (
                <div 
                  key={mode.id}
                  onClick={() => setActiveMode(mode.id)}
                  className={`relative rounded-2xl p-4 cursor-pointer transition-all border ${
                    isActive ? mode.borderColor : 'border-transparent'
                  } ${mode.bg}`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${mode.iconBg}`}>
                      {mode.icon}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`text-base font-bold tracking-wide ${isActive ? mode.color : 'text-gray-200'}`}>
                          {mode.name}
                        </span>
                        <span className="text-[11px] font-medium px-2 py-0.5 rounded-sm bg-black/40 text-gray-300">
                          {getModeCost(mode)}
                        </span>
                      </div>
                      <p className="text-[#a0a0a0] text-xs leading-relaxed truncate">
                        {mode.slogan}
                      </p>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <button 
                        onClick={(e) => openSettings(e, mode.id)}
                        className="p-1.5 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                      >
                        <Settings2 className="w-5 h-5" />
                      </button>
                      
                      <div className="w-5 flex justify-center">
                        {isActive ? (
                          <CheckCircle2 className={`w-[22px] h-[22px] ${mode.color} fill-current bg-black rounded-full`} />
                        ) : (
                          <Circle className="w-[22px] h-[22px] text-white/30" />
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Premium Modes */}
        <section className="flex flex-col gap-4">
          <div className="relative inline-block self-start mb-1 px-1">
            <h2 className="text-white text-lg font-bold tracking-wider flex items-center gap-2">
              🌟 高级模型
            </h2>
          </div>

          <div className="flex flex-col gap-3">
            {premiumModes.map((mode) => {
              const isActive = activeMode === mode.id;
              return (
                <div 
                  key={mode.id}
                  onClick={() => setActiveMode(mode.id)}
                  className={`relative rounded-2xl p-4 cursor-pointer transition-all border ${
                    isActive ? mode.borderColor : 'border-transparent'
                  } ${mode.bg}`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`w-10 h-10 mt-1 rounded-full flex items-center justify-center shrink-0 ${mode.iconBg}`}>
                      {mode.icon}
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`text-base font-bold tracking-wide ${isActive ? mode.color : 'text-gray-200'}`}>
                          {mode.name}
                        </span>
                        <span className="text-[11px] font-medium px-2 py-0.5 rounded-sm bg-black/40 text-gray-300">
                          {getModeCost(mode)}
                        </span>
                      </div>
                      <p className="text-[#a0a0a0] text-[13px] leading-relaxed mb-2">
                        {mode.slogan}
                      </p>
                      {mode.tag && (
                        <div className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-md border text-[10px] font-semibold uppercase tracking-wider ${mode.tagColor}`}>
                          <Cpu className="w-3 h-3" />
                          {mode.tag}
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col items-center gap-4 shrink-0 pt-1">
                      <div className="w-5 flex justify-center">
                        {isActive ? (
                          <CheckCircle2 className={`w-[22px] h-[22px] ${mode.color} fill-current bg-black rounded-full`} />
                        ) : (
                          <Circle className="w-[22px] h-[22px] text-white/30" />
                        )}
                      </div>
                      <button 
                        onClick={(e) => openSettings(e, mode.id)}
                        className="p-1.5 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                      >
                        <Settings2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Bottom Sheet Backdrop */}
      {isSheetOpen && (
        <div 
          className="absolute inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity"
          onClick={closeSettings}
        />
      )}

      {/* Bottom Sheet Panel */}
      <div 
        className={`absolute bottom-0 left-0 right-0 z-50 bg-[#141414] rounded-t-3xl border-t border-white/10 flex flex-col transition-transform duration-300 ease-in-out transform ${
          isSheetOpen ? 'translate-y-0' : 'translate-y-full'
        }`}
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        {/* Pull indicator */}
        <div className="w-full flex justify-center pt-3 pb-2" onClick={closeSettings}>
          <div className="w-12 h-1.5 bg-white/20 rounded-full" />
        </div>

        {currentSettingsModeData && (() => {
          const isSheetPremium = premiumModes.some(m => m.id === currentSettingsModeData.id);
          const isSheetVipFree = isVip && !isSheetPremium;
          const extraCostLabel = isSheetVipFree ? '(免費)' : isSheetPremium ? '(+1💎)' : '(+1⚡/💎)';
          const sheetTotal = isSheetVipFree ? 0 : currentSettingsModeData.baseCost + memoryLevel + lengthLevel;
          const sheetCostDisplay = isSheetVipFree ? '0 (VIP免費)' : `${sheetTotal} ${currentSettingsModeData.costUnit}`;

          return (
          <div className="px-5 pb-8 flex flex-col gap-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-white text-lg font-bold flex items-center gap-2">
                <Settings2 className="w-5 h-5 text-gray-400" />
                {currentSettingsModeData.name}
                {isSheetVipFree && (
                  <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-[#fce53b]/20 text-[#fce53b] border border-[#fce53b]/40">VIP</span>
                )}
              </h3>
              <button onClick={closeSettings} className="p-1 rounded-full bg-white/10 text-gray-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Memory Capacity */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 text-gray-200 font-medium">
                <Brain className="w-4 h-4 text-[#d946ef]" />
                <span>记忆容量</span>
              </div>
              
              <div className="bg-[#222] p-1 rounded-xl relative h-11">
                <div 
                  className="absolute top-1 bottom-1 bg-[#3a3a3c] border border-white/5 shadow-md rounded-lg transition-all duration-300 ease-out"
                  style={{ 
                    width: 'calc((100% - 8px) / 2)', 
                    left: `calc(4px + ${memoryLevel} * (100% - 8px) / 2)` 
                  }}
                />
                
                <div className="relative z-10 flex h-full">
                  {['正常记忆容量', `2倍记忆容量 ${extraCostLabel}`].map((label, i) => (
                    <button
                      key={i}
                      onClick={() => setMemoryLevel(i)}
                      className={`flex-1 text-[13px] font-medium transition-colors ${
                        memoryLevel === i ? 'text-white' : 'text-gray-400 hover:text-gray-300'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Response Speed */}
            <div className="flex flex-col gap-3 mt-2">
              <div className="flex items-center gap-2 text-gray-200 font-medium">
                <Zap className="w-4 h-4 text-[#ffdd22]" />
                <span>回应速度</span>
              </div>
              
              <div className="bg-[#222] p-1 rounded-xl relative h-11">
                <div 
                  className="absolute top-1 bottom-1 bg-[#3a3a3c] border border-white/5 shadow-md rounded-lg transition-all duration-300 ease-out"
                  style={{ 
                    width: 'calc((100% - 8px) / 2)', 
                    left: `calc(4px + ${lengthLevel} * (100% - 8px) / 2)` 
                  }}
                />
                
                <div className="relative z-10 flex h-full">
                  {['正常速度', `2倍速度 ${extraCostLabel}`].map((label, i) => (
                    <button
                      key={i}
                      onClick={() => setLengthLevel(i)}
                      className={`flex-1 text-[13px] font-medium transition-colors ${
                        lengthLevel === i ? 'text-white' : 'text-gray-400 hover:text-gray-300'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Confirm Button */}
            <button 
              onClick={() => {
                setActiveMode(currentSettingsModeData.id);
                setModeSettings(prev => ({ 
                  ...prev, 
                  [currentSettingsModeData.id]: { memory: memoryLevel, length: lengthLevel } 
                }));
                closeSettings();
              }}
              className="mt-6 w-full py-3.5 rounded-xl bg-red-600 text-white font-bold text-[15px] shadow-[0_4px_15px_rgba(220,38,38,0.3)] hover:bg-red-500 transition-colors"
            >
              確認使用 ({sheetCostDisplay})
            </button>
          </div>
          );
        })()}
      </div>

    </div>
  );
}