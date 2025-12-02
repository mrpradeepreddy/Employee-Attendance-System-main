import { motion } from 'framer-motion';

const AnalyticsCard = ({ icon: Icon, label, value, badge, trend, delay = 0 }) => {
  return (
    <motion.div
      className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-6 shadow-card flex flex-col gap-4"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
    >
      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-slate-500 dark:text-slate-400">{label}</span>
        <span className="inline-flex w-11 h-11 items-center justify-center rounded-2xl bg-brand-primary/10 text-brand-primary dark:bg-brand-primary/20">
          <Icon className="w-5 h-5" />
        </span>
      </div>
      <div className="text-3xl font-semibold text-slate-900 dark:text-white">{value}</div>
      <div className="flex items-center justify-between text-sm">
        {badge}
        {trend && (
          <span className={`font-semibold ${trend.includes('+') ? 'text-emerald-500' : 'text-rose-500'}`}>
            {trend}
          </span>
        )}
      </div>
    </motion.div>
  );
};

export default AnalyticsCard;



