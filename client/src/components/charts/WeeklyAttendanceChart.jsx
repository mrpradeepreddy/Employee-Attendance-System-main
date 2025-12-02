import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import Card from '../ui/Card';

const WeeklyAttendanceChart = ({ data }) => {
  return (
    <Card className="col-span-12 lg:col-span-7" delay={0.2}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Weekly Attendance</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">Trend for the past 7 days</p>
        </div>
      </div>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} />
            <YAxis stroke="#94a3b8" fontSize={12} />
            <Tooltip />
            <Line type="monotone" dataKey="present" stroke="#22c55e" strokeWidth={3} dot={false} />
            <Line type="monotone" dataKey="absent" stroke="#f87171" strokeWidth={3} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};

export default WeeklyAttendanceChart;



