import Circle from "../Circle.js"
import Rectangle from "../Rectangle.js"
import Vector from "../../Vector.js"
import Shape from "../Shape.js"
import Div from "./Div.js"

// Slider extends Div, Div extends Rectangle, Rectangle extends Shape

// A slider is like any other div instance, 
// just w/ the additional parameter of a range 
// and additional methods for the slider

// Dont curve edges by using two circles. 
// that is a nightmare, having to worry about two extra shapes
// instead we need a new type of shape that deals with curves...

/**
 * Support Vertical & Horizontal sliders
 */
class Slider extends Div{

    static type = 5
    static count = 0
    static objects = []

    range 
    knob 

    constructor(parent, v1, offset, ratio, range){
        super(parent, v1,  offset, ratio) // Rail
        Slider.objects.push(this)
        
        let diameter = Math.min(this.size().x, this.size().y)
        this.knob = new Circle(parent, this.v1.plus(this.v4()).scale(1/2).plus(new Vector(diameter/2, 0)), diameter)
        this.range = range

        let jerry = document.getElementById(this.id)
        
        this.setId(Slider.type, Slider.count)
        jerry.setAttribute('id', this.id)
        Slider.count++
    }

    /**
     * Obtain current value
     */

    getValue(){
        let change = this.knob.v1.x - (this.v1.x + (this.knob.size / 2))
        let spatialRange = this.size().x - this.knob.size
        let value = (change * this.range / spatialRange)
        return value
    }

    setValue(value){
      let spatialRange = this.size().x - this.knob.size 
      let change = spatialRange * value / this.range



      if(change > 0 && change < this.size().x){
        this.value = value 
        this.knob.v1.x = this.v1.x + change

      }
      
    }


    // Is there a mouse that lays w/ in a slider...?
    static clicked(mouse){
        for(let i = Slider.objects.length - 1; i > -1; i--){
            let shape = Slider.objects[i]
            let v1 = shape.v1
            let v2 = shape.v2
            if(
              ((mouse.x >= v1.x) !== (mouse.x >= v2.x)) && 
              ((mouse.y >= v1.y) !== (mouse.y >= v2.y))
            ){
              return shape
            }
          }
          return null
    }
}

export default Slider




// function round(element, radius = 10, numPoints = 4) {
//     // Get the original points
//     const points = element.getAttribute('points')
//         .trim()
//         .split(/\s+/)
//         .map(point => {
//             const [x, y] = point.split(',');
//             return { x: parseFloat(x), y: parseFloat(y) };
//         });
    
//     const len = points.length;
//     let newPoints = [];
    
//     // Function to get distance between points
//     const getDistance = (p1, p2) => Math.sqrt(
//         Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2)
//     );
    
//     // Function to get angle between vectors
//     const getAngle = (p1, p2, p3) => {
//         const v1 = { x: p1.x - p2.x, y: p1.y - p2.y };
//         const v2 = { x: p3.x - p2.x, y: p3.y - p2.y };
//         return Math.atan2(
//             v1.x * v2.y - v1.y * v2.x,
//             v1.x * v2.x + v1.y * v2.y
//         );
//     };
    
//     for (let i = 0; i < len; i++) {
//         const curr = points[i];
//         const prev = points[(i - 1 + len) % len];
//         const next = points[(i + 1) % len];
        
//         // Calculate the angle at this corner
//         const angle = Math.abs(getAngle(prev, curr, next));
        
//         // Adjust radius based on distances to previous and next points
//         const maxRadius = Math.min(
//             getDistance(curr, prev),
//             getDistance(curr, next)
//         ) / 2;
//         const adjustedRadius = Math.min(radius, maxRadius);
        
//         // Calculate the distance from corner to start of curve
//         const tangentLength = adjustedRadius / Math.tan(angle / 2);
        
//         // Add points to create the curve
//         const v1 = {
//             x: (prev.x - curr.x) / getDistance(prev, curr),
//             y: (prev.y - curr.y) / getDistance(prev, curr)
//         };
//         const v2 = {
//             x: (next.x - curr.x) / getDistance(next, curr),
//             y: (next.y - curr.y) / getDistance(next, curr)
//         };
        
//         // Add point before corner
//         newPoints.push({
//             x: curr.x + v1.x * tangentLength,
//             y: curr.y + v1.y * tangentLength
//         });
        
//         // Add arc points
//         for (let j = 1; j < numPoints; j++) {
//             const t = j / numPoints;
//             const angle = Math.PI - angle;
//             const rotation = -angle * (1 - t);
            
//             newPoints.push({
//                 x: curr.x + adjustedRadius * (
//                     v1.x * Math.cos(rotation) - v1.y * Math.sin(rotation)
//                 ),
//                 y: curr.y + adjustedRadius * (
//                     v1.x * Math.sin(rotation) + v1.y * Math.cos(rotation)
//                 )
//             });
//         }
        
//         // Add point after corner
//         newPoints.push({
//             x: curr.x + v2.x * tangentLength,
//             y: curr.y + v2.y * tangentLength
//         });
//     }
    
//     // Convert points back to SVG format
//     const pointsString = newPoints
//         .map(p => `${p.x.toFixed(2)},${p.y.toFixed(2)}`)
//         .join(' ');
    
//     // Update the polygon
//     element.setAttribute('points', pointsString);
    
//     return element;
// }