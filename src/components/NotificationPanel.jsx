import React, { useEffect } from 'react';
import { useNotification } from '../contexts/NotificationContext';
import { markNotificationAsRead, markAllNotificationsAsRead, fetchUnreadCount } from '../services/apiClient';
import { useNavigate } from 'react-router-dom';
import { X } from 'lucide-react';

export const NotificationPanel = () => {
  const {
    isPanelOpen,
    setPanelOpen,
    notifications,
    setNotifications,
    unreadCount,
    setUnreadCount,
    refreshNotifications,
  } = useNotification();
  const navigate = useNavigate();

  useEffect(() => {
    if (isPanelOpen) refreshNotifications();
  }, [isPanelOpen, refreshNotifications]);

  const handleNotificationClick = async (n) => {
    if (!n.isRead) {
      await markNotificationAsRead(n.id);
      setNotifications((prev) => prev.map((item) => item.id === n.id ? { ...item, isRead: true } : item));
      const count = await fetchUnreadCount();
      setUnreadCount(count);
    }
    setPanelOpen(false);
    navigate(`/tasks/${n.taskId}`);
  };

  const handleMarkAllAsRead = async () => {
    await markAllNotificationsAsRead();
    setNotifications((prev) => prev.map((item) => ({ ...item, isRead: true })));
    setUnreadCount(0);
  };

  if (!isPanelOpen) return null;

  return (
    <div className="absolute right-0 mt-2 w-96 bg-white shadow-lg rounded-xl z-50 border border-slate-200 animate-fade-in">
      <div className="flex items-center justify-between px-4 py-2 border-b">
        <span className="font-semibold text-lg">Notifications</span>
        <button onClick={() => setPanelOpen(false)} aria-label="Close" className="p-1 rounded hover:bg-slate-100"><X className="h-5 w-5" /></button>
      </div>
      <div className="max-h-96 overflow-y-auto">
        {notifications.length === 0 ? (
          <div className="text-center text-slate-500 py-8">No notifications yet.</div>
        ) : (
          notifications.map((n) => {
            const unread = n.isRead === false || n.read === false;
            return (
              <div
                key={n.id}
                className={`flex items-start gap-2 px-4 py-3 cursor-pointer hover:bg-slate-50 ${unread ? 'bg-blue-50' : ''}`}
                onClick={() => handleNotificationClick(n)}
              >
                {unread && <span className="mt-2 w-2 h-2 bg-blue-600 rounded-full" />}
                <div className="flex-1">
                  <div className="text-sm">
                    <b>{n.actorName}</b> {n.message} <b>'{n.taskName}'</b>
                  </div>
                  <div className="text-xs text-slate-400 mt-1">{formatRelativeTime(n.createdAt)}</div>
                </div>
              </div>
            );
          })
        )}
      </div>
      <div className="px-4 py-2 border-t flex justify-end">
        <button
          className="text-blue-600 hover:underline text-sm disabled:text-slate-400"
          onClick={handleMarkAllAsRead}
          disabled={unreadCount === 0}
        >
          Mark all as read
        </button>
      </div>
    </div>
  );
};

function formatRelativeTime(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const diff = Math.floor((now - date) / 1000);
  if (diff < 60) return `${diff} seconds ago`;
  if (diff < 3600) return `${Math.floor(diff / 60)} minutes ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)} hours ago`;
  return date.toLocaleDateString();
} 