import Polygon from "../../../Shape/Polygon.js"
import { Button } from "../../../Shape/UI/Button.js"
import Vector from "../../../Vector.js"
import State from "../../State.js"


document.addEventListener('mousedown', function (event){

    let button = Button.pressed(new Vector(event.offsetX, event.offsetY))
    if(button instanceof Button){

        switch(button.id.substring(1, button.id.length)){
            case '0': 
                console.log("State 0")
                State.state = 0
                // Polygon...
                togglePoints(false)
                break 
            case '1':
                console.log("State 1")
                State.state = 1
                // Display points of all selcted shapes... 
                togglePoints(true)
                break 

        }

    } else {

    }
})

/**
 * True or false
 * @param {*} state 
 */
function togglePoints(state){
    let color = 'rgba(0, 0, 0, 0)'
    if(state){
        color = 'blue'
    }
    Polygon.objects.forEach(shape => {
        shape.points.forEach(point => {
            point.color = color
            point.draw()
        })
    })
}