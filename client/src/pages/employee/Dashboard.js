import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { CalendarDays, CheckCircle, Clock, Timer, TrendingUp, XCircle } from 'lucide-react';
import { getEmployeeDashboard } from '../../store/slices/dashboardSlice';
import { getTodayAttendance } from '../../store/slices/attendanceSlice';
import AnalyticsCard from '../../components/cards/AnalyticsCard';
import StatusBadge from '../../components/ui/StatusBadge';
import Card from '../../components/ui/Card';
import WeeklyAttendanceChart from '../../components/charts/WeeklyAttendanceChart';

const EmployeeDashboard = () => {
  const dispatch = useDispatch();
  const { employeeData, loading, error } = useSelector((state) => state.dashboard);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(getEmployeeDashboard());
    dispatch(getTodayAttendance());
  }, [dispatch]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full py-24 text-slate-500 dark:text-slate-300">
        Loading your dashboard...
      </div>
    );
  }

  if (error) {
    return (
      <Card className="max-w-2xl mx-auto text-center mt-8">
        <h2 className="text-xl font-semibold text-rose-500 mb-2">Error Loading Dashboard</h2>
        <p className="text-slate-500">{error}</p>
        <button
          onClick={() => {
            dispatch(getEmployeeDashboard());
            dispatch(getTodayAttendance());
          }}
          className="mt-6 rounded-2xl bg-brand-primary text-white px-6 py-3 font-semibold"
        >
          Retry
        </button>
      </Card>
    );
  }

  if (!employeeData) {
    return (
      <div className="flex items-center justify-center h-full py-24 text-slate-500 dark:text-slate-300">
        No dashboard data available yet.
      </div>
    );
  }

  const today = employeeData.today || {
    status: 'absent',
    checkInTime: null,
    checkOutTime: null,
  };
  const monthly = employeeData.monthly || {
    present: 0,
    absent: 0,
    late: 0,
    totalHours: 0,
  };
  const last7Days = employeeData.last7Days || [];

  const cards = [
    {
      icon: CheckCircle,
      label: "Today's Status",
      value: (today.status || 'absent').toUpperCase(),
      badge: (
        <StatusBadge
          status={
            today.status === 'present' || today.status === 'half-day'
              ? 'present'
              : today.status === 'late'
              ? 'late'
              : 'absent'
          }
        >
          {today.status === 'present'
            ? 'Great job!'
            : today.status === 'late'
            ? 'You were late'
            : today.status === 'half-day'
            ? 'Half day'
            : 'Absent today'}
        </StatusBadge>
      ),
    },
    {
      icon: CalendarDays,
      label: 'Present this Month',
      value: monthly.present || 0,
      badge: <StatusBadge status="present">Days marked present</StatusBadge>,
    },
    {
      icon: XCircle,
      label: 'Absent this Month',
      value: monthly.absent || 0,
      badge: <StatusBadge status="absent">Days absent</StatusBadge>,
    },
    {
      icon: Clock,
      label: 'Late Days',
      value: monthly.late || 0,
      badge: <StatusBadge status="late">Late arrivals</StatusBadge>,
    },
    {
      icon: Timer,
      label: 'Total Hours',
      value: `${(monthly.totalHours || 0).toFixed(1)}h`,
      badge: <StatusBadge status="neutral">This month</StatusBadge>,
    },
  ];

  // Build a simple weekly dataset for the reusable chart component
  const weeklyData = last7Days
    .slice()
    .reverse()
    .map((day) => ({
      date: format(new Date(day.date), 'EEE'),
      present:
        day.status === 'present' || day.status === 'late' || day.status === 'half-day' ? 1 : 0,
      absent: day.status === 'absent' ? 1 : 0,
    }));

  return (
    <section className="space-y-8">
      <div className="flex flex-col gap-1">
        <motion.h1
          className="text-3xl font-semibold text-slate-900 dark:text-white"
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Welcome back, {user?.name || 'Employee'} 👋
        </motion.h1>
        <p className="text-slate-500 dark:text-slate-400">
          Here’s a quick overview of your attendance and working hours.
        </p>
      </div>

      {/* Top analytics cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-5">
        {cards.map((card, idx) => (
          <AnalyticsCard key={card.label} delay={idx * 0.05} {...card} />
        ))}
      </div>

      {/* Charts + last 7 days table */}
      <div className="grid grid-cols-12 gap-6">
        <WeeklyAttendanceChart data={weeklyData} />
        <Card className="col-span-12 lg:col-span-5" delay={0.2}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                Today&apos;s Timeline
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Check-in and check-out times for today
              </p>
            </div>
          </div>
          <div className="space-y-3 text-sm text-slate-600 dark:text-slate-200">
            <p>
              <span className="font-semibold">Status:</span> {(today.status || 'absent').toUpperCase()}
            </p>
            <p>
              <span className="font-semibold">Check-in:</span>{' '}
              {today.checkInTime ? format(new Date(today.checkInTime), 'hh:mm a') : '—'}
            </p>
            <p>
              <span className="font-semibold">Check-out:</span>{' '}
              {today.checkOutTime ? format(new Date(today.checkOutTime), 'hh:mm a') : '—'}
            </p>
          </div>
        </Card>
      </div>

      <Card delay={0.25}>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
              Last 7 Days Detail
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Daily breakdown of your recent attendance activity
            </p>
          </div>
        </div>
        <div className="overflow-x-auto scrollbar-hide">
          <table className="min-w-full divide-y divide-slate-100 dark:divide-slate-800 text-sm">
            <thead>
              <tr className="text-xs uppercase text-slate-500 dark:text-slate-400">
                <th className="py-3 text-left">Date</th>
                <th className="py-3 text-left">Status</th>
                <th className="py-3 text-left">Check In</th>
                <th className="py-3 text-left">Check Out</th>
                <th className="py-3 text-left">Hours</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {last7Days.length > 0 ? (
                last7Days.map((day, index) => (
                  <tr
                    key={index}
                    className="hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors"
                  >
                    <td className="py-3 font-medium text-slate-800 dark:text-slate-100">
                      <div className="flex items-center gap-2">
                        <CalendarDays className="w-4 h-4 text-slate-400" />
                        {format(new Date(day.date), 'MMM dd, yyyy')}
                      </div>
                    </td>
                    <td className="py-3">
                      <StatusBadge
                        status={
                          day.status === 'present' || day.status === 'half-day'
                            ? 'present'
                            : day.status === 'late'
                            ? 'late'
                            : 'absent'
                        }
                      >
                        {day.status}
                      </StatusBadge>
                    </td>
                    <td className="py-3 text-slate-500 dark:text-slate-300">
                      {day.checkInTime ? format(new Date(day.checkInTime), 'HH:mm') : '—'}
                    </td>
                    <td className="py-3 text-slate-500 dark:text-slate-300">
                      {day.checkOutTime ? format(new Date(day.checkOutTime), 'HH:mm') : '—'}
                    </td>
                    <td className="py-3 font-semibold text-slate-700 dark:text-slate-100">
                      {day.totalHours ? `${parseFloat(day.totalHours).toFixed(1)}h` : '—'}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="5"
                    className="py-8 text-center text-slate-400 dark:text-slate-500 text-sm"
                  >
                    No attendance records for the last 7 days.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </section>
  );
};

export default EmployeeDashboard;
