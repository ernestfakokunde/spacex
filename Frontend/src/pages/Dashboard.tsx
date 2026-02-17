import { FiZap, FiServer, FiClock, FiStar } from 'react-icons/fi';
import MetricsCard from '../components/MetricsCard';
import ProjectSignalsTable from '../components/ProjectSignalsTable';
import { mockProjects } from '../data/mockProjects';

const Dashboard = () => {
  const metrics = [
    {
      title: 'New Signals Today',
      value: '24',
      trend: { value: 12, isPositive: true },
      icon: <FiZap size={24} className="text-blue-400" />,
      accentColor: 'blue' as const,
    },
    {
      title: 'New Testnets',
      value: '8',
      trend: { value: 3, isPositive: true },
      icon: <FiServer size={24} className="text-blue-400" />,
      accentColor: 'blue-light' as const,
    },
    {
      title: 'Waitlists Open',
      value: '5',
      trend: { value: -2, isPositive: false },
      icon: <FiClock size={24} className="text-blue-400" />,
      accentColor: 'blue-dark' as const,
    },
    {
      title: 'High Alpha Projects',
      value: '12',
      trend: { value: 5, isPositive: true },
      icon: <FiStar size={24} className="text-blue-400" />,
      accentColor: 'blue' as const,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Dashboard</h1>
        <p className="text-gray-400">Discover early airdrop opportunities and track signals</p>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric, index) => (
          <MetricsCard key={index} {...metric} />
        ))}
      </div>

      {/* Project Signals Table */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-white">Project Signals</h2>
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <span>Showing {mockProjects.length} projects</span>
          </div>
        </div>
        <ProjectSignalsTable projects={mockProjects} />
      </div>
    </div>
  );
};

export default Dashboard;