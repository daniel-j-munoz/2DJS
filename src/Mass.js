import Polygon from "./Shape/Polygon.js"
import Box from "./Shape/Box.js"
import Vector from "./Vector.js"
import Slider from "./Shape/UI/Slider.js"
import Shape from "./Shape/Shape.js"
import Line from "./Shape/Line.js"

/**
 * Mass operations
 */
export default class Mass {
    static drag(change){
        Polygon.selected.forEach(shape => {
            shape.drag(change).draw()
            shape.points.forEach(point => {
                point.draw()
            })
        })

        // Drag Boxes
        let combinations = Vector.nCr(Polygon.selected)
        for(let i = 0; i < combinations.length; i++){
            let box = Box.get(combinations[i])
            if(box instanceof Box){ 
                box.drag(change)
            } 
        }

        // Access slider by id via hash table 
        // and setValue() 
    
        let box = Box.get(Polygon.sequence())
        box.draw()


        let xs = Slider.objects[0]
        let ys = Slider.objects[1]

        xs.setValue(box.v1.x)
        xs.knob.draw()

        ys.setValue(box.v1.y)
        ys.knob.draw()

        slopeSnap(Math.PI/12, 50)


    }

    static rotate(angle, pivot){

        let draw = true

        // Rotate selected polygons
        for(let i = Polygon.selected.length - 1; i > -1; i--){
            let bbb = Polygon.selected[i]
            bbb.rotate(angle, pivot) 
            if(draw){
                bbb.draw()
            }

            bbb.points.forEach(point => {
                if(draw){
                    point.draw()
                }
            })            
        }

        // Rotate all boxes
        let combinations = Vector.nCr(Polygon.selected)
        combinations.forEach(combination => {
            let box = Box.get(combination)
            if (box instanceof Box) {
                box.rotate(angle, pivot)
            }
        });

        // Display 
        let box = Box.get(Polygon.sequence())
        if(draw){
            box.draw()
        }

        let rs = Slider.objects[2]
        rs.setValue((box.angle % (rs.range) + rs.range) % rs.range);
        if(draw){
            rs.knob.draw()
        }

        slopeSnap(Math.PI/12, 50)
        
    }

    static scale(x_factor, y_factor, pivot){
        let angle = Box.get(Polygon.sequence()).angle

        // Polygons
        for(let i = 0; i < Polygon.selected.length; i++){
            let shape = Polygon.selected[i]
            shape.rotate(-angle, pivot)
            shape.stretch(x_factor, y_factor, pivot)
            shape.rotate(angle, pivot)


            shape.draw()
        }

        // Boxes
        let combos = Vector.nCr(Polygon.selected)
        for(let i = 0; i < combos.length; i++){
            let shape = Box.get(combos[i])
            if(shape instanceof Box){
                shape.rotate(-angle, pivot)
                shape.stretch(x_factor, y_factor, pivot)
                shape.rotate(angle, pivot)
            }
        }

        Box.get(Polygon.sequence()).draw()  
        
                slopeSnap(Math.PI/12, 50)

    }


}



// Either through angle or slope. 
/**
 * Ironically the degree of snap is measured in radians
 * @param {*} degree 
 * @param {*} distanceThreshold 
 */
function slopeSnap(degree, distanceThreshold) {
    Line.clear()      

    // Get all polygon instances
    const polygons = Polygon.objects;
  
    // Iterate through all polygon pairs
    for (let i = 0; i < polygons.length; i++) {
      for (let j = i + 1; j < polygons.length; j++) {
        const polygon1 = polygons[i]
        const polygon2 = polygons[j];
  
        // Iterate through all edges in polygon1
        for (let k = 0; k < polygon1.points.length; k++) {
          const p1 = polygon1.points[k].v1
          const p2 = polygon1.points[(k + 1) % polygon1.points.length].v1
  
          // Calculate the edge slope
          const slope1 = (p2.y - p1.y) / (p2.x - p1.x);
  
          // Iterate through all edges in polygon2
          for (let l = 0; l < polygon2.points.length; l++) {
            const p3 = polygon2.points[l].v1
            const p4 = polygon2.points[(l + 1) % polygon2.points.length].v1
  
            // Calculate the edge slope
            const slope2 = (p4.y - p3.y) / (p4.x - p3.x);
  
            // Check if the slopes are within the angle tolerance
            if (Math.abs(slope1 - slope2) <= degree) {
              // Calculate the distance between the edges
              
              let A = p2.plus(p1).scale(1/2)
              let B = p4.plus(p3).scale(1/2)

              // Check if the edges are within the distance threshold
              if (B.minus(A).magnitude() <= distanceThreshold) {
                console.log("Boo Yah!")

                let y_intercept2 = p3.y - slope2*p3.x
                new Line(
                    null, 
                    new Vector(0, y_intercept2), 
                    new Vector(window.innerWidth, slope2*window.innerWidth + y_intercept2)
                ).draw()

                // Determine wheter we are messing w/ polygon 1 or 2 
                // via selection array in Polygon 
                // Rotate them so that there slopes are exact essentially snapping
                let edge1 = p2.minus(p1)
                let edge2 = p3.minus(p4)
                let angle = Math.acos(
                    edge2.dot(edge1) / 
                    (edge2.magnitude() * edge1.magnitude())
                )
 
                if(Polygon.selected.includes(polygon1)){
                    polygon1.rotate(angle, p1.plus(p2).scale(1/2)).draw() 
                } else {
                    polygon2.rotate(angle, p4.plus(p3).scale(1/2)).draw() 
                }               
              
                return true
              }
            }
          }
        }
      }
    }
    return false
}