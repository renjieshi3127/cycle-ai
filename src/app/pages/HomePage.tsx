import { TabBar } from '../components/TabBar';
import { CategoryTabs } from '../components/CategoryTabs';
import { ContentCard } from '../components/ContentCard';
import { BottomNav } from '../components/BottomNav';
import { Toaster, toast } from 'sonner';
import { ReportDrawer } from '../components/ReportDrawer';
import { DislikeFeedbackDrawer } from '../components/DislikeFeedbackDrawer';
import { useState } from 'react';

import imgSlaves from '@/assets/8910c8f77d11b0943e8ac4a36d42a3d1dd6ded8e.png';
import imgGeorgia from '@/assets/8807a86fa061e487905b3e49486a71c74076ae99.png';
import imgSilvie from '@/assets/11e9da7b89852d02a36380fb287b47268102df21.png';
import imgTheStreets from '@/assets/0bc7681bb388784041ec6feac1cf32e81171773d.png';
import imgMystic from '@/assets/01e4b98929489b84e2ab9de9ca6de1d99dd05f09.png';
import imgCityLife from '@/assets/3ed326448bdee7c5145d1eda46d89432354fac1a.png';

const contentData = [
  {
    id: '1',
    image: imgSlaves,
    title: 'Slaves',
    description: 'Two women stand chained on the auction block—one defiant, one resigned...',
    views: '54.4K',
    tags: ['OC', 'Redemption', 'Human', 'Meek', 'Timid'],
    hasVideo: false,
    creator: '@DarkNarrative'
  },
  {
    id: '2',
    image: imgGeorgia,
    title: 'Georgia',
    description: '"Georgia, your devoted wife of four years, slips into a revealing...',
    views: '52.4K',
    tags: ['OC', 'Real Person', 'Wife', 'Co-worker', 'Human'],
    hasVideo: false,
    creator: '@A_gobshite'
  },
  {
    id: '3',
    image: imgSilvie,
    title: 'Silvie',
    description: 'The merchant brought Silvie and knocked on my door...',
    views: '78.9K',
    tags: ['OC', 'Anime Style', 'Dark', 'Redemption', 'Western Fantasy'],
    hasVideo: true,
    creator: '@SilvieCreator'
  },
  {
    id: '4',
    image: imgTheStreets,
    title: 'The Streets',
    description: 'A young woman navigates the urban nightlife...',
    views: '0',
    tags: ['Urban', 'Contemporary', 'OC'],
    hasVideo: true,
    creator: '@StreetVibes'
  },
  {
    id: '5',
    image: imgMystic,
    title: 'Mystic',
    description: 'A mysterious figure emerges from the shadows...',
    views: '32.1K',
    tags: ['Fantasy', 'Magic', 'OC'],
    hasVideo: false,
    creator: '@MysticArts'
  },
  {
    id: '6',
    image: imgCityLife,
    title: 'City Life',
    description: 'Living in the fast lane of a modern metropolis...',
    views: '45.6K',
    tags: ['Modern', 'Lifestyle', 'OC'],
    hasVideo: true,
    creator: '@CityLens'
  }
];

export function HomePage() {
  const [isDislikeFeedbackOpen, setIsDislikeFeedbackOpen] = useState(false);
  const [activeFeedbackId, setActiveFeedbackId] = useState<string | null>(null);
  const [hiddenItems, setHiddenItems] = useState<string[]>([]);
  const [isReportOpen, setIsReportOpen] = useState(false);
  const [activeReportId, setActiveReportId] = useState<string | null>(null);

  const activeCard = activeFeedbackId
    ? contentData.find((c) => c.id === activeFeedbackId)
    : null;

  const handleDislike = (id: string) => {
    setActiveFeedbackId(id);
    setIsDislikeFeedbackOpen(true);
  };

  const handleDislikeFeedbackConfirm = (options: { blockCreator: boolean; blockedTags: string[] }) => {
    if (activeFeedbackId) {
      // 将角色添加到隐藏列表
      setHiddenItems(prev => [...prev, activeFeedbackId]);
    }

    setIsDislikeFeedbackOpen(false);
    setActiveFeedbackId(null);

    toast.success('Thanks! We will optimize your feed.', {
      style: {
        background: '#000',
        color: '#fff',
        border: 'none',
      },
      duration: 2000
    });
  };

  const handleTabClick = () => {
    // 点击 tab 恢复所有角色
    setHiddenItems([]);
  };

  const handleReport = (id: string) => {
    setActiveReportId(id);
    setIsReportOpen(true);
  };

  const handleReportSubmit = (reason: string, description: string) => {
    setIsReportOpen(false);
    setActiveReportId(null);
    
    toast.success('Report submitted. Thank you for keeping our community safe.', {
      style: {
        background: '#000',
        color: '#fff',
        border: 'none',
      },
      duration: 3000
    });
  };

  return (
    <div className="h-screen bg-black flex flex-col max-w-screen-sm mx-auto overflow-hidden">
      <Toaster position="bottom-center" offset="140px" theme="dark" />
      
      {/* 标签切换栏 */}
      <TabBar onClick={handleTabClick} />
      
      {/* 分类标签 */}
      <CategoryTabs />
      
      {/* 内容区域 */}
      <div className="flex-1 overflow-y-auto pb-20 px-2 scrollbar-hide">
        <div className="grid grid-cols-2 gap-2 py-2">
          {contentData
            .filter(content => !hiddenItems.includes(content.id))
            .map((content) => {
            const { creator, ...cardProps } = content;
            return (
              <ContentCard 
                key={content.id} 
                {...cardProps} 
                onDislike={() => handleDislike(content.id)}
                onReport={() => handleReport(content.id)}
              />
            );
          })}
        </div>
      </div>
      
      {/* 底部导航 */}
      <BottomNav />

      {/* Dislike 详细反馈抽屉 */}
      <DislikeFeedbackDrawer
        open={isDislikeFeedbackOpen}
        onOpenChange={setIsDislikeFeedbackOpen}
        onConfirm={handleDislikeFeedbackConfirm}
        creatorName={activeCard?.creator}
        tags={activeCard?.tags}
      />

      {/* 举报抽屉 */}
      <ReportDrawer 
        open={isReportOpen} 
        onOpenChange={setIsReportOpen}
        onSubmit={handleReportSubmit}
      />
    </div>
  );
}