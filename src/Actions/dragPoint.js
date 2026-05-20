import Circle from "../Shape/Circle.js"
import Polygon from "../Shape/Polygon.js"
import Vector from "../Vector.js"
import State from "./State.js"

let shape, point
// when creating a new shape, the circles size is 0 by default 


document.addEventListener('mousedown', function(event){
    if(State.state === State.states.points){

        Polygon.objects.forEach(myShape => {
            myShape.points.forEach(myPoint => {
                point = myPoint.clicked(new Vector(event.offsetX, event.offsetY))
                if(point instanceof Circle){
                    console.log('nigger!')
                    // shape = myShape
                    // document.addEventListener('mousemove', mousemove)
                    // document.addEventListener('mouseup', mouseup)
                }
            })
        })
    }
})

function mousemove(event){
    let move = new Vector(event.offsetX, event.offsetY)
    point.setV1(move).draw()
    shape.draw()
}

function mouseup(){
    document.removeEventListener('mousemove', mousemove)
    document.removeEventListener('mouseup', mouseup)
}

