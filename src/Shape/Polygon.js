import Vector from "../Vector.js"
import svg from "../svg.js"
import Shape from './Shape.js'
import Circle from "./Circle.js"
import Box from "./Box.js" 
import Rectangle from "./Rectangle.js"
import Line from "./Line.js"
// Polygon's also represent arbitrary shapes

export default class Polygon extends Shape {

  static MAX_VERTICIES = 75
  static objects = []
  static selected = [] 
  static defaultPoints = 3
  static type = 3
  static count = 0

  color = 'green'
  // layer = 0 // narrows done number of collision chekcs
  stars = [] // rename to like edgeShapes

  constructor(parent, v1, v2, points) {
    super(parent)
    Polygon.selected = []
    Polygon.selected.push(this)
    Polygon.objects.push(this)
    this.v1 = v1
    this.v2 = v2
    this.points.length = points

    let mimo = document.createElementNS("http://www.w3.org/2000/svg", "polygon")
    this.setId(Polygon.type, Polygon.count)
    mimo.setAttribute('id', this.id)
    svg.appendChild(mimo)
    Polygon.count++

    this.calculate()
  }



  // /**
  //  * 
  //  */
  // calculate() {


  //   // Calculate when Axis Alligned
  //   let increment = (2 * Math.PI) / this.points.length 

  //   let center = this.v1.plus(this.v2).scale(1/2)
  //   let radius = this.size().scale(1/2)

  //   // Offset
  //   let offset
  //   if(this.points.length === 3){ 
  //     offset = -Math.PI/6
  //   } else {
  //     let p1 = Vector.unit(increment)
  //     let p2 = Vector.unit(2 * increment)
  //     let change = p2.minus(p1)
  //     let slope = change.y / change.x
  //     offset = Math.atan(slope) 
  //   }

  //   // Points
  //   for (let i = 1; i <= this.points.length * 2; i++) {
  //     let point = center.plus(radius.hadamard(Vector.unit(increment * i - offset)))
  //     let nextPoint = center.plus(radius.hadamard(Vector.unit(increment * (i % length) - offset)))
  //     this.points[i - 1] = new Circle(null, point, Circle.SIZE)

  //     // let middle = point.plus(nextPoint).scale(1/2)
  //     // let myPoint = middle.plus(nextPoint.minus(middle).rotate(Math.PI/2).scale(radius * 2)); 
  //     // this.points[i] = new Circle(null, myPoint, Circle.SIZE)
      
      
  //     // this.points[i].rotate(this.angle, center)
  //   }
  // }

  /**
   * 
   */
  calculate() {

    // Calculate when Axis Alligned
    let increment = (2 * Math.PI) / this.points.length 

    let center = this.v1.plus(this.v2).scale(1/2)
    let radius = this.size().scale(1/2)

    // Offset
    let offset
    if(this.points.length === 3){ 
      offset = -Math.PI/6
    } else {
      let p1 = Vector.unit(increment)
      let p2 = Vector.unit(2 * increment)
      let change = p2.minus(p1)
      let slope = change.y / change.x
      offset = Math.atan(slope) 
    }

    // Points
    for (let i = 0; i < this.points.length; i++) {
      let angle = increment * i - offset
      let point = center.plus(radius.hadamard(Vector.unit(angle)))
      this.points[i] = new Circle(null, point, Circle.SIZE)
      this.points[i].rotate(this.angle, center)
    }
  }

  draw(){
 
      // const x_0 = 5;  // Vertical line for screen wrap
      // let pointsB = [];
      // let pointsA = []
      // let indiciesLeft = [];
      // let indiciesRight = [];
    
      // // First separate points into left and right of x_0
      // for (let index = 0; index < this.points.length; index++) {
      //   let point = this.points[index];
      //   if (point.v1.x < x_0) {
      //     indiciesLeft.push(index);
      //   } else {
      //     indiciesRight.push(index);
      //   }
      // }
    
      // // If we have points on both sides, we need to handle screen wrap
      // if (indiciesRight.length > 0 && indiciesLeft.length > 0) {
      //   // Find intersection points where polygon crosses x_0
      //   let intersectionPoints = [];
        
      //   // Check each edge for intersection with x_0
      //   for (let i = 0; i < this.points.length; i++) {
      //     let point = this.points[i];
      //     let nextPoint = this.points[(i + 1) % this.points.length];
          
      //     // If edge crosses x_0 (points on different sides)
      //     if ((point.v1.x < x_0 && nextPoint.v1.x >= x_0) || 
      //         (point.v1.x >= x_0 && nextPoint.v1.x < x_0)) {
      //       // Calculate intersection point
      //       let edge = nextPoint.v1.minus(point.v1);
      //       let t = (x_0 - point.v1.x) / edge.x;
      //       let y = point.v1.y + (edge.y * t);
      //       intersectionPoints.push({
      //         y: y,
      //         fromIndex: i,
      //         toIndex: (i + 1) % this.points.length
      //       });
      //     }
      //   }
    
      //   // Sort intersection points by y-coordinate
      //   intersectionPoints.sort((a, b) => a.y - b.y);
    
      //   if (intersectionPoints.length >= 2) {
      //     // Start with first intersection point
      //     pointsB.push(`${x_0},${intersectionPoints[0].y}`);
    
      //     // Add all right-side points in order
      //     let currentIndex = intersectionPoints[0].toIndex;
      //     let visitedPoints = new Set();
    
      //     while (!visitedPoints.has(currentIndex)) {
      //       if (this.points[currentIndex].v1.x >= x_0) {
      //         let point = this.points[currentIndex].v1;
      //         pointsB.push(`${point.x},${point.y}`);
      //         visitedPoints.add(currentIndex);
      //       }
      //       currentIndex = (currentIndex + 1) % this.points.length;
      //     }
    
      //     // Close the shape with second intersection point
      //     pointsB.push(`${x_0},${intersectionPoints[1].y}`);
    
      //     // Render Polygon B
      //     let mimo = document.getElementById(this.id);
      //     mimo.setAttribute("points", pointsB.join(" "));
      //     mimo.setAttribute("fill", 'black');




      //     }
      //   }





      //   // Handle case where all points are on right side
      //   else if (indiciesRight.length === this.points.length) {
      //     // All points right of x_0
      //     let points = [];
      //     for (let i = 0; i < this.points.length; i++) {
      //       points.push(`${this.points[i].v1.x},${this.points[i].v1.y}`);
      //     }
          
      //     let mimo = document.getElementById(this.id);
      //     mimo.setAttribute("points", points.join(" "));
      //     mimo.setAttribute("fill", 'blue');
      // }











      // You can see it's almost working


      const x_0 = 0;  // Vertical line for screen wrap
      let pointsA = [];
      let pointsB = [];
      let indiciesLeft = [];
      let indiciesRight = [];
    
      // First separate points into left and right of x_0
      for (let index = 0; index < this.points.length; index++) {
        let point = this.points[index];
        if (point.v1.x < x_0) {
          indiciesLeft.push(index);
        } else {
          indiciesRight.push(index);
        }
      }
    
      // If we have points on both sides, we need to handle screen wrap
      if (indiciesRight.length > 0 && indiciesLeft.length > 0) {
        // Find intersection points where polygon crosses x_0
        let intersectionPoints = [];
        
        // Check each edge for intersection with x_0
        for (let i = 0; i < this.points.length; i++) {
          let point = this.points[i];
          let nextPoint = this.points[(i + 1) % this.points.length];
          
          // If edge crosses x_0 (points on different sides)
          if ((point.v1.x < x_0 && nextPoint.v1.x >= x_0) || 
              (point.v1.x >= x_0 && nextPoint.v1.x < x_0)) {
            // Calculate intersection point
            let edge = nextPoint.v1.minus(point.v1);
            let t = (x_0 - point.v1.x) / edge.x;
            let y = point.v1.y + (edge.y * t);
            intersectionPoints.push({
              y: y,
              fromIndex: i,
              toIndex: (i + 1) % this.points.length
            });
          }
        }
    
        // Sort intersection points by y-coordinate
        intersectionPoints.sort((a, b) => a.y - b.y);
    
        if (intersectionPoints.length >= 2) {
          // Handle Polygon A (wrapped portion)
          let mimoA = document.getElementById('A' + this.id);
          if (!mimoA) {
            mimoA = document.createElementNS("http://www.w3.org/2000/svg", "polygon");
            mimoA.setAttribute('id', 'A' + this.id);
            svg.appendChild(mimoA);
          }
          
          // Start with first intersection point at window.innerWidth
          pointsA.push(`${window.innerWidth},${intersectionPoints[0].y}`);
          
          // Add all left-side points in order, with screen wrap
          let currentIndex = intersectionPoints[0].toIndex;
          let visitedPointsA = new Set();
          
          while (!visitedPointsA.has(currentIndex)) {
            if (this.points[currentIndex].v1.x < x_0) {
              let point = this.points[currentIndex].v1;
              let screenWrap = window.innerWidth + (point.x % window.innerWidth);
              pointsA.push(`${screenWrap},${point.y}`);
              visitedPointsA.add(currentIndex);
            }
            currentIndex = (currentIndex + 1) % this.points.length;
          }
          
          // Close shape A with second intersection at window.innerWidth
          pointsA.push(`${window.innerWidth},${intersectionPoints[1].y}`);
          
          // Render Polygon A
          mimoA.setAttribute("points", pointsA.join(" "));
          mimoA.setAttribute("fill", this.color);
          
          // Handle Polygon B (original portion)
          // Start with first intersection point at x_0
          pointsB.push(`${x_0},${intersectionPoints[0].y}`);
          
          // Add all right-side points in order
          currentIndex = intersectionPoints[0].toIndex;
          let visitedPointsB = new Set();
          
          while (!visitedPointsB.has(currentIndex)) {
            if (this.points[currentIndex].v1.x >= x_0) {
              let point = this.points[currentIndex].v1;
              pointsB.push(`${point.x},${point.y}`);
              visitedPointsB.add(currentIndex);
            }
            currentIndex = (currentIndex + 1) % this.points.length;
          }
          
          // Close shape B with second intersection at x_0
          pointsB.push(`${x_0},${intersectionPoints[1].y}`);
    
          // Render Polygon B using original element
          let mimoB = document.getElementById(this.id);
          mimoB.setAttribute("points", pointsB.join(" "));
          mimoB.setAttribute("fill", this.color);
        }
      }
      // Handle case where all points are on right side
      else if (indiciesRight.length === this.points.length) {
        // Remove Polygon A if it exists
        let mimoA = document.getElementById('A' + this.id);
        if (mimoA) {
          svg.removeChild(mimoA);
        }
    
        // All points right of x_0
        let points = [];
        for (let i = 0; i < this.points.length; i++) {
          points.push(`${this.points[i].v1.x},${this.points[i].v1.y}`);
        }
        
        let mimo = document.getElementById(this.id);
        mimo.setAttribute("points", points.join(" "));
        mimo.setAttribute("fill", this.color);
      }
      else if (indiciesLeft.length === this.points.length) {
        // Remove Polygon A if it exists (we'll create a new wrapped version)
        let mimoA = document.getElementById('A' + this.id);
        if (mimoA) {
          svg.removeChild(mimoA);
        }
    
        // All points left of x_0, create wrapped polygon
        let points = [];
        for (let i = 0; i < this.points.length; i++) {
          let point = this.points[i].v1;
          let screenWrap = window.innerWidth + (point.x % window.innerWidth);
          points.push(`${screenWrap},${point.y}`);
        }
        
        let mimo = document.getElementById(this.id);
        mimo.setAttribute("points", points.join(" "));
        mimo.setAttribute("fill", this.color);
      }
  }

  /**
   * Remove from array
   */
  delete() {
    let bob 
    // Remove Points
    this.points.forEach(point => {
      console.log('0')
      bob = document.getElementById(point.id)
      if(bob instanceof Node){
        svg.removeChild(bob)
      }
    })
    this.points = []

    bob = document.getElementById(this.id)
    if(bob instanceof Node) {
      svg.removeChild(bob)
    }
    Polygon.objects.splice(Polygon.objects.indexOf(this), 1)
  }

  /**
   * Draw all polygons 
   */
  static draw(){
    for(let i = 0; i < Polygon.selected.length; i++){
      Polygon.selected[i].draw()
    }
  }

  /**
   * Return identification of selected group 
   */
  static sequence(){
    let mySequence = []
    for(let i = 0; i < Polygon.selected.length; i++){
      mySequence.push(Polygon.selected[i].id)
    }
    return mySequence.join(' ')
  }

  /**
   * Ray casting collision algorithm
   * Point inside polygon? 
   * @param {*} mouse  
   * @returns  
   */
  static point(mouse){
    // Shapes
    for(let i = Polygon.objects.length - 1; i > -1; i--){
        let shape = Polygon.objects[i]
        let count = 0
        // Edges
        for(let j = 0; j < shape.points.length; j++){
            let point = shape.points[j].v1 
            let nextPoint = shape.points[(j + 1) % shape.points.length].v1 
            if((point.y >= mouse.y) !== (nextPoint.y >= mouse.y)) {
                let slope = (nextPoint.y - point.y) / (nextPoint.x - point.x)
                let x = (mouse.y - nextPoint.y)/slope + nextPoint.x
                if(mouse.x >= x){
                    count++;
                }
            }
        }
        if(count % 2 !== 0){
          return shape
        }
    }
    return null
  }
}