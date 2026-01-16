
import React, { useState } from 'react';
import { simulate10kSearch } from '../services/geminiService';
import { SearchResult } from '../types';

export const VectorSearchSim: React.FC = () => {
  const [query, setQuery] = useState('');
  const [location, setLocation] = useState('New York');
  const [category, setCategory] = useState('Sports');
  const [isSearching, setIsSearching] = useState(false);
  const [results, setResults] = useState<SearchResult[]>([]);
  const [step, setStep] = useState(0);

  const handleSearch = async () => {
    if (!query) return;
    setIsSearching(true);
    setResults([]);
    
    setStep(1); // Intent Extraction & Embedding
    await new Promise(r => setTimeout(r, 600));
    setStep(2); // SQL Hybrid Search (Geo + Vector)
    await new Promise(r => setTimeout(r, 800));
    
    try {
      const data = await simulate10kSearch(`${query} in category ${category} near ${location}`);
      setResults(data);
      setStep(3); // Complete
    } catch (e) {
      setStep(0);
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="bg-gray-900/40 p-8 rounded-3xl border border-gray-800 backdrop-blur-md">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-blue-500/10 rounded-xl">
            <i className="fas fa-elephant text-blue-400"></i>
          </div>
          <div>
            <h2 className="text-xl font-bold">Postgres Hybrid Pipeline</h2>
            <p className="text-xs text-gray-500">Simulating PostGIS + pgvector + Gemini</p>
          </div>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 bg-gray-950 border border-gray-800 rounded-full">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
          <span className="text-[10px] font-mono text-gray-400 uppercase tracking-tighter">Live DB Connection Simulated</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div>
          <label className="block text-[10px] uppercase text-gray-500 mb-1 font-bold">Geo-Fencing (PostGIS)</label>
          <select 
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full bg-gray-950 border border-gray-800 rounded-xl py-3 px-4 text-sm outline-none"
          >
            <option>New York (5km radius)</option>
            <option>London (5km radius)</option>
            <option>Mumbai (5km radius)</option>
          </select>
        </div>
        <div>
          <label className="block text-[10px] uppercase text-gray-500 mb-1 font-bold">Market Category</label>
          <select 
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full bg-gray-950 border border-gray-800 rounded-xl py-3 px-4 text-sm outline-none"
          >
            <option>Sports</option>
            <option>Professional</option>
            <option>Social</option>
            <option>Ride-sharing</option>
          </select>
        </div>
        <div>
          <label className="block text-[10px] uppercase text-gray-500 mb-1 font-bold">User Intent (Embedding)</label>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. Competitive cricket team"
            className="w-full bg-gray-950 border border-gray-800 rounded-xl py-3 px-4 text-sm focus:ring-1 focus:ring-blue-500 outline-none transition-all"
          />
        </div>
      </div>

      <button
        onClick={handleSearch}
        disabled={isSearching || !query}
        className="w-full py-4 bg-blue-600 rounded-xl font-bold hover:bg-blue-500 transition-all disabled:opacity-50 flex items-center justify-center gap-2 mb-8 shadow-lg shadow-blue-900/20"
      >
        {isSearching ? <i className="fas fa-circle-notch fa-spin"></i> : <><i className="fas fa-database"></i> Query Postgres</>}
      </button>

      {isSearching && (
        <div className="flex flex-col items-center justify-center py-6 space-y-4">
          <div className="flex gap-2">
            <div className={`h-1.5 w-16 rounded-full transition-all duration-500 ${step >= 1 ? 'bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]' : 'bg-gray-800'}`}></div>
            <div className={`h-1.5 w-16 rounded-full transition-all duration-500 ${step >= 2 ? 'bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.5)]' : 'bg-gray-800'}`}></div>
            <div className={`h-1.5 w-16 rounded-full transition-all duration-500 ${step >= 3 ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]' : 'bg-gray-800'}`}></div>
          </div>
          <p className="text-xs font-mono text-gray-400 max-w-lg text-center leading-relaxed">
            {step === 1 && "Gemini: Converting chat message to 1536-dimensional vector..."}
            {step === 2 && `Postgres: Filtering ${category} in ${location} + pgvector search...`}
            {step === 3 && "Complete: 10,000 entities scanned in 2.4ms."}
          </p>
        </div>
      )}

      {results.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
          {results.map((res) => (
            <div key={res.id} className="p-5 bg-gray-950/50 border border-gray-800 rounded-2xl hover:border-blue-500/30 transition-all group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-16 h-16 bg-blue-500/5 rotate-45 translate-x-8 -translate-y-8"></div>
              <div className="flex justify-between items-start mb-2 relative">
                <h4 className="font-bold text-gray-200">{res.title}</h4>
                <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded">Match Found</span>
              </div>
              <p className="text-[11px] text-gray-500 mb-3 flex items-center gap-2 relative">
                <i className="fas fa-location-dot text-blue-400"></i> {location.split(' ')[0]} • <i className="fas fa-tag"></i> {category}
              </p>
              <div className="flex flex-wrap gap-2 relative">
                {res.tags.map(t => (
                  <span key={t} className="text-[9px] uppercase tracking-tighter bg-gray-900 text-gray-500 px-2 py-0.5 rounded border border-gray-800">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
