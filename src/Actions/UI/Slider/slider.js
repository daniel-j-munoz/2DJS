import Mass from "../../../Mass.js"
import Box from "../../../Shape/Box.js"
import Circle from "../../../Shape/Circle.js"
import Polygon from "../../../Shape/Polygon.js"
import Rectangle from "../../../Shape/Rectangle.js"
import Shape from "../../../Shape/Shape.js"
import Vector from "../../../Vector.js"
import Slider from '../../../Shape/UI/Slider.js'


// Question? is it neccessecary to iterate through all rectangles...
// or perhaps only visit containers w/ sliders.... this sounds messy
// perhaps it's bettr to use hash tables. if '50' does not exist
// then there are no sliders... else, go through all the sliders.. 


// Obtain sliders via hashtable if they exist that is...
// then check if the mouse is clicking them... 

let move, pastMove
let track, knob

// Adjust any slider 
document.addEventListener('mousedown', function(event){
    pastMove = new Vector(event.offsetX, event.offsetY)
    track = Slider.clicked(pastMove)

    if(track instanceof Slider){
        knob = track.knob.clicked(pastMove)
        if(!(knob instanceof Circle)){
            track.knob.v1.x = pastMove.x 
            track.knob.draw()
        }
        document.addEventListener('mousemove', mousemove)
        document.addEventListener('mouseup', mouseup)
    }
})

function mousemove(event){
    move = new Vector(event.offsetX, event.offsetY)
    if(knob instanceof Circle){
        let change = move.minus(pastMove)
        change.y = 0
        knob.drag(change)
    } else {
        track.knob.v1.x = move.x
    }

    boundsException()
    track.knob.draw()
    pastMove = move
}

function mouseup(){
    document.removeEventListener('mousemove', mousemove)
    document.removeEventListener('mouseup', mouseup)
}

function boundsException(){
    let left = Math.min(track.v1.x, track.v2.x)
    let right = Math.max(track.v1.x, track.v2.x)

    if(move.x < left + (track.knob.size/2)){
        track.knob.v1.x = track.v1.x + (track.knob.size / 2) 
    } else if(move.x > right - (track.knob.size/2)){
        track.knob.v1.x = track.v2.x - (track.knob.size / 2)
    } 
}