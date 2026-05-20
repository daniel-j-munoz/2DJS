import Mass from "../../../Mass.js"
import Box from "../../../Shape/Box.js"
import Circle from "../../../Shape/Circle.js"
import Polygon from "../../../Shape/Polygon.js"
import Rectangle from "../../../Shape/Rectangle.js"
import Shape from "../../../Shape/Shape.js"
import Slider from "../../../Shape/UI/Slider.js"
import Vector from "../../../Vector.js"

let track

document.addEventListener('mousedown', function(event){
    track = Slider.clicked(new Vector(event.offsetX, event.offsetY))

    if(track instanceof Slider){
        calculate()
        document.addEventListener('mousemove', mousemove)
        document.addEventListener('mouseup', mouseup)
    }
})

function mousemove(event){
    calculate()
}

function mouseup(){
    document.removeEventListener('mousemove', mousemove)
    document.removeEventListener('mouseup', mouseup)
}

function calculate(){
    let box = Box.get(Polygon.sequence()) 
    if(box instanceof Box){
        switch(track.id.substring(1, track.id.length)){
            case '2': 
                Mass.rotate(track.getValue() - box.angle, box.v1.plus(box.v2).scale(1/2))
                break
        }
    }
}

