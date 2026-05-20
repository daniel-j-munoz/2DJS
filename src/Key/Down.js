import State from "../Actions/State.js"
import Box from "../Shape/Box.js"
import Polygon from "../Shape/Polygon.js"

document.addEventListener('keydown', function(event){
    event.stopImmediatePropagation()

    if (event.target.tagName === 'INPUT' || event.target.tagName === 'TEXTAREA') {
        return;
    }

    // State
    for(let i = 1; i <= 9; i++){
        if(event.key === `${i}`){
            State.state = i - 1
        }
    }

    // Points
    if(Polygon.selected.length > 0){
        if (event.key === 'ArrowDown') {
            points(-1)
        } else if (event.key === 'ArrowUp') {
            points(1)
        }
    }
    
    // Select All
    if(event.metaKey && event.key === 'a' && Polygon.selected.length > 0){ 
        Polygon.selected = []
        for(let i = 0; i < Polygon.objects.length; i++){
            Polygon.selected.push(Polygon.objects[i]) 
        }

        Box.clear() 
        let box = Box.get(Polygon.sequence())
        if(box instanceof Box){
            box.calculate()
        } else {
            box = new Box(Polygon.sequence())
        }
        box.draw()
    }

    // Delete
    if(event.key === 'Backspace'){ 
        // Box... Need to delete sub boxes as well
        let box = Box.get(Polygon.sequence())
        box.delete()

        // Polygons
        for(let i = 0; i < Polygon.selected.length; i++){
            Polygon.selected[i].delete() 
        }
    } 
})

/**
 * Add or decrease points by a certain quanity
 * @param {*} */ 
function points (amount){

    let length = Polygon.defaultPoints
    length = length + amount 
    if(valid(length) && inBounds(amount)){
        Polygon.defaultPoints = length
        for(let i = 0; i < Polygon.selected.length; i++){
            let shape = Polygon.selected[i] 
            length = shape.points.length + amount
            if(valid(length)){
                shape.points.length = length
                shape.calculate()
                shape.draw()
            }
        }
    }   
}

function valid(length){
    if(length >= 3 && length <= Polygon.MAX_VERTICIES){
        return true
    } else {
        return false
    }
}   

/**
 * All selected shapes must remain in bounds
 * 
 * @param {*} amount 
 */
function inBounds(amount){
    let length
    for(let i = 0; i < Polygon.selected.length; i++){
        length = Polygon.selected[i].points.length + amount
        return valid(length)
    }
}








// function triangulatePolygon(shape){

//     let hue = 0 // to 360 
//     let increment = 360 / shape.points.length

//     // Center
//     let sum = new Vector(0, 0)
//     for(let i = 0; i < shape.points.length; i++){
//         sum = sum.plus(shape.points[i])
//     }
//     let center = sum.scale(1/shape.points.length)

//     for(let i = 0; i < shape.points.length; i++){
        

//         // Triangle Points
//         let triangle = new Polygon(null)
//         triangle.points.push(center)
//         triangle.points.push(shape.points[i])
//         // V2
//         if(i === shape.points.length - 1){
//             triangle.points.push(shape.points[0])
//         } else {
//             triangle.points.push(shape.points[i + 1])
//         }

//         // Sub Bounding Box
//         let minX = 10000
//         let minY = 10000
//         let maxX = -10000
//         let maxY = -10000
        
//         for (let i = 0; i < triangle.points.length; i++) {

//             let point = triangle.points[i]
//             if(point.x < minX){
//                 minX = point.x
//             } if(point.x > maxX){
//                 maxX = point.x
//             } if(point.y < minY){
//                 minY = point.y
//             } if(point.y > maxY){
//                 maxY = point.y
//             }
//         }

//         triangle.setDiagonal(
//             new Vector(minX, minY), 
//             new Vector(maxX, maxY)
//         )
        
//         triangle.color = 'hsl(' + hue + ', 100%, 50%)'
//         hue += increment

//         triangle.draw()

//     }

//     shape.delete()
// }

// if(event.key === 't'){
//     console.log("Triangulated")

//     // Creation of triangles overwrite thigns
//     let mimo = []

//     for(let i = 0; i < Polygon.selected.length; i++){
//         mimo.push(Polygon.selected[i])
//     }

//     for(let i = 0; i < mimo.length; i++){
//         triangulatePolygon(mimo[i])
//     }    
// }
