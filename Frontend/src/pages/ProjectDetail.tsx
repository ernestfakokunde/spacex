import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FiExternalLink, FiTwitter, FiClock, FiTrendingUp } from 'react-icons/fi';
import { mockProjects } from '../data/mockProjects';
import type { Signal } from '../types/project';

const ProjectDetail = () => {
  const { id } = useParams<{ id: string }>();
  const project = mockProjects.find((p) => p.id === id);
  const [activeTab, setActiveTab] = useState<'overview' | 'signals' | 'farm' | 'activity'>('overview');

  if (!project) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white mb-2">Project Not Found</h2>
          <Link to="/" className="text-blue-400 hover:text-blue-300">
            Return to Dashboard
          </Link>
        </div>
      </div>
    );
  }

  const getProbabilityBadgeColor = (probability: string) => {
    switch (probability) {
      case 'High':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'Medium':
        return 'bg-blue-400/20 text-blue-300 border-blue-400/30';
      case 'Low':
        return 'bg-gray-700/50 text-gray-400 border-gray-600/30';
      default:
        return 'bg-gray-700/50 text-gray-400 border-gray-600/30';
    }
  };

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case 'Testnet':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'Waitlist':
        return 'bg-purple-500/20 text-purple-400 border-purple-500/30';
      case 'Beta':
        return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'Mainnet Soon':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      default:
        return 'bg-gray-700/50 text-gray-400 border-gray-600/30';
    }
  };

  // Mock signals data
  const mockSignals: Signal[] = [
    {
      id: '1',
      source: 'X',
      signalType: 'Testnet Live',
      timestamp: new Date('2024-01-15T10:30:00'),
      engagementSnapshot: 1250,
      description: 'Official testnet launch announced on Twitter',
    },
    {
      id: '2',
      source: 'Blog',
      signalType: 'Early Access',
      timestamp: new Date('2024-01-14T15:20:00'),
      engagementSnapshot: 890,
      description: 'Early access program details published',
    },
    {
      id: '3',
      source: 'Site',
      signalType: 'Waitlist Open',
      timestamp: new Date('2024-01-13T09:15:00'),
      engagementSnapshot: 2100,
      description: 'Waitlist registration opened on official website',
    },
  ];

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'signals', label: 'Signals' },
    { id: 'farm', label: 'How to Farm' },
    { id: 'activity', label: 'Activity' },
  ];

  return (
    <div className="space-y-6">
      {/* Project Header */}
      <div className="bg-black border border-gray-800 rounded-xl p-4 sm:p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-start gap-3 sm:gap-4 flex-1">
            {project.logo ? (
              <img
                src={project.logo}
                alt={project.name}
                className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl object-cover flex-shrink-0"
              />
            ) : (
              <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl bg-gradient-to-br from-blue-600 to-blue-500 flex items-center justify-center flex-shrink-0">
                <span className="text-white font-bold text-xl sm:text-2xl">
                  {project.name.charAt(0)}
                </span>
              </div>
            )}
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-2">
                <h1 className="text-2xl sm:text-3xl font-bold text-white">{project.name}</h1>
                <span className={`px-2 sm:px-3 py-1 text-xs font-semibold rounded-md border ${getStatusBadgeColor(project.status)}`}>
                  {project.status}
                </span>
                <span className={`px-2 sm:px-3 py-1 text-xs font-semibold rounded-md border ${getProbabilityBadgeColor(project.airdropProbability)}`}>
                  {project.airdropProbability} Probability
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2 sm:gap-4 mb-3">
                <span className="px-2.5 py-1 text-xs font-medium text-gray-300 bg-gray-700/50 rounded-md">
                  {project.category}
                </span>
                <span className="text-sm text-gray-400">{project.signalType}</span>
              </div>
              {project.description && (
                <p className="text-gray-300 text-sm sm:text-base">{project.description}</p>
              )}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
          {project.website && (
            <a
              href={project.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition font-medium text-sm"
            >
              Visit Website
              <FiExternalLink size={16} />
            </a>
          )}
          {project.status === 'Waitlist' && (
            <button className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white rounded-lg transition font-medium text-sm">
              Join Waitlist
            </button>
          )}
          {project.twitter && (
            <a
              href={project.twitter}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition font-medium text-sm"
            >
              <FiTwitter size={16} />
              Follow on X
            </a>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-700 overflow-x-auto -mx-4 sm:mx-0">
        <div className="flex gap-1 min-w-max px-4 sm:px-0">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 sm:px-6 py-3 text-sm font-medium transition-colors border-b-2 whitespace-nowrap ${
                activeTab === tab.id
                  ? 'border-blue-500 text-blue-400'
                  : 'border-transparent text-gray-400 hover:text-gray-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="bg-black border border-gray-800 rounded-xl p-6">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">Project Overview</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700/50">
                  <p className="text-sm text-gray-400 mb-1">Engagement Score</p>
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-2 bg-gray-700 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-blue-600 to-blue-500 rounded-full"
                        style={{ width: `${project.engagementScore}%` }}
                      />
                    </div>
                    <span className="text-lg font-bold text-white">{project.engagementScore}</span>
                  </div>
                </div>
                <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700/50">
                  <p className="text-sm text-gray-400 mb-1">Signal Type</p>
                  <p className="text-lg font-semibold text-white">{project.signalType}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'signals' && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white mb-4">Signals Timeline</h3>
            <div className="space-y-3">
              {mockSignals.map((signal) => (
                <div
                  key={signal.id}
                  className="bg-gray-800/50 border border-gray-700/50 rounded-lg p-4 hover:border-gray-700 transition"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <span className="px-2.5 py-1 text-xs font-medium bg-gray-700/50 text-gray-300 rounded">
                        {signal.source}
                      </span>
                      <span className="text-sm font-medium text-white">{signal.signalType}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-gray-400">
                      <FiClock size={14} />
                      <span>{signal.timestamp.toLocaleDateString()}</span>
                    </div>
                  </div>
                  {signal.description && (
                    <p className="text-sm text-gray-300 mb-2">{signal.description}</p>
                  )}
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <FiTrendingUp size={14} />
                    <span>Engagement: {signal.engagementSnapshot.toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'farm' && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white mb-4">How to Farm</h3>
            <div className="space-y-3">
              <div className="bg-gray-800/50 border border-gray-700/50 rounded-lg p-4">
                <h4 className="text-white font-medium mb-2">Step 1: Join Testnet</h4>
                <p className="text-sm text-gray-300">
                  Visit the official testnet and create an account. Complete the onboarding process.
                </p>
              </div>
              <div className="bg-gray-800/50 border border-gray-700/50 rounded-lg p-4">
                <h4 className="text-white font-medium mb-2">Step 2: Complete Tasks</h4>
                <p className="text-sm text-gray-300">
                  Complete all available testnet tasks including transactions, swaps, and interactions.
                </p>
              </div>
              <div className="bg-gray-800/50 border border-gray-700/50 rounded-lg p-4">
                <h4 className="text-white font-medium mb-2">Step 3: Maintain Activity</h4>
                <p className="text-sm text-gray-300">
                  Keep regular activity on the testnet. Higher engagement scores increase airdrop probability.
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'activity' && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white mb-4">Recent Activity</h3>
            <div className="text-center py-12 text-gray-400">
              <p>No recent activity to display</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectDetail;
