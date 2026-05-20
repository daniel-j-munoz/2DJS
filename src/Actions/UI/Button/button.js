import { Button } from "../../../Shape/UI/Button.js"
import Vector from "../../../Vector.js"
import { button } from "../../../UI.js"

let jerry, pastJerry

document.addEventListener('mousemove', mousemove)

function mousemove(event){
    jerry = Button.pressed(new Vector(event.offsetX, event.offsetY)) 
    if(jerry instanceof Button){
        jerry.color = button.colorHover
        jerry.draw()
        pastJerry = jerry
    } else if(pastJerry instanceof Button){
        pastJerry.color = button.color 
        pastJerry.draw()
        pastJerry = null
    }
}

document.addEventListener('mousedown', function(event){
    jerry = Button.pressed(new Vector(event.offsetX, event.offsetY)) 
    if(jerry instanceof Button){
        jerry.color = button.colorPressed
        jerry.draw()
        document.removeEventListener('mousemove', mousemove)
        document.addEventListener('mouseup', mouseup)
    }
})

function mouseup(event){
    if(
        ((event.offsetX <= jerry.v1.x) !== (event.offsetX <= jerry.v2.x)) &&
        ((event.offsetY <= jerry.v1.y) !== (event.offsetY <= jerry.v2.y))
    ){
        jerry.color = button.colorHover
        jerry.draw()
    } else {
        jerry.color = button.color
        jerry.draw()
    }
    document.addEventListener('mousemove', mousemove)
    document.removeEventListener('mouseup', mouseup)
}