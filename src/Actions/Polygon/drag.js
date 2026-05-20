import Vector from "../../Vector.js"
import Polygon from "../../Shape/Polygon.js"
import Box from "../../Shape/Box.js";
import Shape from "../../Shape/Shape.js";
import Mass from "../../Mass.js";

let shape, move, pastMove

document.addEventListener('mousedown', function(event) {
    shape = Polygon.point(new Vector(event.offsetX, event.offsetY)) 

    if(event.button === 0 && shape instanceof Polygon){
        let group = false
        for(let i = 0; i < Polygon.selected.length; i++){
            if(shape === Polygon.selected[i]){
                group = true
            }
        }
    
        if(!group){
            Polygon.selected = []
            Polygon.selected.push(shape)
            Box.clear()
            Box.get(Polygon.sequence()).draw()
        }
        
        pastMove = new Vector(event.offsetX, event.offsetY)
        document.addEventListener('mousemove', mousemove)
        document.addEventListener('mouseup', mouseup)
    } else {
        // // If clicked empty space
        // let box = Box.get(Polygon.sequence())
        // if(box instanceof Box){

        //     // and you did not click any of the rectangle gui's
        //     if(!box.findPoint(new Vector(event.offsetX, event.offsetY))){
        //         Polygon.selected = []
        //     }
        // }
    }
});

function mousemove(event){
    console.log("...")     
    move = new Vector(event.offsetX, event.offsetY)
    let change = move.minus(pastMove)

    Mass.drag(change)

    pastMove = move
}

function mouseup(){
    document.removeEventListener('mousemove', mousemove)
    document.removeEventListener('mouseup', mouseup)
}