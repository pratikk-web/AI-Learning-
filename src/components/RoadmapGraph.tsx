import React, { useCallback, useMemo, useState, useEffect } from 'react';
import ReactFlow, {
  Node,
  Edge,
  addEdge,
  Connection,
  useNodesState,
  useEdgesState,
  Background,
  Controls,
  MiniMap,
} from 'reactflow';
import dagre from 'dagre';
import 'reactflow/dist/style.css';
import RoadmapNode from './RoadmapNode';
import { transformRoadmapToGraph } from '@/lib/roadmapTransformer';

// Define custom node types
const nodeTypes = {
  roadmapNode: RoadmapNode,
};

interface RoadmapGraphProps {
  recommendations: any; // Your existing roadmap data structure
}

const RoadmapGraph: React.FC<RoadmapGraphProps> = ({ recommendations }) => {
  const [isMounted, setIsMounted] = useState(false);

  // Prevent hydration mismatch
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Transform your roadmap data to ReactFlow format
  const { initialNodes, initialEdges } = useMemo(() => {
    if (!recommendations || !isMounted) return { initialNodes: [], initialEdges: [] };
    return transformRoadmapToGraph(recommendations);
  }, [recommendations, isMounted]);

  // Auto-layout using dagre
  const layoutNodes = useCallback((nodes: Node[], edges: Edge[] = []) => {
    if (!nodes || nodes.length === 0) return [];
    
    const dagreGraph = new dagre.graphlib.Graph();
    dagreGraph.setDefaultEdgeLabel(() => ({}));
    dagreGraph.setGraph({ 
      rankdir: 'TB', 
      nodesep: 120, 
      ranksep: 180,
      marginx: 50,
      marginy: 50
    });
    
    // Add nodes to dagre graph
    nodes.forEach((node) => {
      dagreGraph.setNode(node.id, { width: 180, height: 80 });
    });
    
    // Add edges to dagre graph (with null check)
    if (edges && edges.length > 0) {
      edges.forEach((edge) => {
        dagreGraph.setEdge(edge.source, edge.target);
      });
    }
    
    // Calculate layout
    dagre.layout(dagreGraph);
    
    // Apply layout to nodes
    const layoutedNodes = nodes.map((node) => {
      const nodeWithPosition = dagreGraph.node(node.id);
      return {
        ...node,
        position: {
          x: nodeWithPosition.x - 90,
          y: nodeWithPosition.y - 40,
        },
      };
    });
    
    return layoutedNodes;
  }, []);

  // Layout nodes on mount and data change
  const layoutedNodes = useMemo(() => {
    if (!isMounted) return [];
    return layoutNodes(initialNodes, initialEdges);
  }, [initialNodes, initialEdges, layoutNodes, isMounted]);

  const [nodes, setNodes, onNodesChange] = useNodesState(layoutedNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  // Show loading state during hydration
  if (!isMounted) {
    return (
      <div className="w-full h-[800px] border border-gray-200 rounded-lg flex items-center justify-center bg-gray-50">
        <div className="text-gray-500 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto mb-4"></div>
          <p>Loading roadmap graph...</p>
        </div>
      </div>
    );
  }

  if (initialNodes.length === 0) {
    return (
      <div className="w-full h-[600px] border border-gray-200 rounded-lg flex items-center justify-center">
        <div className="text-gray-500 text-center">
          <div className="text-6xl mb-4">🗺️</div>
          <p>No roadmap data available</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-[800px] border border-gray-200 rounded-lg">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        fitView
        attributionPosition="bottom-left"
      >
        <Background color="#f3f4f6" gap={20} />
        <Controls />
        <MiniMap 
          nodeColor={(node) => {
            switch (node.data.type) {
              case 'career': return '#a855f7';
              case 'subfield': return '#3b82f6';
              case 'skill': return '#10b981';
              case 'technology': return '#f97316';
              case 'softskill': return '#ec4899';
              default: return '#e5e7eb';
            }
          }}
          maskColor="rgb(240, 240, 240, 0.6)"
        />
      </ReactFlow>
    </div>
  );
};

export default RoadmapGraph;
