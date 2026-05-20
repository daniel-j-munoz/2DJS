// import Matrix from "../Matrix.js"
// import Box from "./Box.js"

import Vector from "../Vector.js"

import Polygon from "./Polygon.js"


class Shape {

  parent 
  children = []
  index // Represents layer, call layer instead? i think index is better
  id

  points = []
  // I will probably need to store v3 and v4. i finally lost the battle
  // but perhaps there is a solutoin....
  v1 = new Vector(0, 0)
  v2 = new Vector(0, 0)
  angle = 0
  color 
  
  
  constructor(parent){ // Establish the connection 
    this.parent = parent
    if(parent !== null){
      parent.children.push(this)
    }
  }

  // call draw on your own. 
  drag(change){
    this.v1 = this.v1.plus(change)
    this.v2 = this.v2.plus(change)
    this.points.forEach(point => {
      point.v1 = point.v1.plus(change)
    })
    return this
  }
  
  rotate(angle, pivot){
    this.angle += angle 
    this.v1 = this.v1.minus(pivot).rotate(angle).plus(pivot)
    this.v2 = this.v2.minus(pivot).rotate(angle).plus(pivot)
    this.points.forEach(point => {
      point.v1 = point.v1.minus(pivot).rotate(angle).plus(pivot)
    })
    return this
  }

  stretch(x, y, pivot){
    this.v1 = this.v1.minus(pivot).stretch(x, y).plus(pivot)
    this.v2 = this.v2.minus(pivot).stretch(x, y).plus(pivot)
    this.points.forEach(point => {
      point.v1 = point.v1.minus(pivot).stretch(x, y).plus(pivot)
    })
    return this
  }

  v3(){  // V1 Flipped
   let center = this.v1.plus(this.v2).scale(1/2)
   let a = this.v1.minus(center)
   let axis = new Vector(0, 1).rotate(this.angle) // Rotate Y axis
   return center.plus(axis.scale(2 * (a.dot(axis))).minus(a))
  }

  v4(){  // V2 Flipped
   let center = this.v1.plus(this.v2).scale(1/2)
   let a = this.v2.minus(center)
   let axis = new Vector(0, 1).rotate(this.angle) 
   return center.plus(axis.scale(2 * (a.dot(axis))).minus(a))
  }

  size(){
    let width = this.v2.minus(this.v4()).magnitude()
    let height = this.v2.minus(this.v3()).magnitude()
    return new Vector(width, height)
  }

  /**
   * 
   * @param {*} type class type 
   * @param {*} i i'th instance
   */
  setId(type, i){
    this.id = `${type}${i}`
  }    

  // Return the amount of overlap instead of a boolean
  overlap(shape){

    let shapeOne = [
        new Vector(
            Math.min(this.v1.x, this.v2.x),
            Math.min(this.v1.y, this.v2.y)
        ),
        new Vector(
            Math.max(this.v1.x, this.v2.x),
            Math.max(this.v1.y, this.v2.y)
        )
    ]

    let shapeTwo = [
        new Vector(
            Math.min(shape.v1.x, shape.v2.x),
            Math.min(shape.v1.y, shape.v2.y)
        ),
        new Vector(
            Math.max(shape.v1.x, shape.v2.x),
            Math.max(shape.v1.y, shape.v2.y)
        )
    ]    

    if(
        shapeOne[0].x < shapeTwo[1].x &&
        shapeOne[1].x > shapeTwo[0].x && 
        shapeOne[0].y < shapeTwo[1].y &&
        shapeOne[1].y > shapeTwo[0].y

    ) {
        return true
    } else {
        return false
    }

  }


  setV1(v1){
    this.v1 = v1
    return this
  }
  setV2(v2){
    this.v2 = v2
    return this
  }
  setColor(color){
    this.color = color
    return this
  }
}

export default Shape