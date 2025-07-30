import React from 'react';
import { useNotification } from '../contexts/NotificationContext';
import { Bell } from 'lucide-react';

export const NotificationBell = () => {
  const { unreadCount, setPanelOpen } = useNotification();
  return (
    <button
      aria-label="Notifications"
      className="relative p-2 rounded-full hover:bg-slate-100 focus:outline-none"
      onClick={() => setPanelOpen((v) => !v)}
    >
      <Bell className="h-6 w-6 text-slate-700" />
      {unreadCount > 0 && (
        <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs font-bold rounded-full px-1.5 py-0.5 min-w-[20px] text-center shadow">
          {unreadCount}
        </span>
      )}
    </button>
  );
}; 