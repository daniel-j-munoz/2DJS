// the only downside is that you can't flip images...

import Box from "../../Shape/Box.js"
import Vector from "../../Vector.js"
import Polygon from "../../Shape/Polygon.js"
import Mass from "../../Mass.js"

let index, xStretch, yStretch, pivot, pastMove, move




document.addEventListener('mousedown', function(event){
    pastMove = new Vector(event.offsetX, event.offsetY)

    let box = Box.get(Polygon.sequence())
    if(box instanceof Box){
        let point = box.findPoint(pastMove)
        if(event.button === 0 && point instanceof Array){
            index = point[1]
            if(index >= 8 && index < 12){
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
    if(index === 9 || index === 10){ // East or South
        pivot = Box.get(Polygon.sequence()).v1
    } else if(index === 8 || index === 11){ // West or North
        pivot = Box.get(Polygon.sequence()).v2
    }
    calculate()
    Mass.scale(xStretch, yStretch, pivot)     
    
    pastMove = move
}

function mouseup(){
    document.body.style.cursor = 'default'
    document.removeEventListener('mousemove', mousemove)
    document.removeEventListener('mouseup', mouseup)
}

/**
 * Division by zero or some sort of annoying exception
 * @returns X & Y stretch factors
 */
function calculate(){

    let current, initial, scale
    if(index === 9 || index === 11){ // East or West
        current = move.minus(pastMove).x
        initial = pastMove.minus(pivot).x
        scale = 1 + (current / initial) // Current Distance / Initial Distance   
        xStretch = scale
        yStretch = 1
    } else if(index === 8 || index === 10){ // South or North
        current = move.minus(pastMove).y
        initial = pastMove.minus(pivot).y
        scale = 1 + (current / initial) // Current Distance / Initial Distance    
        yStretch = scale
        xStretch = 1 
    }
}

function mouseTheme(){
    switch(index){
        case 8:
            document.body.style.cursor = 'n-resize'
            break
        case 9: 
            document.body.style.cursor = 'e-resize'
            break
        case 10:
            document.body.style.cursor = 's-resize'
            break
        case 11: 
            document.body.style.cursor = 'w-resize'
            break
    }
}