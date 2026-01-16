
export interface MatchResult {
  score: number;
  rationale: string;
  alignmentPoints: string[];
  discrepancies: string[];
  vectorDistanceEstimate: number;
}

export interface MarketTool {
  id: string;
  name: string;
  category: 'Vector Database' | 'Embedding Model' | 'Search Engine' | 'Matching Framework';
  description: string;
  tags: string[];
  popularity: number;
}

export interface VectorPoint {
  id: string;
  label: string;
  x: number;
  y: number;
  group: string;
}

export interface SearchResult {
  id: string;
  title: string;
  similarity: number;
  tags: string[];
  location?: string;
  category?: string;
}

export interface CostEstimate {
  embeddings: number;
  inference: number;
  storage: number;
  totalPerMonth: number;
}
