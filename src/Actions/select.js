import Box from "../Shape/Box.js";
import Polygon from "../Shape/Polygon.js";
import Rectangle from "../Shape/Rectangle.js"
import Vector from "../Vector.js"
import { clickPoint } from "./Polygon/build.js";

let down, shape

// for slection, you will need to find all the sequences 
// the sub sequence falls w/ in. and change it's angle given
// all the other angles. 

document.addEventListener('mousedown', function mymousedown(event) {

    if (event.button === 0 && event.shiftKey && !clickPoint()) {    
        console.log("?")
        down = new Vector(event.offsetX, event.offsetY)
        shape = new Rectangle(null, down, down)
        
        document.addEventListener('mousemove', mousemove)
        document.addEventListener('mouseup', mouseup)

    }   
});

function mousemove(event){
    console.log("...")
    shape.v2 = new Vector(event.offsetX, event.offsetY)
    shape.draw()
}

function mouseup(event){
    Box.clear()
    shape.delete()

    Polygon.selected = []

    // Select Shapes
    let polygons = shape.polygons()
    if(polygons instanceof Array){
        for(let i = 0; i < polygons.length; i++){
            Polygon.selected.push(polygons[i])
        }

        let box = Box.get(Polygon.sequence())
        if(!(box instanceof Box)){
            box = new Box(Polygon.sequence())
        } else {
            box.calculate()
        }
        box.draw()
    }

    document.removeEventListener('mousemove', mousemove)
    document.removeEventListener('mouseup', mouseup)
}