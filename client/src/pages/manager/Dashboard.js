import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { Activity, Clock, UserCheck, Users, XCircle } from 'lucide-react';
import { getManagerDashboard } from '../../store/slices/dashboardSlice';
import AnalyticsCard from '../../components/cards/AnalyticsCard';
import StatusBadge from '../../components/ui/StatusBadge';
import Card from '../../components/ui/Card';
import WeeklyAttendanceChart from '../../components/charts/WeeklyAttendanceChart';
import MonthlyTrendChart from '../../components/charts/MonthlyTrendChart';
import LeaveSummaryChart from '../../components/charts/LeaveSummaryChart';

const emptyData = {
  totalEmployees: 0,
  today: { present: 0, absent: 0, late: 0 },
  weeklyAttendance: [],
  departmentStats: [],
  absentEmployees: [],
  isNonWorkingDay: false,
};

const ManagerDashboard = () => {
  const dispatch = useDispatch();
  const { managerData = emptyData, loading, error } = useSelector((state) => state.dashboard);

  useEffect(() => {
    dispatch(getManagerDashboard());
  }, [dispatch]);

  const data = managerData || emptyData;
  const today = data.today || emptyData.today;
  const totalEmployees = data.totalEmployees || 0;
  const attendanceRate =
    totalEmployees > 0 ? Number(((today.present / totalEmployees) * 100).toFixed(1)) : 0;

  const weeklyData = (data.weeklyAttendance || []).map((item, index) => ({
    date: new Date(item.date).toLocaleDateString('en-US', { weekday: 'short' }),
    present: item.present,
    absent: item.absent,
    index,
  }));

  const monthlyTrend = weeklyData.map((item, index) => ({
    month: `W${index + 1}`,
    attendance: item.present,
    goal: totalEmployees,
  }));

  const leaveSummary = [
    { label: 'Present', value: today.present || 0 },
    { label: 'Late', value: today.late || 0 },
    { label: 'Absent', value: today.absent || 0 },
  ];

  const cards = [
    {
      icon: Users,
      label: 'Total Employees',
      value: totalEmployees,
      badge: <StatusBadge status="neutral">Active team members</StatusBadge>,
    },
    {
      icon: UserCheck,
      label: 'Present Now',
      value: today.present || 0,
      badge: <StatusBadge status="present">Clocked in today</StatusBadge>,
    },
    {
      icon: XCircle,
      label: 'Absent Today',
      value: today.absent || 0,
      badge: data.isNonWorkingDay ? (
        <StatusBadge status="neutral">Weekend</StatusBadge>
      ) : (
        <StatusBadge status="absent">Needs follow-up</StatusBadge>
      ),
    },
    {
      icon: Clock,
      label: 'Late Arrivals',
      value: today.late || 0,
      badge: <StatusBadge status="late">Past 24 hours</StatusBadge>,
    },
    {
      icon: Activity,
      label: "Today's Attendance",
      value: `${attendanceRate}%`,
      badge: (
        <StatusBadge status={attendanceRate >= 90 ? 'present' : 'late'}>
          {attendanceRate >= 90 ? 'Healthy' : 'Review'}
        </StatusBadge>
      ),
    },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full py-32 text-slate-500 dark:text-slate-300">
        Loading dashboard...
      </div>
    );
  }

  if (error) {
    return (
      <Card className="max-w-2xl mx-auto text-center">
        <h2 className="text-xl font-semibold text-rose-500 mb-2">Error Loading Dashboard</h2>
        <p className="text-slate-500">{error}</p>
        <button
          onClick={() => dispatch(getManagerDashboard())}
          className="mt-6 rounded-2xl bg-brand-primary text-white px-6 py-3 font-semibold"
        >
          Retry
        </button>
      </Card>
    );
  }

  return (
    <section className="space-y-8">
      <div className="flex flex-col gap-2">
        <motion.h1
          className="text-3xl lg:text-4xl font-semibold text-slate-900 dark:text-white"
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Manager Dashboard
        </motion.h1>
        <p className="text-slate-500 dark:text-slate-400">
          Real-time visibility into attendance, engagement and compliance.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-5">
        {cards.map((card, idx) => (
          <AnalyticsCard key={card.label} delay={idx * 0.05} {...card} />
        ))}
      </div>

      <div className="grid grid-cols-12 gap-6">
        <WeeklyAttendanceChart data={weeklyData} />
        <MonthlyTrendChart data={monthlyTrend} />
      </div>

      <div className="grid grid-cols-12 gap-6">
        <LeaveSummaryChart data={leaveSummary} />
        <Card className="col-span-12 lg:col-span-8" delay={0.35}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                Absent Employees Today
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {data.isNonWorkingDay
                  ? 'Weekend - no attendance recorded'
                  : `${data.absentEmployees?.length || 0} team members need follow up`}
              </p>
            </div>
          </div>
          {data.isNonWorkingDay ? (
            <div className="text-slate-500 dark:text-slate-400 py-12 text-center">
              Relax — it’s a non working day!
            </div>
          ) : (
            <div className="overflow-x-auto scrollbar-hide">
              <table className="min-w-full divide-y divide-slate-100 dark:divide-slate-800">
                <thead>
                  <tr className="text-xs uppercase text-slate-500 dark:text-slate-400">
                    <th className="py-3 text-left">Employee</th>
                    <th className="py-3 text-left">Email</th>
                    <th className="py-3 text-left">Department</th>
                    <th className="py-3 text-left">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                  {(data.absentEmployees || []).map((emp) => (
                    <tr key={emp.id} className="hover:bg-slate-50/60 dark:hover:bg-slate-800/50">
                      <td className="py-3">
                        <div className="flex items-center gap-3">
                          <span className="w-10 h-10 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-semibold text-slate-600">
                            {emp.name?.[0]?.toUpperCase() || 'E'}
                          </span>
                          <div>
                            <p className="font-semibold text-slate-800 dark:text-slate-100">
                              {emp.name}
                            </p>
                            <p className="text-xs text-slate-400">{emp.employeeId}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 text-slate-500 dark:text-slate-300">{emp.email}</td>
                      <td className="py-3 text-slate-500 dark:text-slate-300">
                        {emp.department || 'N/A'}
                      </td>
                      <td className="py-3">
                        <StatusBadge status="absent">Absent today</StatusBadge>
                      </td>
                    </tr>
                  ))}
                  {(data.absentEmployees || []).length === 0 && (
                    <tr>
                      <td className="py-6 text-center text-slate-400" colSpan={4}>
                        All employees are present today 🎉
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </div>
    </section>
  );
};

export default ManagerDashboard;
