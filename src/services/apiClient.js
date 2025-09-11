import axios from 'axios';

// Create an Axios instance
const apiClient = axios.create({
  baseURL: 'https://192.168.14.204:8085',
  //baseURL: 'http://localhost:8085',
  
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json', // Added Accept header
  },
});

// Request Interceptor: Add JWT to Authorization header
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('jwtToken'); // Retrieve stored token
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
      console.log("ytrertyui ",token)
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor: Handle 401 Unauthorized and other errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle 401 Unauthorized errors (e.g., token expired, invalid token)
    if (error.response && error.response.status === 401) {
      console.error('Unauthorized access. Token expired or invalid.');
      // Clear stored user data (logout)
      localStorage.removeItem('jwtToken');
      localStorage.removeItem('user');
      // Update your global authentication state to logged out
      // Example: dispatch(logoutUser());
      // Redirect to login page
      window.location.href = '/login';
    }
    // Handle 403 Forbidden errors (permission denied)
    if (error.response && error.response.status === 403) {
        console.error('Forbidden: You do not have permission to perform this action.');
        // Display a user-friendly message on the UI
      //  alert("Permission Denied: You are not authorized to perform this action.");
    }
    // Re-throw the error so specific components can handle it
    return Promise.reject(error);
  }
);

// Notification API
export const fetchUnreadCount = () => apiClient.get('/api/notifications/unread-count').then(res => res.data.unreadCount);
export const fetchNotifications = () =>
  apiClient.get('/api/notifications').then(res =>
    res.data.map(n => ({ ...n, isRead: n.read }))
  );
export const markNotificationAsRead = (id) => apiClient.post(`/api/notifications/${id}/read`);
export const markAllNotificationsAsRead = () => apiClient.post('/api/notifications/read-all');

export default apiClient;

