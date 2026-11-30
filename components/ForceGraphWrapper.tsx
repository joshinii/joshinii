"use client";

import { useMemo } from "react";
import { ForceGraph2D } from "react-force-graph";
import { work, WorkItem } from "@/content/profile";

interface Node {
  id: string;
  type: "project" | "technology";
  label: string;
  data?: WorkItem;
  x?: number;
  y?: number;
  vx?: number;
  vy?: number;
}

interface Link {
  source: string | Node;
  target: string | Node;
}

interface ForceGraphWrapperProps {
  onSelectProject: (projectId: string | null) => void;
}

const ERA_COLORS: Record<string, string> = {
  "2017-2019": "#4A90E2",
  "2020-2024": "#E0763C",
  "2024+": "#30A46C",
};

function getProjectEra(endYear: number | null): string {
  if (endYear === null) return "2024+";
  if (endYear <= 2019) return "2017-2019";
  if (endYear <= 2024) return "2020-2024";
  return "2024+";
}

function getMetricValue(item: WorkItem): number {
  if (!item.result?.value) return 1;
  const val = item.result.value.toString();
  const match = val.match(/\d+/);
  return match ? Math.min(parseInt(match[0]), 100) / 20 : 1;
}

function transformWorkToGraph(workItems: WorkItem[]): { nodes: Node[]; links: Link[] } {
  const nodes: Node[] = [];
  const links: Link[] = [];
  const techSet = new Set<string>();

  workItems.forEach((item) => {
    nodes.push({
      id: `project-${item.id}`,
      type: "project",
      label: item.title,
      data: item,
    });

    item.tech.forEach((tech) => {
      if (!techSet.has(tech)) {
        techSet.add(tech);
        nodes.push({
          id: `tech-${tech}`,
          type: "technology",
          label: tech,
        });
      }
      links.push({
        source: `project-${item.id}`,
        target: `tech-${tech}`,
      });
    });
  });

  return { nodes, links };
}

export default function ForceGraphWrapper({ onSelectProject }: ForceGraphWrapperProps) {
  const graphData = useMemo(() => transformWorkToGraph(work), []);

  const handleNodeClick = (node: any) => {
    if (node.type === "project") {
      onSelectProject(node.id);
    }
  };

  const getNodeSize = (node: any): number => {
    if (node.type === "project") {
      return getMetricValue(node.data) * 15;
    }
    return 8;
  };

  const getNodeColor = (node: any): string => {
    if (node.type === "project") {
      const era = getProjectEra(node.data.endYear);
      return ERA_COLORS[era] || "#666";
    }
    return "#e5e5e5";
  };

  return (
    <ForceGraph2D
      graphData={graphData}
      nodeVal={(node: any) => getNodeSize(node) * 2.5}
      nodeLabel={(node: any) => node.label}
      nodeColor={(node: any) => getNodeColor(node)}
      onNodeClick={handleNodeClick}
      linkOpacity={0.3}
      linkWidth={1}
      linkColor={() => "#cccccc"}
      d3AlphaDecay={0.05}
      d3VelocityDecay={0.3}
      cooldownTime={3000}
      warmupTicks={0}
    />
  );
}
