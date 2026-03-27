import React, { useRef, useEffect } from 'react';
import * as d3 from 'd3';

const ConfusionMatrix = ({ predictions }) => {
  const svgRef = useRef();

  useEffect(() => {
    const width = 500;
    const height = 500;
    const margin = 50;
    const cellSize = (width - 2 * margin) / 3;

    d3.select(svgRef.current).selectAll("*").remove();

    if (!predictions) {
      const svg = d3.select(svgRef.current)
        .attr('width', width)
        .attr('height', height)
        .append('g')
        .attr('transform', `translate(${margin},${margin})`);

      svg.append('text')
        .attr('x', (width - 2 * margin) / 2)
        .attr('y', (height - 2 * margin) / 2)
        .attr('text-anchor', 'middle')
        .style('fill', '#999')
        .text('Waiting for training data...');
      return;
    }

    const matrix = predictions.matrix || [[10, 2, 1], [3, 8, 2], [1, 1, 12]];
    const classes = ['Class A', 'Class B', 'Class C'];

    const svg = d3.select(svgRef.current)
      .attr('width', width)
      .attr('height', height)
      .append('g')
      .attr('transform', `translate(${margin},${margin})`);

    const colorScale = d3.scaleSequential()
      .interpolator(d3.interpolateBlues)
      .domain([0, d3.max(matrix.flat())]);

    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        svg.append('rect')
          .attr('x', j * cellSize)
          .attr('y', i * cellSize)
          .attr('width', cellSize)
          .attr('height', cellSize)
          .style('fill', colorScale(matrix[i][j]))
          .style('stroke', 'white')
          .style('stroke-width', 2);

        svg.append('text')
          .attr('x', j * cellSize + cellSize / 2)
          .attr('y', i * cellSize + cellSize / 2)
          .attr('text-anchor', 'middle')
          .attr('dominant-baseline', 'middle')
          .style('font-size', '16px')
          .style('fill', matrix[i][j] > 15 ? 'white' : 'black')
          .text(matrix[i][j]);
      }
    }

    // Add labels
    classes.forEach((className, i) => {
      svg.append('text')
        .attr('x', -10)
        .attr('y', i * cellSize + cellSize / 2)
        .attr('text-anchor', 'end')
        .attr('dominant-baseline', 'middle')
        .style('font-size', '12px')
        .text(className);

      svg.append('text')
        .attr('x', i * cellSize + cellSize / 2)
        .attr('y', -10)
        .attr('text-anchor', 'middle')
        .style('font-size', '12px')
        .text(className);
    });

    svg.append('text')
      .attr('x', (width - 2 * margin) / 2)
      .attr('y', -25)
      .attr('text-anchor', 'middle')
      .style('font-size', '14px')
      .style('font-weight', 'bold')
      .text('Predicted');

    svg.append('text')
      .attr('transform', 'rotate(-90)')
      .attr('x', -(height - 2 * margin) / 2)
      .attr('y', -40)
      .attr('text-anchor', 'middle')
      .style('font-size', '14px')
      .style('font-weight', 'bold')
      .text('Actual');

  }, [predictions]);

  return <svg ref={svgRef} width="100%" height="500" viewBox="0 0 500 500" style={{ margin: '0 auto', display: 'block' }} />;
};

export default ConfusionMatrix;