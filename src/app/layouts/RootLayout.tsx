import { Outlet } from 'react-router';
import { VipProvider } from '../components/VipContext';

export function RootLayout() {
  return (
    <VipProvider>
      <Outlet />
    </VipProvider>
  );
}
