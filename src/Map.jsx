import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';

const WorldMap = () => {
  const svgRef = useRef(null);

  useEffect(() => {
    const width = 960;
    const height = 600;

    // Load the GeoJSON data
    d3.json('/data/ne_110m_admin_0_countries.json').then(data => {  // Adjust path if needed

      // Projection
      const projection = d3.geoMercator() // You can experiment with other projections
        .fitSize([width, height], data); // Fit the projection to the SVG

      // Path generator
      const pathGenerator = d3.geoPath().projection(projection);

      // Create SVG
      const svg = d3.select(svgRef.current)
        .attr('width', width)
        .attr('height', height);

      // Draw the map
      svg.selectAll('path')
        .data(data.features)
        .enter().append('path')
        .attr('d', pathGenerator)
        .attr('fill', '#ccc') // Example fill color
        .attr('stroke', '#fff'); // Example stroke color

    });
  }, []); // Empty dependency array ensures this runs only once on mount

  return (
    <svg ref={svgRef}></svg>
  );
};

export default WorldMap;
