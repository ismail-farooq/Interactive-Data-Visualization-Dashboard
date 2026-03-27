import React, { useRef, useEffect } from 'react';
import * as d3 from 'd3';

const NeuralNetworkViz = ({ epoch }) => {
  const svgRef = useRef();

  useEffect(() => {
    const width = 800;
    const height = 400;
    const layers = [4, 6, 6, 3];
    const nodeRadius = 15;
    const layerSpacing = width / (layers.length + 1);
    const colors = d3.scaleSequential()
      .interpolator(d3.interpolateViridis)
      .domain([0, 100]);

    d3.select(svgRef.current).selectAll("*").remove();

    const svg = d3.select(svgRef.current)
      .attr('width', width)
      .attr('height', height)
      .append('g')
      .attr('transform', `translate(0,${height/2})`);

    const nodePositions = [];

    // Draw connections
    for (let l = 0; l < layers.length - 1; l++) {
      const x1 = (l + 1) * layerSpacing;
      const x2 = (l + 2) * layerSpacing;
      
      for (let i = 0; i < layers[l]; i++) {
        const y1 = (i - (layers[l] - 1) / 2) * nodeRadius * 2.5;
        for (let j = 0; j < layers[l + 1]; j++) {
          const y2 = (j - (layers[l + 1] - 1) / 2) * nodeRadius * 2.5;
          
          const opacity = Math.random() * 0.3 + 0.1;
          svg.append('line')
            .attr('x1', x1)
            .attr('y1', y1)
            .attr('x2', x2)
            .attr('y2', y2)
            .attr('stroke', '#ccc')
            .attr('stroke-width', 1)
            .attr('stroke-opacity', opacity);
        }
      }
    }

    // Draw nodes
    layers.forEach((numNodes, layerIndex) => {
      const x = (layerIndex + 1) * layerSpacing;
      
      for (let i = 0; i < numNodes; i++) {
        const y = (i - (numNodes - 1) / 2) * nodeRadius * 2.5;
        
        const activation = Math.sin(epoch * 0.1 + i * 0.5) * 0.5 + 0.5;
        
        svg.append('circle')
          .attr('cx', x)
          .attr('cy', y)
          .attr('r', nodeRadius)
          .attr('fill', colors(activation * 100))
          .attr('stroke', '#fff')
          .attr('stroke-width', 2)
          .attr('class', 'node')
          .style('filter', 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))');
        
        if (layerIndex === 0) {
          svg.append('text')
            .attr('x', x - nodeRadius - 5)
            .attr('y', y)
            .attr('text-anchor', 'end')
            .attr('dominant-baseline', 'middle')
            .style('font-size', '10px')
            .text(`Input ${i + 1}`);
        } else if (layerIndex === layers.length - 1) {
          svg.append('text')
            .attr('x', x + nodeRadius + 5)
            .attr('y', y)
            .attr('text-anchor', 'start')
            .attr('dominant-baseline', 'middle')
            .style('font-size', '10px')
            .text(`Output ${i + 1}`);
        }
      }
    });

    // Add layer labels
    const layerNames = ['Input Layer', 'Hidden Layer 1', 'Hidden Layer 2', 'Output Layer'];
    layers.forEach((_, idx) => {
      svg.append('text')
        .attr('x', (idx + 1) * layerSpacing)
        .attr('y', -nodeRadius * 3)
        .attr('text-anchor', 'middle')
        .style('font-size', '12px')
        .style('font-weight', 'bold')
        .text(layerNames[idx]);
    });

  }, [epoch]);

  return <svg ref={svgRef} width="100%" height="400" viewBox="0 0 800 400" style={{ background: '#f8f9fa', borderRadius: '10px' }} />;
};

export default NeuralNetworkViz;