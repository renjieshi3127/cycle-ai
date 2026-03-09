import { createContext, useContext, useState, type ReactNode } from 'react';

interface VipContextType {
  isVip: boolean;
  toggleVip: () => void;
}

const VipContext = createContext<VipContextType>({ isVip: false, toggleVip: () => {} });

export function VipProvider({ children }: { children: ReactNode }) {
  const [isVip, setIsVip] = useState(() => {
    try {
      const stored = localStorage.getItem('isVip');
      return stored ? JSON.parse(stored) : false;
    } catch {
      return false;
    }
  });

  const toggleVip = () => {
    setIsVip((prev: boolean) => {
      const next = !prev;
      try {
        localStorage.setItem('isVip', JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  return (
    <VipContext.Provider value={{ isVip, toggleVip }}>
      {children}
    </VipContext.Provider>
  );
}

export function useVip() {
  return useContext(VipContext);
}
