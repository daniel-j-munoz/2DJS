import Mass from "../../../Mass.js"
import Box from "../../../Shape/Box.js"
import Circle from "../../../Shape/Circle.js"
import Polygon from "../../../Shape/Polygon.js"
import Rectangle from "../../../Shape/Rectangle.js"
import Shape from "../../../Shape/Shape.js"
import Slider from "../../../Shape/UI/Slider.js"
import Vector from "../../../Vector.js"


// Question? is it neccessecary to iterate through all rectangles...
// or perhaps only visit containers w/ sliders.... this sounds messy
// perhaps it's bettr to use hash tables. if '50' does not exist
// then there are no sliders... else, go through all the sliders.. 


// Obtain sliders via hashtable if they exist that is...
// then check if the mouse is clicking them... 

let track

// Adjust any slider 
document.addEventListener('mousedown', function(event){
    track = Slider.clicked(new Vector(event.offsetX, event.offsetY))

    if(track instanceof Slider){
        // Access by hash table instead... Then check for collisoins of those
        // If slider sizes are constant, we can exploit by unit conversion O(1)
        calculate()
        document.addEventListener('mousemove', mousemove)
        document.addEventListener('mouseup', mouseup)
    }
})

function mousemove(){
    calculate()
}

function mouseup(){
    document.removeEventListener('mousemove', mousemove)
    document.removeEventListener('mouseup', mouseup)
}

function calculate(){
    let box = Box.get(Polygon.sequence()) 
    if(box instanceof Box){
        let point
        let index = track.id.substring(1, track.id.length)
        switch(index){
            case '0': 
                point = new Vector(track.getValue(), box.v1.y)
                break
            case '1': 
                point = new Vector(box.v1.x, track.getValue())
                break
        }
        
        if(index === '0' || index === '1'){
            Mass.drag(point.minus(box.v1))
        }
    }
}