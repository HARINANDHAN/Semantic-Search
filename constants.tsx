
import { MarketTool } from './types';

export const MARKET_TOOLS: MarketTool[] = [
  {
    id: 'pgvector',
    name: 'pgvector',
    category: 'Vector Database',
    description: 'Open-source vector similarity search for Postgres. Allows storing and searching embeddings alongside relational data.',
    tags: ['Postgres', 'Open Source', 'Hybrid Search'],
    popularity: 99
  },
  {
    id: 'postgis',
    name: 'PostGIS',
    category: 'Search Engine',
    description: 'Spatial database extender for Postgres. Essential for your ride-sharing location matching.',
    tags: ['GIS', 'Geography', 'Radius Search'],
    popularity: 97
  },
  {
    id: 'gemini-embeddings',
    name: 'Gemini text-embedding-004',
    category: 'Embedding Model',
    description: 'High-performance, low-cost embeddings from Google. Perfect for conversational intent extraction.',
    tags: ['Low Cost', 'Google Cloud', '1536-dim'],
    popularity: 94
  },
  {
    id: 'pinecone',
    name: 'Pinecone',
    category: 'Vector Database',
    description: 'A dedicated serverless vector database. Good if you plan to scale beyond Postgres capabilities (10M+ vectors).',
    tags: ['Serverless', 'Managed', 'Extreme Scale'],
    popularity: 90
  },
  {
    id: 'langchain',
    name: 'LangChain',
    category: 'Matching Framework',
    description: 'Framework for developing applications powered by language models. Handles the RAG pipeline logic.',
    tags: ['Orchestration', 'Python', 'JS'],
    popularity: 95
  },
  {
    id: 'supabase',
    name: 'Supabase',
    category: 'Vector Database',
    description: 'Managed Postgres with pgvector pre-installed. Easiest way to start an AI marketplace.',
    tags: ['Postgres', 'Auth', 'Realtime'],
    popularity: 93
  }
];
