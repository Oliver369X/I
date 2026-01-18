export type MemoryType = "project" | "learning" | "talk" | "meta";

export interface MemoryNode {
  id: string;
  label: string;
  type: MemoryType;
  short: string;
  sections: {
    story: string;
    tech: string;
    learnings: string[];
  };
}

export interface GraphNode {
  id: string;
  label: string;
  type: MemoryType;
  short: string;
  val: number; // Node size
  color?: string;
  x?: number;
  y?: number;
}

export interface GraphLink {
  source: string;
  target: string;
}

export interface GraphData {
  nodes: GraphNode[];
  links: GraphLink[];
}
