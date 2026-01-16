
import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { VectorPoint } from '../types';

interface Props {
  points: VectorPoint[];
}

export const SemanticMap: React.FC<Props> = ({ points }) => {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    if (!svgRef.current || points.length === 0) return;

    const svg = d3.select(svgRef.current);
    const width = svgRef.current.clientWidth;
    const height = svgRef.current.clientHeight;

    svg.selectAll("*").remove();

    const xScale = d3.scaleLinear().domain([-1.2, 1.2]).range([50, width - 50]);
    const yScale = d3.scaleLinear().domain([-1.2, 1.2]).range([50, height - 50]);

    // Grid lines
    svg.append("g")
      .attr("stroke", "#1e293b")
      .attr("stroke-opacity", 0.5)
      .selectAll("line")
      .data(d3.range(-1, 1.1, 0.5))
      .join("line")
      .attr("x1", d => xScale(d))
      .attr("x2", d => xScale(d))
      .attr("y1", yScale(-1))
      .attr("y2", yScale(1));

    svg.append("g")
      .attr("stroke", "#1e293b")
      .attr("stroke-opacity", 0.5)
      .selectAll("line")
      .data(d3.range(-1, 1.1, 0.5))
      .join("line")
      .attr("y1", d => yScale(d))
      .attr("y2", d => yScale(d))
      .attr("x1", xScale(-1))
      .attr("x2", xScale(1));

    // Points
    const nodes = svg.selectAll(".node")
      .data(points)
      .join("g")
      .attr("class", "node")
      .attr("transform", d => `translate(${xScale(d.x)},${yScale(d.y)})`);

    nodes.append("circle")
      .attr("r", 8)
      .attr("fill", d => d.group === 'user' ? '#a855f7' : '#3b82f6')
      .attr("stroke", "#fff")
      .attr("stroke-width", 2)
      .style("filter", "drop-shadow(0 0 8px rgba(168, 85, 247, 0.5))");

    nodes.append("text")
      .text(d => d.label)
      .attr("dy", 20)
      .attr("text-anchor", "middle")
      .attr("fill", "#94a3b8")
      .style("font-size", "10px")
      .style("font-family", "JetBrains Mono");

  }, [points]);

  return (
    <div className="w-full h-full relative bg-gray-900/50 rounded-xl overflow-hidden border border-gray-800">
      <div className="absolute top-4 left-4 z-10">
        <h3 className="text-xs font-bold uppercase tracking-widest text-gray-500">2D Vector Projection</h3>
      </div>
      <svg ref={svgRef} className="w-full h-full" />
    </div>
  );
};
