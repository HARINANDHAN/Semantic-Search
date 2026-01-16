
import React, { useState } from 'react';
import { MatchingEngine } from './components/MatchingEngine';
import { SemanticMap } from './components/SemanticMap';
import { VectorSearchSim } from './components/VectorSearchSim';
import { ArchitectureInsights } from './components/ArchitectureInsights';
import { MARKET_TOOLS } from './constants';
import { VectorPoint } from './types';

const INITIAL_POINTS: VectorPoint[] = [
  { id: '1', label: 'Luxury User', x: 0.8, y: 0.7, group: 'user' },
  { id: '2', label: 'Budget User', x: -0.6, y: -0.4, group: 'user' },
  { id: '3', label: 'Eco-User', x: 0.1, y: 0.9, group: 'user' },
  { id: '4', label: 'Product Alpha', x: 0.75, y: 0.65, group: 'product' },
  { id: '5', label: 'Product Beta', x: -0.5, y: -0.3, group: 'product' },
  { id: '6', label: 'Product Gamma', x: 0.15, y: 0.85, group: 'product' },
];

const App: React.FC = () => {
  const [points] = useState<VectorPoint[]>(INITIAL_POINTS);

  return (
    <div className="min-h-screen pb-20">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-gray-950/80 backdrop-blur-lg border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <i className="fas fa-brain text-white"></i>
            </div>
            <span className="text-xl font-black tracking-tight gradient-text">SEMANTIX</span>
          </div>
          <div className="flex items-center gap-6 text-sm font-medium text-gray-400">
            <a href="#pipeline" className="hover:text-purple-400 transition-colors">Hybrid Pipeline</a>
            <a href="#costs" className="hover:text-emerald-400 transition-colors">Cost & Architecture</a>
            <a href="#matcher" className="hover:text-blue-400 transition-colors">1:1 Analysis</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
          Scale <span className="gradient-text">Semantic Matching</span> <br /> 
          with Postgres & AI
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed mb-10">
          Match thousands of users instantly by combining traditional database filters with state-of-the-art preference embeddings.
        </p>
      </header>

      <main className="max-w-7xl mx-auto px-4 space-y-24">
        
        {/* 1:10k Pipeline Section */}
        <section id="pipeline" className="scroll-mt-20">
          <div className="mb-10 text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">Hybrid Retrieval (1:10,000)</h2>
            <p className="text-gray-500 italic">"Find me a cricket team today near New York"</p>
          </div>
          <VectorSearchSim />
        </section>

        {/* Cost & Architecture Section */}
        <section id="costs" className="scroll-mt-20">
          <div className="mb-10 text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">Architecture & Costs</h2>
            <p className="text-gray-500">How to build a production-grade AI marketplace profitably using Gemini and Postgres.</p>
          </div>
          <ArchitectureInsights />
        </section>

        {/* 1:1 Matcher Section */}
        <section id="matcher" className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start scroll-mt-20">
          <div className="lg:col-span-2">
            <MatchingEngine />
          </div>
          <div className="space-y-6">
            <div className="bg-gray-900/40 p-6 rounded-2xl border border-gray-800 h-[450px]">
              <SemanticMap points={points} />
            </div>
          </div>
        </section>

        {/* Market Tools Section */}
        <section id="tools" className="scroll-mt-20">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold mb-2">State-of-the-Art Tools</h2>
              <p className="text-gray-500 text-sm">Preferred industry tools for building these high-scale pipelines.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {MARKET_TOOLS.map(tool => (
              <div key={tool.id} className="group bg-gray-900/30 hover:bg-gray-900/50 p-6 rounded-2xl border border-gray-800 transition-all hover:border-gray-700">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-gray-950 rounded-xl border border-gray-800 group-hover:border-blue-500/50 transition-colors">
                    <i className={`fas ${tool.category === 'Vector Database' ? 'fa-database' : tool.category === 'Embedding Model' ? 'fa-dna' : 'fa-code-branch'} text-blue-400`}></i>
                  </div>
                  <div className="flex items-center gap-1 text-xs font-bold text-gray-600">
                    <i className="fas fa-fire text-orange-500"></i>
                    {tool.popularity}%
                  </div>
                </div>
                <h3 className="text-lg font-bold mb-1">{tool.name}</h3>
                <div className="text-xs font-medium text-blue-400/80 mb-3 uppercase tracking-wider">{tool.category}</div>
                <p className="text-sm text-gray-500 mb-6 line-clamp-2 leading-relaxed">
                  {tool.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {tool.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-bold bg-gray-950 text-gray-400 px-2 py-1 rounded border border-gray-800 uppercase">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer className="mt-20 border-t border-gray-900 pt-10 text-center">
        <p className="text-gray-600 text-xs tracking-widest uppercase">
          &copy; 2024 Semantix Intelligence Systems • Built with Gemini Flash Lite
        </p>
      </footer>
    </div>
  );
};

export default App;
