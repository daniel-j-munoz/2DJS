import Box from "../../Shape/Box.js"
import Vector from "../../Vector.js"
import Polygon from "../../Shape/Polygon.js"

let index, scale, pivot, pastMove, move

document.addEventListener('mousedown', function(event){
    pastMove = new Vector(event.offsetX, event.offsetY)

    let box = Box.get(Polygon.sequence())
    if(box instanceof Box){
        let point = box.findPoint(pastMove)
        if(event.button === 0 && event.shiftKey && point instanceof Array){
            index = point[1]
            if(index >= 4 && index < 8){
                mouseTheme()
                document.addEventListener('mousemove', mousemove)
                document.addEventListener('mouseup', mouseup)
            }
        }
    }
})

function mousemove(event){
    move = new Vector(event.offsetX, event.offsetY)
    mouseTheme()
    calculate()       
    pastMove = move
}

function mouseup(){
    document.body.style.cursor = 'default'
    document.removeEventListener('mousemove', mousemove)
    document.removeEventListener('mouseup', mouseup)
}

function calculate(){ 

    // make sure to recompute sub boxes

    switch(index){
        case 4:
            document.body.style.cursor = 'nw-resize'
            // Polygons
            for(let i = 0; i < Polygon.selected.length; i++){
                let shape = Polygon.selected[i]
                shape.v1 = move
                shape.calculate()
                shape.draw()
            }

            let box = Box.get(Polygon.sequence())
            box.v1 = move
            box.clear() // something's not right here... it's lagging
            box.calculate()
            break
        case 5: 
            document.body.style.cursor = 'ne-resize'
            // How do you set v3 implficity
            // // Polygons
            // for(let i = 0; i < Polygon.selected.length; i++){
            //     let shape = Polygon.selected[i]
            //     shape.v3() = move
            //     shape.draw()
            // }

            // let box = Box.get(Polygon.sequence())
            // box.v1 = move
            break
        case 6:
            document.body.style.cursor = 'se-resize'
            break
        case 7: 
            document.body.style.cursor = 'sw-resize'
            break
    }
    let box = Box.get(Polygon.sequence())
    box.draw()
}

function mouseTheme(){
    switch(index){
        case 4:
            document.body.style.cursor = 'nw-resize'
            break
        case 5: 
            document.body.style.cursor = 'ne-resize'
            break
        case 6:
            document.body.style.cursor = 'se-resize'
            break
        case 7: 
            document.body.style.cursor = 'sw-resize'
            break
    }
}

