import { createSlice } from '@reduxjs/toolkit';

const initialState = { notifications: [], unreadCount: 0 };

const notificationSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    addNotification: (state, action) => {
      state.notifications.unshift({ ...action.payload, id: Date.now(), read: false, time: new Date().toISOString() });
      state.unreadCount += 1;
    },
    markAllRead: (state) => {
      state.notifications.forEach(n => n.read = true);
      state.unreadCount = 0;
    },
    markRead: (state, action) => {
      const n = state.notifications.find(n => n.id === action.payload);
      if (n && !n.read) { n.read = true; state.unreadCount = Math.max(0, state.unreadCount - 1); }
    },
    clearAll: (state) => { state.notifications = []; state.unreadCount = 0; },
  },
});

export const { addNotification, markAllRead, markRead, clearAll } = notificationSlice.actions;
export default notificationSlice.reducer;
