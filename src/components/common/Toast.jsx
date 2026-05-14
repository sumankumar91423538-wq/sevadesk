import { Toaster as HotToaster } from 'react-hot-toast';
import { useDarkMode } from '../../hooks/useDarkMode';

export default function Toaster() {
  const { isDark } = useDarkMode();

  return (
    <HotToaster
      position="top-right"
      toastOptions={{
        className: '',
        style: {
          background: isDark ? '#1E293B' : '#FFFFFF',
          color: isDark ? '#F8FAFC' : '#0F172A',
          border: `1px solid ${isDark ? '#334155' : '#E2E8F0'}`,
        },
        success: {
          iconTheme: {
            primary: '#16A34A',
            secondary: isDark ? '#1E293B' : '#FFFFFF',
          },
        },
        error: {
          iconTheme: {
            primary: '#DC2626',
            secondary: isDark ? '#1E293B' : '#FFFFFF',
          },
        },
      }}
    />
  );
}
