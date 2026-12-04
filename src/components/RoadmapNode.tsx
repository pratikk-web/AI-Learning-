import React from 'react';
import { Handle, Position } from 'reactflow';

interface RoadmapNodeProps {
  data: {
    title: string;
    description?: string;
    isRoot?: boolean;
    type: 'career' | 'subfield' | 'skill' | 'technology' | 'softskill';
  };
}

const RoadmapNode: React.FC<RoadmapNodeProps> = ({ data }) => {
  const getNodeStyles = () => {
    switch (data.type) {
      case 'career':
        return 'border-purple-500 bg-purple-50 text-purple-900';
      case 'subfield':
        return 'border-blue-500 bg-blue-50 text-blue-900';
      case 'skill':
        return 'border-green-500 bg-green-50 text-green-900';
      case 'technology':
        return 'border-orange-500 bg-orange-50 text-orange-900';
      case 'softskill':
        return 'border-pink-500 bg-pink-50 text-pink-900';
      default:
        return 'border-gray-300 bg-white text-gray-800';
    }
  };

  return (
    <div className={`
      px-4 py-3 shadow-md rounded-md border-2 
      ${getNodeStyles()}
      transition-all duration-200 min-w-[150px] max-w-[200px]
    `}>
      {/* Input handle for parent connections */}
      {!data.isRoot && (
        <Handle
          type="target"
          position={Position.Top}
          className="w-2 h-2 bg-gray-400"
        />
      )}
      
      {/* Node content */}
      <div className="text-center">
        <div className="font-semibold text-sm truncate">
          {data.title || 'Node'}
        </div>
        {data.description && (
          <div className="text-xs opacity-80 mt-1 truncate">
            {data.description}
          </div>
        )}
      </div>
      
      {/* Output handle for child connections */}
      <Handle
        type="source"
        position={Position.Bottom}
        className="w-2 h-2 bg-gray-400"
      />
    </div>
  );
};

export default RoadmapNode;
