import { FiTrendingUp, FiTrendingDown, FiArrowUpRight } from 'react-icons/fi';

interface MetricsCardProps {
  title: string;
  value: string | number;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  icon?: React.ReactNode;
  accentColor?: 'blue' | 'blue-light' | 'blue-dark';
}

const MetricsCard = ({ title, value, trend, icon, accentColor = 'blue' }: MetricsCardProps) => {
  const accentColors = {
    blue: 'from-blue-600 to-blue-500',
    'blue-light': 'from-blue-500 to-blue-400',
    'blue-dark': 'from-blue-700 to-blue-600',
  };

  return (
    <div className="bg-black border border-gray-800 rounded-xl p-6 hover:border-blue-500/50 transition-all group">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-400 mb-1">{title}</p>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-bold text-white">{value}</span>
            {trend && (
              <div className={`flex items-center gap-1 text-sm font-semibold ${
                trend.isPositive ? 'text-blue-400' : 'text-red-400'
              }`}>
                {trend.isPositive ? (
                  <FiTrendingUp size={16} />
                ) : (
                  <FiTrendingDown size={16} />
                )}
                <span>{Math.abs(trend.value)}%</span>
              </div>
            )}
          </div>
        </div>
        {icon && (
          <div className={`p-3 rounded-lg bg-gradient-to-br ${accentColors[accentColor]} opacity-20 group-hover:opacity-30 transition-opacity`}>
            {icon}
          </div>
        )}
      </div>
      {trend && (
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <FiArrowUpRight size={12} />
          <span>vs yesterday</span>
        </div>
      )}
    </div>
  );
};

export default MetricsCard;
