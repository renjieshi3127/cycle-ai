import { Bell } from 'lucide-react';
import { useNavigate } from 'react-router';
import { BottomNav } from '../components/BottomNav';

// Import local images from HomePage feed
import imgSlaves from '@/assets/8910c8f77d11b0943e8ac4a36d42a3d1dd6ded8e.png';
import imgGeorgia from '@/assets/8807a86fa061e487905b3e49486a71c74076ae99.png';
import imgSilvie from '@/assets/11e9da7b89852d02a36380fb287b47268102df21.png';
import imgTheStreets from '@/assets/0bc7681bb388784041ec6feac1cf32e81171773d.png';
import imgMystic from '@/assets/01e4b98929489b84e2ab9de9ca6de1d99dd05f09.png';
import imgCityLife from '@/assets/3ed326448bdee7c5145d1eda46d89432354fac1a.png';

interface ChatItem {
  id: string;
  name: string;
  level: string;
  levelColor: 'blue' | 'red' | 'cyan';
  message: string;
  avatar: string;
}

const CHATS: ChatItem[] = [
  {
    id: '1',
    name: '加藤紗月',
    level: '2',
    levelColor: 'blue',
    message: '抬起頭，眼中閃爍著淚光 我真的不會再偷了... 聲...',
    avatar: imgSlaves
  },
  {
    id: '2',
    name: '亚丝娜',
    level: '5',
    levelColor: 'red',
    message: '亞絲娜微微一怔，隨即輕笑出聲，琥珀色眼睛彎...',
    avatar: imgGeorgia
  },
  {
    id: '3',
    name: '朝比奈（NTR）',
    level: '1',
    levelColor: 'cyan',
    message: '她突然停下抽泣，表情從委屈轉為驚恐，整個人...',
    avatar: imgSilvie
  },
  {
    id: '4',
    name: '瑪莎一一妻子',
    level: '1',
    levelColor: 'cyan',
    message: "Martha's fingers freeze against the plate, h...",
    avatar: imgTheStreets
  },
  {
    id: '5',
    name: '貝亞',
    level: '1',
    levelColor: 'cyan',
    message: '貝亞從書包裡掏出一個透明的小盒子，裡面是一...',
    avatar: imgMystic
  },
  {
    id: '6',
    name: '凜',
    level: '1',
    levelColor: 'cyan',
    message: '聽到你的話，凜驚訝地抬起頭，黃色的眼睛裡充...',
    avatar: imgCityLife
  },
  {
    id: '7',
    name: '娜雅',
    level: '1',
    levelColor: 'cyan',
    message: '娜雅微抬起下巴，一雙漂亮的眼睛...',
    avatar: imgSlaves
  }
];

function LevelBadge({ level, color }: { level: string; color: 'blue' | 'red' | 'cyan' }) {
  const styles = {
    blue: {
      border: 'border-blue-500',
      text: 'text-white',
      bg: 'bg-blue-600',
      tagBg: 'bg-blue-900',
      outline: 'ring-blue-500'
    },
    red: {
      border: 'border-red-500',
      text: 'text-white',
      bg: 'bg-red-600',
      tagBg: 'bg-red-900',
      outline: 'ring-red-500'
    },
    cyan: {
      border: 'border-teal-400',
      text: 'text-white',
      bg: 'bg-teal-500',
      tagBg: 'bg-teal-900',
      outline: 'ring-teal-400'
    }
  };

  const theme = styles[color];

  return (
    <div className={`relative flex items-center justify-center h-[18px] min-w-[36px] mr-1`}>
      {/* Skewed background tag */}
      <div className={`absolute inset-0 skew-x-[-12deg] border-[1.5px] ${theme.border} ${theme.tagBg} rounded-[2px]`} />
      {/* Level text */}
      <span className={`relative z-10 px-1.5 text-[11px] font-bold ${theme.text} tracking-wider`}>
        LV{level}
      </span>
    </div>
  );
}

export function ChatPage() {
  const navigate = useNavigate();

  return (
    <div className="h-screen bg-[#090909] flex flex-col max-w-screen-sm mx-auto overflow-hidden font-sans">
      {/* Top Header Area with red dotted pattern */}
      <div className="relative pt-14 pb-4 px-5">
        <div 
          className="absolute inset-0 pointer-events-none opacity-60"
          style={{
            backgroundImage: 'radial-gradient(circle, #e60023 2px, transparent 2.5px)',
            backgroundSize: '16px 16px',
            maskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0) 100%)'
          }}
        />
        
        <div className="relative z-10">
          <div className="relative inline-block">
            <h1 className="text-white text-[34px] font-bold tracking-widest leading-none">
              訊息
            </h1>
            {/* Red brush stroke */}
            <svg 
              className="absolute -bottom-[2px] left-[-5%] w-[110%] h-[16px] text-[#ff1133] z-[-1]" 
              viewBox="0 0 100 20" 
              preserveAspectRatio="none"
              fill="currentColor"
            >
              <path d="M0,12 C15,8 40,6 100,8 L100,18 C60,15 25,18 0,20 Z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto pb-[90px] pt-2">
        {/* Official Notice */}
        <div className="flex items-center gap-4 px-5 py-4 hover:bg-white/5 transition-colors cursor-pointer">
          <div className="w-[60px] h-[60px] rounded-2xl bg-[#ff3366] flex items-center justify-center shrink-0 shadow-sm relative overflow-hidden">
            {/* Dots background for icon */}
            <div 
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: 'radial-gradient(circle, #fff 1.5px, transparent 1.5px)',
                backgroundSize: '8px 8px',
              }}
            />
            <Bell className="w-8 h-8 text-white relative z-10" strokeWidth={1.5} />
          </div>
          <div className="flex-1">
            <span className="text-[17px] font-medium text-[#f5f5f5]">官方通知</span>
          </div>
        </div>

        {/* User Chats */}
        {CHATS.map((chat) => (
          <div 
            key={chat.id} 
            className="flex items-center gap-4 px-5 py-3 hover:bg-white/5 transition-colors cursor-pointer"
            onClick={() => navigate(`/chat/${chat.id}`)}
          >
            <div className="w-[60px] h-[60px] rounded-[14px] overflow-hidden shrink-0">
              <img 
                src={chat.avatar} 
                alt={chat.name} 
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="flex-1 min-w-0 flex flex-col justify-center h-full gap-1.5">
              <div className="flex items-center gap-2">
                <LevelBadge level={chat.level} color={chat.levelColor} />
                <span className="text-[17px] font-semibold text-[#f5f5f5] truncate tracking-wide">
                  {chat.name}
                </span>
              </div>
              <p className="text-[14px] text-[#7a7a7a] truncate">
                {chat.message}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Navigation */}
      <BottomNav />
    </div>
  );
}
