import Box from "../Shape/Box.js";
import Polygon from "../Shape/Polygon.js";
import Vector from "../Vector.js";

document.addEventListener('mousemove', function(event) {

    document.body.style.cursor = 'default'
    
    let shape = Box.get(Polygon.sequence())
    if(shape instanceof Box){
        let point = shape.findPoint(new Vector(event.offsetX, event.offsetY))
        if(point instanceof Array){
            let index = point[1]
            switch(index) {
                case 0:
                    document.body.style.cursor = 'pointer';
                    break;
                case 1:
                    document.body.style.cursor = 'pointer';
                    break;
                case 2:
                    document.body.style.cursor = 'pointer';
                    break;
                case 3:
                    document.body.style.cursor = 'pointer';
                    break;
                case 4:
                    document.body.style.cursor = 'nw-resize';
                    break;
                case 5:
                    document.body.style.cursor = 'ne-resize';
                    break;
                case 6:
                    document.body.style.cursor = 'se-resize';
                    break;
                case 7:
                    document.body.style.cursor = 'sw-resize';
                    break;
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
                default:
                    document.body.style.cursor = 'default';
                    break;
            }
        }
    }

});
