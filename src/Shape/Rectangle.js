import svg from "../svg.js"
import Polygon from "./Polygon.js"
import Shape from './Shape.js'

export default class Rectangle extends Shape {

  static objects = []
  color = 'black'
  static type = 4
  static count = 0

  constructor(parent, v1, v2) {
    super(parent)
    Rectangle.objects.push(this)
    this.v1 = v1 
    this.v2 = v2

    let mimo = document.createElementNS("http://www.w3.org/2000/svg", "polygon")
    this.setId(Rectangle.type, Rectangle.count)
    mimo.setAttribute('id', this.id)
    if (mimo) {
      svg.appendChild(mimo)
    }
    Rectangle.count++
  }

  draw(){
    let points = []   

    points.push(`${this.v3().x},${this.v3().y}`)
    points.push(`${this.v1.x},${this.v1.y}`)
    points.push(`${this.v4().x},${this.v4().y}`)
    points.push(`${this.v2.x},${this.v2.y}`)

    let mimo = document.getElementById(this.id)
    mimo.setAttribute("points", points.join(" "))
    mimo.setAttribute("fill", this.color)
  }

  /**
   * Remove from array
   */
  delete() {
    svg.removeChild(document.getElementById(this.id))
    Rectangle.objects.splice(Rectangle.objects.indexOf(this), 1)
  }

  round(){
    // Round all points of rectangle 
  }

  /**
   * 
   * @param {*} mouse 
   * @returns 
   */
  static point(mouse){
    for(let i = Rectangle.objects.length - 1; i > -1; i--){
      let shape = Rectangle.objects[i]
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

  /**
   * Are there
   */
  polygons(){
    let polygons = []
    for(let i = Polygon.objects.length - 1; i > -1; i--){
      let shape = Polygon.objects[i]
      for(let j = 0; j < shape.points.length; j++){
        let point = shape.points[j].v1 
        if(
          ((point.x >= this.v1.x) !== (point.x >= this.v2.x)) &&
          ((point.y >= this.v1.y) !== (point.y >= this.v2.y))
        ){
          polygons.push(shape)
          break
        }
      }
    }
    if(polygons.length > 0){
      return polygons
    } else {
      return null
    }

  }

  circles(){

  }

  rectangles(){

  }
}