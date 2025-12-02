import { Bell, LogOut, Search } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import ThemeToggle from '../ui/ThemeToggle';
import { logout } from '../../store/slices/authSlice';

const Topbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const [showNotifications, setShowNotifications] = useState(false);
  const notificationRef = useRef(null);

  const notifications = []; // hook into real notifications API later

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  const toggleNotifications = () => {
    setShowNotifications((prev) => !prev);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-30 w-full backdrop-blur bg-white/70 dark:bg-brand-dark/80 border-b border-slate-100 dark:border-slate-800 px-4 lg:px-8 py-4 flex items-center justify-between">
      <div className="hidden md:flex items-center gap-3 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl px-4 py-2 w-full max-w-md shadow-sm">
        <Search className="w-4 h-4 text-slate-400" />
        <input
          className="flex-1 bg-transparent outline-none text-sm text-slate-600 dark:text-slate-200 placeholder:text-slate-400"
          placeholder="Search employees, attendance..."
        />
      </div>

      <div className="flex-1 flex items-center justify-end gap-3">
        <ThemeToggle />
        <div className="relative" ref={notificationRef}>
          <button
            type="button"
            onClick={toggleNotifications}
            className="relative w-11 h-11 inline-flex items-center justify-center rounded-2xl border border-slate-100 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-500 hover:text-brand-primary"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-rose-500 rounded-full" />
          </button>
          {showNotifications && (
            <div className="absolute right-0 mt-3 w-72 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-700 shadow-xl p-3 text-sm">
              <div className="flex items-center justify-between mb-2">
                <span className="font-semibold text-slate-700 dark:text-slate-100">
                  Notifications
                </span>
                <button
                  type="button"
                  onClick={() => setShowNotifications(false)}
                  className="text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                >
                  Close
                </button>
              </div>
              {notifications.length === 0 ? (
                <p className="text-slate-500 dark:text-slate-400">
                  You&apos;re all caught up. No new alerts.
                </p>
              ) : (
                <ul className="space-y-2 max-h-64 overflow-y-auto">
                  {notifications.map((item) => (
                    <li key={item.id} className="text-slate-600 dark:text-slate-200">
                      {item.text}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
        <div className="hidden sm:flex items-center gap-3 rounded-2xl border border-slate-100 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2 shadow-sm">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-brand-primary/20 to-violet-500/20 flex items-center justify-center text-lg font-semibold text-brand-primary">
            {user?.name?.[0]?.toUpperCase() || 'U'}
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-100">{user?.name}</p>
            <p className="text-xs text-slate-400 dark:text-slate-500">{user?.role}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-1 rounded-2xl border border-slate-200 dark:border-slate-700 px-3 py-2 text-xs font-semibold text-slate-600 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>
    </header>
  );
};

export default Topbar;


