import Box from "../Shape/Box.js"
import Circle from "../Shape/Circle.js"
import Line from "../Shape/Line.js"
import Polygon from "../Shape/Polygon.js"
import Vector from "../Vector.js"
import { clickedSpace } from "./Polygon/build.js"
import State from "./State.js"

let points = []
let edges = []
let point, pastPoint, edge

document.addEventListener('mousedown', function(event){
    if(State.state === State.states.points){

        // & in bounds. Must be on canvas 
        // if clicked empty space only...
        if(clickedSpace(new Vector(event.offsetX, event.offsetY))){

            point = new Circle(null, new Vector(event.offsetX, event.offsetY), 20)
            points.push(point.setColor('blue').draw())

            if(pastPoint instanceof Circle){
                edge = new Line(null, pastPoint.v1, point.v1).draw()
                edges.push(edge)
            } 

            snap()
            document.addEventListener('mousemove', mousemove)
            document.addEventListener('mouseup', mouseup)
        }

    }
})

function mousemove(event){
    let move = new Vector(event.offsetX, event.offsetY)
    point.setV1(move).draw()
    if(pastPoint instanceof Circle){
        edge.setV2(move).draw() 
    }

    snap()
}

function mouseup(){
    pastPoint = point

    if(snap()){
        // Set it's bounding box
        newShape()
        edges.forEach(myEdge => {
            myEdge.delete()
        })
        edges = []
        pastPoint = null
        points = []
    }

    document.removeEventListener('mousemove', mousemove)
    document.removeEventListener('mouseup', mouseup)
}


function snap(){
    let snapPoint
    points.forEach(myPoint => {
        if(point.v1.minus(myPoint.v1).magnitude() <= point.size && point !== myPoint){
            snapPoint = myPoint
        }
    })
  
    if(snapPoint instanceof Circle){
        point.setV1(snapPoint.v1).draw()
        edge.setV2(snapPoint.v1).draw()
        console
        return true
        
    } else {
        false
    }
}

function newShape(){
    let min_x = Infinity 
    let min_y = Infinity 
    let max_x = -Infinity
    let max_y = -Infinity

    points.forEach(point => {
        min_x = Math.min(min_x, point.v1.x)
        min_y = Math.min(min_y, point.v1.y)
        max_x = Math.max(max_x, point.v1.x)
        max_y = Math.max(max_y, point.v1.y)
    })

    let shape = new Polygon(null, new Vector(min_x, min_y), new Vector(max_x, max_y), 0)
    shape.points = points
    shape.draw()

    new Box(Polygon.sequence()).draw()
}