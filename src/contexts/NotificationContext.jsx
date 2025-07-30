import React, { createContext, useContext, useState, useCallback, useEffect, useRef } from 'react';
//import { fetchUnreadCount, fetchNotifications } from '../services/apiClient';
import { useAuth } from './AuthContext';

const NotificationContext = createContext(null);

export const NotificationProvider = ({ children }) => {
  const [unreadCount, setUnreadCount] = useState(0);
  const [notifications, setNotifications] = useState([]);
  const [isPanelOpen, setPanelOpen] = useState(false);
  const { user } = useAuth();
  const pollingRef = useRef();

  // Fetch unread count
  const refreshUnreadCount = useCallback(async () => {
    try {
      const count = await fetchUnreadCount();
      setUnreadCount(count);
    } catch {}
  }, []);

  // Fetch notifications
  const refreshNotifications = useCallback(async () => {
    try {
      const list = await fetchNotifications();
      setNotifications(list);
    } catch {}
  }, []);

  // Polling logic
  useEffect(() => {
    if (!user) return;
    refreshUnreadCount();
    pollingRef.current = setInterval(refreshUnreadCount, 30000);
    return () => clearInterval(pollingRef.current);
  }, [user, refreshUnreadCount]);

  return (
    <NotificationContext.Provider value={{
      unreadCount, setUnreadCount, notifications, setNotifications, isPanelOpen, setPanelOpen, refreshUnreadCount, refreshNotifications
    }}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotification = () => useContext(NotificationContext); 