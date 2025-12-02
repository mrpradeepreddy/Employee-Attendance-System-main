import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import {
  CalendarDays,
  ClipboardList,
  LayoutDashboard,
  Settings,
  Users,
  BarChart3,
} from 'lucide-react';

const Sidebar = () => {
  const { user } = useSelector((state) => state.auth);
  const isManager = user?.role === 'manager';

  const managerItems = [
    { label: 'Dashboard', to: '/manager/dashboard', icon: LayoutDashboard },
    { label: 'Attendance', to: '/manager/attendance', icon: ClipboardList },
    { label: 'Calendar', to: '/manager/calendar', icon: CalendarDays },
    { label: 'Team Summary', to: '/manager/summary', icon: Users },
    { label: 'Reports', to: '/manager/reports', icon: BarChart3 },
    { label: 'Settings', to: '/settings', icon: Settings },
  ];

  const employeeItems = [
    { label: 'Dashboard', to: '/employee/dashboard', icon: LayoutDashboard },
    { label: 'Attendance', to: '/employee/attendance', icon: ClipboardList },
    { label: 'History', to: '/employee/history', icon: CalendarDays },
    { label: 'Profile', to: '/employee/profile', icon: Users },
  ];

  const navItems = isManager ? managerItems : employeeItems;

  return (
    <aside className="hidden lg:flex lg:flex-col h-screen w-72 bg-white dark:bg-brand-dark border-r border-slate-100 dark:border-slate-800 shadow-lg shadow-slate-200/30 dark:shadow-black/20">
      <div className="px-6 py-8 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2 text-2xl font-semibold text-brand-primary dark:text-white">
          <span className="inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-brand-primary/10 text-brand-primary">
            <LayoutDashboard className="w-5 h-5" />
          </span>
          PulseTrack
        </div>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Employee Attendance Suite</p>
      </div>

      <nav className="flex-1 overflow-y-auto px-4 py-6 space-y-2 scrollbar-hide">
        {navItems.map(({ label, to, icon: Icon }) => (
          <NavLink
            key={label}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-medium transition-all ${
                isActive
                  ? 'bg-brand-primary text-white shadow-card'
                  : 'text-slate-500 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60'
              }`
            }
          >
            <Icon className="w-5 h-5" />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="px-6 py-6 border-t border-slate-100 dark:border-slate-800">
        <div className="rounded-2xl bg-slate-50 dark:bg-slate-800/50 p-4">
          <p className="text-sm text-slate-500 dark:text-slate-400">Need help?</p>
          <p className="text-base font-semibold text-slate-900 dark:text-white">Support Center</p>
          <button className="mt-3 w-full rounded-xl bg-brand-primary text-white py-2 text-sm font-medium hover:bg-brand-primary/90 transition">
            Contact Us
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;


