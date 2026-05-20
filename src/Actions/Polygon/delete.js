import Box from "../../Shape/Box.js";
import Polygon from "../../Shape/Polygon.js";
import Vector from "../../Vector.js";

document.addEventListener('contextmenu', (event) => {
    event.preventDefault()
    byebye(event)
    document.addEventListener('mousemove', mousemove)
    document.addEventListener('mouseup', mouseup)
});

function mousemove(event){
    byebye(event)
}

function mouseup(){
    document.removeEventListener('mousemove', mousemove)
    document.removeEventListener('mouseup', mouseup)
}

function byebye(event){

    let shape = Polygon.point(new Vector(event.offsetX, event.offsetY))

    if(shape instanceof Polygon){

        // Shape
        Polygon.selected = []
        Polygon.selected.push(shape)
        Box.get(Polygon.sequence()).delete()
        shape.delete()

        // Shape dependent boxes 
        const sequences = Array.from(Box.sequences.keys());
        for (let i = 0; i < sequences.length; i++) {
            if(sequences[i].includes(shape.id)){
                Box.sequences.get(sequences[i]).delete()
            }
        }
    }    
}