import Polygon from "../Shape/Polygon.js"

// this would go under Actions/UI
class State {
    static state = 0 
    static states = {
        polygon: 0,
        points: 1,
        bezier: 2,
    };
    
}
export default State

//  function mousedown(event){

//     // instead of attaching collision. 
//     // iterate through all div shapes, if collided
//     // check if they have a state field or something 
//     // then adopt that state field . 
//     state = i
//     switch(i){
//         case States.polygon:
//             console.log("Polygon")
//             break
//         case States.star: 
//             console.log("Star")
//             break
//         case States.bezier: 
//             console.log("Bezier")
//             break
//         case States.points:
//             console.log("Points")

//             points(true)
//             break
//     }


//     // if(i !== States.points){
//     //     points(false)

//     //     // Polygon.selected = []
//     //     // let box = Box.get(Polygon.sequence)
//     //     // if(box instanceof Box){

//     //     // }
//     //     new Box(Polygon.sequence()).build()

//     // }


    
// }

// function points(visible){
//     if(visible){
//         for(let i = 0; i < Polygon.selected.length; i++){
//             for(let j = 0; j < Polygon.selected[i].points.length; j++){
//                 let mike = Polygon.selected[i].points[j]
//                 mike.color = 'black'
//                 mike.size = 5
//                 mike.draw()
//             }
//         }
//     } else {
//         for(let i = 0; i < Polygon.selected.length; i++){
//             for(let j = 0; j < Polygon.selected[i].points.length; j++){
//                 Polygon.selected[i].points[j].clear()
//             }
//         }
//     }
// }