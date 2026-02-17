import { useState } from 'react';
import { FiArrowUp, FiArrowDown } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import type { Project, AirdropProbability } from '../types/project';

interface ProjectSignalsTableProps {
  projects: Project[];
}

type SortField = 'name' | 'engagementScore' | 'airdropProbability';
type SortDirection = 'asc' | 'desc';

const ProjectSignalsTable = ({ projects }: ProjectSignalsTableProps) => {
  const [sortField, setSortField] = useState<SortField | null>(null);
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  const sortedProjects = [...projects].sort((a, b) => {
    if (!sortField) return 0;
    
    let comparison = 0;
    switch (sortField) {
      case 'name':
        comparison = a.name.localeCompare(b.name);
        break;
      case 'engagementScore':
        comparison = a.engagementScore - b.engagementScore;
        break;
      case 'airdropProbability':
        const probOrder: Record<AirdropProbability, number> = { Low: 1, Medium: 2, High: 3 };
        comparison = probOrder[a.airdropProbability] - probOrder[b.airdropProbability];
        break;
    }
    
    return sortDirection === 'asc' ? comparison : -comparison;
  });

  const getProbabilityColor = (probability: AirdropProbability) => {
    switch (probability) {
      case 'High':
        return 'text-blue-400';
      case 'Medium':
        return 'text-blue-300';
      case 'Low':
        return 'text-gray-400';
    }
  };

  const SortButton = ({ field, label }: { field: SortField; label: string }) => (
    <button
      onClick={() => handleSort(field)}
      className="flex items-center gap-1 text-sm text-gray-400 hover:text-white transition"
    >
      {label}
      {sortField === field ? (
        sortDirection === 'asc' ? (
          <FiArrowUp className="text-blue-400" size={14} />
        ) : (
          <FiArrowDown className="text-blue-400" size={14} />
        )
      ) : (
        <FiArrowUp className="opacity-30" size={14} />
      )}
    </button>
  );

  return (
    <div className="space-y-4">
      {/* Sort Controls */}
      <div className="flex items-center gap-4 flex-wrap">
        <span className="text-sm text-gray-400">Sort by:</span>
        <SortButton field="name" label="Name" />
        <SortButton field="engagementScore" label="Engagement" />
        <SortButton field="airdropProbability" label="Probability" />
      </div>

      {/* Simple Project Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {sortedProjects.map((project) => (
          <Link
            key={project.id}
            to={`/project/${project.id}`}
            className="block"
          >
            <div className="bg-black border border-gray-800 rounded-lg p-4 hover:border-blue-500 transition">
              {/* Project Name */}
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-white font-semibold text-lg">{project.name}</h3>
                <span className={`text-sm font-medium ${getProbabilityColor(project.airdropProbability)}`}>
                  {project.airdropProbability}
                </span>
              </div>

              {/* Status */}
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs text-blue-400">{project.status}</span>
                <span className="text-xs text-gray-500">•</span>
                <span className="text-xs text-gray-500">{project.category}</span>
              </div>

              {/* Engagement */}
              <div className="text-xs text-gray-400">
                Engagement: <span className="text-blue-400">{project.engagementScore}</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ProjectSignalsTable;
