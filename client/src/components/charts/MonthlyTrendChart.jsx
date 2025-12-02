import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis } from 'recharts';
import Card from '../ui/Card';

const MonthlyTrendChart = ({ data }) => (
  <Card className="col-span-12 lg:col-span-5" delay={0.25}>
    <div className="flex items-center justify-between mb-6">
      <div>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Monthly Attendance Trend</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400">Present vs Goal</p>
      </div>
    </div>
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
          <Tooltip />
          <Area type="monotone" dataKey="attendance" stackId="1" stroke="#2563eb" fill="#bfdbfe" />
          <Area type="monotone" dataKey="goal" stackId="2" stroke="#22c55e" fill="#bbf7d0" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  </Card>
);

export default MonthlyTrendChart;



