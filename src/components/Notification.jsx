import { useSelector, useDispatch } from 'react-redux';
import { Bell, X, CheckCheck } from 'lucide-react';
import { useState } from 'react';
import { markAllRead, markRead } from '../redux/slices/notificationSlice';

export default function Notification() {
  const [open, setOpen] = useState(false);
  const { notifications, unreadCount } = useSelector(s => s.notifications);
  const dispatch = useDispatch();

  return (
    <div className="relative">
      <button onClick={() => setOpen(!open)} className="relative p-2 rounded-lg transition-all"
        style={{ color: 'var(--text-secondary)' }}>
        <Bell size={18} />
        {unreadCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full text-white flex items-center justify-center"
            style={{ background: 'var(--danger)', fontSize: '10px', fontWeight: 700 }}>
            {unreadCount > 9 ? '9+' : unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 top-10 w-80 rounded-xl border shadow-2xl z-50 animate-fade-in"
          style={{ background: 'var(--bg-card)', borderColor: 'var(--border)' }}>
          <div className="flex items-center justify-between p-4 border-b" style={{ borderColor: 'var(--border)' }}>
            <h3 className="font-bold text-sm">Notifications</h3>
            <div className="flex items-center gap-2">
              {unreadCount > 0 && (
                <button onClick={() => dispatch(markAllRead())} className="text-xs flex items-center gap-1"
                  style={{ color: 'var(--brand-light)' }}>
                  <CheckCheck size={12} /> Mark all read
                </button>
              )}
              <button onClick={() => setOpen(false)} style={{ color: 'var(--text-muted)' }}>
                <X size={14} />
              </button>
            </div>
          </div>
          <div className="max-h-64 overflow-y-auto">
            {notifications.length === 0 ? (
              <p className="p-6 text-center text-sm" style={{ color: 'var(--text-muted)' }}>No notifications yet</p>
            ) : (
              notifications.map(n => (
                <div key={n.id} onClick={() => dispatch(markRead(n.id))}
                  className="p-3 border-b cursor-pointer transition-all hover:bg-opacity-50"
                  style={{ borderColor: 'var(--border)', background: n.read ? 'transparent' : 'rgba(76,110,245,0.05)' }}>
                  <div className="flex items-start gap-2">
                    {!n.read && <div className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0" style={{ background: 'var(--brand)' }} />}
                    <div className={n.read ? 'ml-4' : ''}>
                      <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{n.title}</p>
                      <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>{n.message}</p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
