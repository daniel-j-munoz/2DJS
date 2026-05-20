// import Polygon from "../Shape/Polygon.js";
// import Vector from "../Vector.js";
// import Box from "../Shape/Box.js";

// // Add boundaries

// document.addEventListener('wheel', function(event){
//     let mouse = new Vector(-event.deltaX, -event.deltaY)

//     Polygon.objects.forEach(polygon => {
//         polygon.drag(mouse)
//         polygon.draw(mouse)
//     })

//     Box.objects.forEach(box => {
//         box.drag(mouse)
//     })

//     let box = Box.get(Polygon.sequence())
//     if(box instanceof Box){
//         box.draw()
//     }
// })