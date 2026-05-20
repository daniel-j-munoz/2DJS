import Vector from "../../Vector.js"
import Polygon from "../../Shape/Polygon.js"
import State from "../State.js"
import Box from "../../Shape/Box.js"
import Rectangle from "../../Shape/Rectangle.js"
import Slider from "../../Shape/UI/Slider.js"
import Circle from "../../Shape/Circle.js"

// if in poinpt mode, then display points of shape


let down, shape

document.addEventListener('mousedown', function(event) {
    down = new Vector(event.offsetX, event.offsetY)

    if(
        event.button === 0 && State.state === State.states.polygon && 
        !event.shiftKey && clickedSpace(down)
    ){ 
        // Create a method called... clicked space?? as in empty space
        shape = new Polygon(null, down, down, Polygon.defaultPoints)
        shape.draw()
        document.addEventListener('mousemove', mousemove)
        document.addEventListener('mouseup', mouseup)
    
    }   
});

function mousemove(event){
    console.log("...") 
    shape.v2 = new Vector(event.offsetX, event.offsetY)
    shape.calculate()
    shape.draw()
}

function mouseup(event){
    let up = new Vector(event.offsetX, event.offsetY)
    let change = up.minus(down)

    if(change.x > 30 && change.y > 30 && change.magnitude() > 100){
        console.log("+")
        Box.clear()
        let box = new Box(Polygon.sequence())
        box.draw()







        let xs = Slider.objects[0]
        let ys = Slider.objects[1]

        xs.setValue(box.v1.x)
        xs.knob.draw()

        ys.setValue(box.v1.y)
        ys.knob.draw()





        
    } else {
        console.log('-')
        Box.clear()
        shape.delete()
    }

    document.removeEventListener('mousemove', mousemove)
    document.removeEventListener('mouseup', mouseup)
}

export function clickPoint(){
    let box = Box.get(Polygon.sequence())
    let point = null
    if(box instanceof Box){
        point = box.findPoint(down)
    } 
    if(point instanceof Array){
        return true
    } else {
        return false
    }
}

/**
 * Did the user click empty space? 
 * @returns 
 */
export function clickedSpace(mouse){
    if(!Polygon.point(mouse) && !clickPoint() && Rectangle.point(mouse) === null){
        // if(Circle.point(mouse) === null){

        // }
        return true
    } else {
        console.log('Woo Hoo!')
        return false
    }
}