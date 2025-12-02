import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import Card from '../ui/Card';

const COLORS = ['#22c55e', '#f97316', '#f87171'];

const LeaveSummaryChart = ({ data }) => (
  <Card className="col-span-12 lg:col-span-4" delay={0.3}>
    <div className="flex items-center justify-between mb-6">
      <div>
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Leave Summary</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400">Current month</p>
      </div>
    </div>
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="label" cx="50%" cy="50%" outerRadius={90} fill="#8884d8">
            {data.map((entry, index) => (
              <Cell key={`cell-${entry.label}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
    </div>
    <div className="mt-4 grid grid-cols-3 gap-2 text-sm text-slate-600 dark:text-slate-300">
      {data.map((item, idx) => (
        <div key={item.label} className="flex flex-col items-center gap-1">
          <span className="inline-block w-3 h-3 rounded-full" style={{ background: COLORS[idx % COLORS.length] }} />
          <span className="font-semibold">{item.value}</span>
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  </Card>
);

export default LeaveSummaryChart;



