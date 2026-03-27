import React, { useRef, useEffect } from 'react';
import * as d3 from 'd3';

const AccuracyChart = ({ data, epoch }) => {
  const svgRef = useRef();

  useEffect(() => {
    if (!data || data.length === 0) return;
    
    console.log('Rendering Accuracy Chart with data length:', data.length);

    const width = 600;
    const height = 400;
    const margin = { top: 20, right: 30, bottom: 40, left: 50 };
    
    d3.select(svgRef.current).selectAll("*").remove();

    const svg = d3.select(svgRef.current)
      .attr('width', width)
      .attr('height', height)
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    const x = d3.scaleLinear()
      .domain([0, Math.max(data.length - 1, 1)])
      .range([0, width - margin.left - margin.right]);

    const y = d3.scaleLinear()
      .domain([0, 100])
      .range([height - margin.top - margin.bottom, 0]);

    // Create area
    const area = d3.area()
      .x((d, i) => x(i))
      .y0(y(0))
      .y1(d => y(d))
      .curve(d3.curveMonotoneX);

    svg.append('path')
      .datum(data)
      .attr('fill', 'rgba(102, 126, 234, 0.3)')
      .attr('d', area);

    // Create line
    const line = d3.line()
      .x((d, i) => x(i))
      .y(d => y(d))
      .curve(d3.curveMonotoneX);

    svg.append('path')
      .datum(data)
      .attr('fill', 'none')
      .attr('stroke', '#667eea')
      .attr('stroke-width', 3)
      .attr('d', line)
      .attr('stroke-dasharray', function() {
        const length = this.getTotalLength();
        return `${length} ${length}`;
      })
      .attr('stroke-dashoffset', function() {
        return this.getTotalLength();
      })
      .transition()
      .duration(500)
      .attr('stroke-dashoffset', 0);

    // Add dots
    svg.selectAll('.dot')
      .data(data)
      .enter()
      .append('circle')
      .attr('cx', (d, i) => x(i))
      .attr('cy', d => y(d))
      .attr('r', 5)
      .attr('fill', '#667eea')
      .attr('stroke', 'white')
      .attr('stroke-width', 2)
      .attr('opacity', 0)
      .transition()
      .duration(300)
      .attr('opacity', 1);

    svg.append('g')
      .call(d3.axisLeft(y))
      .style('font-size', '12px');

    svg.append('g')
      .attr('transform', `translate(0,${height - margin.top - margin.bottom})`)
      .call(d3.axisBottom(x).ticks(Math.min(10, data.length)))
      .style('font-size', '12px');

    svg.append('text')
      .attr('x', (width - margin.left - margin.right) / 2)
      .attr('y', height - margin.top - margin.bottom + 35)
      .attr('text-anchor', 'middle')
      .style('font-size', '14px')
      .text('Epoch');

    svg.append('text')
      .attr('transform', 'rotate(-90)')
      .attr('x', -(height - margin.top - margin.bottom) / 2)
      .attr('y', -40)
      .attr('text-anchor', 'middle')
      .style('font-size', '14px')
      .text('Accuracy (%)');

    // Add current value annotation
    const lastValue = data[data.length - 1];
    svg.append('text')
      .attr('x', x(data.length - 1) + 5)
      .attr('y', y(lastValue) - 5)
      .attr('text-anchor', 'start')
      .style('font-size', '12px')
      .style('fill', '#667eea')
      .style('font-weight', 'bold')
      .text(`${lastValue.toFixed(1)}%`);

  }, [data]);

  return <svg ref={svgRef} width="100%" height="400" viewBox="0 0 600 400" style={{ background: 'white', borderRadius: '10px' }} />;
};

export default AccuracyChart;