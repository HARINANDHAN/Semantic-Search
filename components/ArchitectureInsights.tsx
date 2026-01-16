
import React from 'react';

export const ArchitectureInsights: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="bg-gray-900/40 p-8 rounded-3xl border border-gray-800">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
          <i className="fas fa-database text-blue-400"></i>
          Postgres is your Vector DB
        </h3>
        <div className="space-y-4 text-sm text-gray-400 leading-relaxed">
          <p>
            You don't need a separate "Vector DB" tool. Because you're using Postgres, you just use the <strong className="text-white">pgvector</strong> extension.
          </p>
          <div className="bg-gray-950 p-4 rounded-xl border border-gray-800 font-mono text-[11px] text-blue-300">
            -- Enable the extension<br/>
            CREATE EXTENSION vector;<br/><br/>
            -- Add a vector column to your table<br/>
            ALTER TABLE requests <br/>
            ADD COLUMN embedding vector(1536);
          </div>
          <p>
            This is perfect for your <strong>ride-sharing</strong> app because you can combine <span className="text-emerald-400">Geo-spatial (PostGIS)</span>, <span className="text-blue-400">Relational filters</span>, and <span className="text-purple-400">Semantic search</span> in one single SQL query.
          </p>
        </div>
      </div>

      <div className="bg-gray-900/40 p-8 rounded-3xl border border-gray-800">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
          <i className="fas fa-code text-emerald-400"></i>
          The Hybrid Query (10k scale)
        </h3>
        <div className="space-y-4">
          <p className="text-xs text-gray-500 font-medium">Even with 10,000 people <em>after</em> filters, this is instant:</p>
          <div className="bg-gray-950 p-4 rounded-xl border border-gray-800 font-mono text-[11px] text-emerald-300 leading-relaxed">
            SELECT id, title, description<br/>
            FROM marketplace_requests<br/>
            WHERE category = 'Sports' <span className="text-gray-600">-- Hard filter</span><br/>
            AND ST_DWithin(geom, ...) <span className="text-gray-600">-- Geo filter</span><br/>
            ORDER BY embedding {'<=>'} $1 <span className="text-gray-600">-- Semantic match</span><br/>
            LIMIT 5;
          </div>
          <div className="pt-4 flex items-center gap-3">
            <div className="p-2 bg-emerald-500/10 rounded-lg">
              <i className="fas fa-gauge-high text-emerald-400 text-sm"></i>
            </div>
            <p className="text-[11px] text-gray-400">
              With an <strong>HNSW index</strong>, matching against 10,000 candidates takes <strong>~2ms</strong>. The user won't feel any lag even at this scale.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
