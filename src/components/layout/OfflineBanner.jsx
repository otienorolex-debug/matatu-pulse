import { useEffect, useState } from 'react';

export default function OfflineBanner() {
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    const updateStatus = () => setIsOnline(navigator.onLine);

    updateStatus();
    window.addEventListener('online', updateStatus);
    window.addEventListener('offline', updateStatus);
    return () => {
      window.removeEventListener('online', updateStatus);
      window.removeEventListener('offline', updateStatus);
    };
  }, []);

  if (isOnline) return null;

  return (
    <div
      role="status"
      style={{
        position: 'absolute',
        zIndex: 1200,
        top: 12,
        left: 12,
        right: 12,
        padding: '10px 14px',
        borderRadius: 10,
        background: '#7A341A',
        color: '#FFF7ED',
        textAlign: 'center',
      }}
    >
      You are offline. Live updates may be unavailable.
    </div>
  );
}
