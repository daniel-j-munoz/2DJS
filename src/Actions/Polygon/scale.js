import Box from "../../Shape/Box.js"
import Vector from "../../Vector.js"
import Polygon from "../../Shape/Polygon.js"
import Mass from "../../Mass.js"

let index, scale, pivot, pastMove, move

document.addEventListener('mousedown', function(event){
    pastMove = new Vector(event.offsetX, event.offsetY)

    let box = Box.get(Polygon.sequence())
    if(box instanceof Box){
        let point = box.findPoint(pastMove)
        if(event.button === 0 && !event.shiftKey && point instanceof Array){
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
    getPivot()
    getScale()
    Mass.scale(scale, scale, pivot) 

    pastMove = move
}

function mouseup(){
    document.body.style.cursor = 'default'
    document.removeEventListener('mousemove', mousemove)
    document.removeEventListener('mouseup', mouseup)
}

function getPivot(){
    let box = Box.get(Polygon.sequence())  

    switch(index){
        case 4:
            document.body.style.cursor = 'nw-resize'
            pivot = box.v2
            break
        case 5: 
            document.body.style.cursor = 'ne-resize'
            pivot = box.v4()
            break
        case 6:
            document.body.style.cursor = 'se-resize'
            pivot = box.v1
            break
        case 7: 
            document.body.style.cursor = 'sw-resize'
            pivot = box.v3()
            break
    }
}

function getScale(){
    let current = move.minus(pastMove).magnitude()
    let initial = pastMove.minus(pivot).magnitude()
    let ratio = current/initial
    if(move.minus(pivot).magnitude() < initial){
        ratio = -Math.abs(ratio)
    } else if(current){
        ratio = Math.abs(ratio)
    }
    scale = (1 + ratio)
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