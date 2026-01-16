
import React, { useState } from 'react';
import { analyzeSemanticMatch } from '../services/geminiService';
import { MatchResult } from '../types';

export const MatchingEngine: React.FC = () => {
  const [itemA, setItemA] = useState('');
  const [itemB, setItemB] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<MatchResult | null>(null);

  const handleMatch = async () => {
    if (!itemA || !itemB) return;
    setLoading(true);
    try {
      const data = await analyzeSemanticMatch(itemA, itemB);
      setResult(data);
    } catch (err) {
      alert("Analysis failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-900/40 p-6 rounded-2xl border border-gray-800 backdrop-blur-sm">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2 bg-blue-500/10 rounded-lg">
          <i className="fas fa-microchip text-blue-400"></i>
        </div>
        <h2 className="text-xl font-semibold">Semantic Matcher</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-2 uppercase tracking-wider">Source Entity / Requirement</label>
          <textarea
            value={itemA}
            onChange={(e) => setItemA(e.target.value)}
            className="w-full h-32 bg-gray-950 border border-gray-800 rounded-xl p-4 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none"
            placeholder="e.g., A luxury sustainable skincare brand targeting eco-conscious millennials."
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-2 uppercase tracking-wider">Target Entity / Product</label>
          <textarea
            value={itemB}
            onChange={(e) => setItemB(e.target.value)}
            className="w-full h-32 bg-gray-950 border border-gray-800 rounded-xl p-4 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all resize-none"
            placeholder="e.g., Organic avocado-based moisturizing cream with biodegradable packaging."
          />
        </div>
      </div>

      <button
        onClick={handleMatch}
        disabled={loading || !itemA || !itemB}
        className="w-full py-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl font-bold text-white hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <i className="fas fa-spinner fa-spin"></i>
            Calculating Vectors...
          </>
        ) : (
          <>
            <i className="fas fa-bolt"></i>
            Compare Semantic Context
          </>
        )}
      </button>

      {result && (
        <div className="mt-8 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex items-center justify-between p-6 bg-gray-950 border border-gray-800 rounded-2xl">
            <div>
              <div className="text-xs text-gray-500 uppercase font-bold tracking-widest mb-1">Match Score</div>
              <div className={`text-5xl font-black ${result.score > 70 ? 'text-emerald-400' : result.score > 40 ? 'text-amber-400' : 'text-rose-400'}`}>
                {result.score}%
              </div>
            </div>
            <div className="text-right">
              <div className="text-xs text-gray-500 uppercase font-bold tracking-widest mb-1">Vector Distance</div>
              <div className="text-3xl font-mono text-gray-300">
                {(result.vectorDistanceEstimate || 0).toFixed(4)}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-xl">
              <h4 className="text-emerald-400 text-xs font-bold uppercase mb-3"><i className="fas fa-check-circle mr-2"></i>Alignment Points</h4>
              <ul className="space-y-2">
                {result.alignmentPoints.map((p, i) => (
                  <li key={i} className="text-sm text-gray-400 flex items-start gap-2">
                    <span className="text-emerald-500 mt-1">•</span> {p}
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-4 bg-rose-500/5 border border-rose-500/20 rounded-xl">
              <h4 className="text-rose-400 text-xs font-bold uppercase mb-3"><i className="fas fa-exclamation-triangle mr-2"></i>Discrepancies</h4>
              <ul className="space-y-2">
                {result.discrepancies.map((p, i) => (
                  <li key={i} className="text-sm text-gray-400 flex items-start gap-2">
                    <span className="text-rose-500 mt-1">•</span> {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="p-4 bg-blue-500/5 border border-blue-500/20 rounded-xl">
            <h4 className="text-blue-400 text-xs font-bold uppercase mb-2">Analysis Rationale</h4>
            <p className="text-sm text-gray-300 leading-relaxed italic">
              "{result.rationale}"
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
