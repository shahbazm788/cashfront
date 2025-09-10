import React,{useEffect}  from 'react';
import * as d3 from 'd3';
import * as input from './countries.geo.json';



const Svg  =  () =>  {
  console.log(input)
 
 let d3Func = () => {
  //  d3.json('countries.geo.json',d => console.log(d))
  console.log(input);
   d3.select('svg').append('rect')
.attr('x',30)
.attr('y',30)
.attr('width',20)
.attr('height',300)
 }
 
 
  useEffect(() => {

    d3Func()
  },[]);
//console.log('ok')
  return (
    <div>
      <svg width='500' height="400">
      
      </svg>
    </div>

  );
}


   export default Svg;