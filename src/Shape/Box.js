import Vector from "../Vector.js"
import Circle from "./Circle.js"
import Shape from "./Shape.js"
import Polygon from "./Polygon.js"
import svg from "../svg.js"

// Bounding Box
class Box extends Shape {
    static objects = []
    static count = 0
    static type = 0
    static sequences = new Map()
    sequence

    /**
     * Return Box via identification
     * @param {*} combination 
     * @returns 
     */
    static get(combination){
        // Zero collisions thanks to well written hash function by js 
        return Box.sequences.get(combination) || null
    }

    constructor(sequence){
        super(null) 
        Box.objects.push(this) 
        Box.sequences.set(sequence, this)
        this.sequence = sequence

        let mimo = document.createElementNS("http://www.w3.org/2000/svg", "polygon")
        this.setId(Box.type, Box.count)
        mimo.setAttribute('id', this.id)
        mimo.setAttribute('fill', 'black')
        svg.appendChild(mimo)
        Box.count++
        this.calculate()

    }

    calculate(){ 

        let minX = Infinity
        let minY = Infinity
        let maxX = -Infinity
        let maxY = -Infinity

        let combos = Vector.nCr(Polygon.selected)
        let box = Box.get(Polygon.sequence())
        let pivot = box.v2.minus(box.v1).scale(1/2)
        
        for (let i = 0; i < Polygon.selected.length; i++) {
            let shape = Polygon.selected[i]


            let angle = 0

            // for(let x = 0; x < combos.length; x++){
            //     if(combos[x].includes(shape.id)){
            //         angle += Box.get(combos[x]).angle
            //     }
            // }

            // shape.rotate(-angle, pivot)



            let points = [
                shape.v1, 
                shape.v2, 
                shape.v3(),
                shape.v4()
            ];

            for (let j = 0; j < points.length; j++) {
                let point = points[j]
                
                if (point.x < minX) {
                    minX = point.x
                } if (point.y < minY) {
                    minY = point.y
                } if (point.x > maxX) {
                    maxX = point.x
                } if (point.y > maxY) {
                    maxY = point.y
                }
            }
            // shape.rotate(angle, pivot)
        }

        this.v1 = new Vector(minX, minY)
        this.v2 = new Vector(maxX, maxY)

        // Rotation. Also defines rectangle/lines [0, 4)
        let size = 40
        Circle.color = 'grey'
        this.points[0] = new Circle(null, this.v1, size)
        this.points[1] = new Circle(null, this.v3(), size)
        this.points[2] = new Circle(null, this.v2, size)
        this.points[3] = new Circle(null, this.v4(), size)

        // Scaling [4, 8)
        size = 20
        Circle.color = 'white'
        this.points[4] = new Circle(null, this.v1, size)
        this.points[5] = new Circle(null, this.v3(), size)
        this.points[6] = new Circle(null, this.v2, size)
        this.points[7] = new Circle(null, this.v4(), size)

        // Stretching [8, 12)
        for(let i = 0; i < 4; i++){
            let point = this.points[i].v1
            let nextPoint = this.points[(i + 1) % 4].v1
            let change = nextPoint.minus(point).scale(1/2)
            this.points[8 + i] = new Circle(null, point.plus(change), size)
        }
    }  

    draw(){ 
        // Rectangle ------------------------------
        let points = []
        for(let i = 0; i < 4; i++){
            points.push(`${this.points[i].v1.x},${this.points[i].v1.y}`)
        } 

        let mimo = document.getElementById(this.id)
        mimo.setAttribute("points", points.join(" "))
        mimo.setAttribute("fill", "rgba(0, 0, 0, 0)")
        mimo.setAttribute("stroke", "hsl(0, 0%, 10%)");
        mimo.setAttribute("stroke-width", "2")

        // Points ---------------------------------
        for(let i = 0; i < this.points.length; i++){
            this.points[i].draw()
        }
    }

    delete(){
        Box.sequences.delete(this.sequence)
        
        for(let i = 0; i < this.points.length; i++){
            this.points[i].delete()
        }
        let nip = document.getElementById(this.id)
        if(nip instanceof Node){
            svg.removeChild(nip)
        }
        Box.objects.splice(Box.objects.indexOf(this), 1)
    }

    static clear(){
        for(let i = 0; i < Box.objects.length; i++){
            Box.objects[i].clear()
        }
    }

    clear(){
        let points = []
        let mimo = document.getElementById(this.id)
        mimo.setAttribute("points", points.join(" "))

        for(let i = 0; i < this.points.length; i++){
            this.points[i].clear() 
        }
    }

    /**
     * Point inside circle?
     * @param {*} mouse 
     * @returns [shape, index]
     */
    findPoint(mouse){
        // Issue w/ overlapping circles
        for(let i = this.points.length - 1; i > -1; i--){
            let shape = this.points[i]
            let point = shape.v1
            let change = Math.sqrt((mouse.y - point.y)**2 + (mouse.x - point.x)**2)
            if(change <= shape.size / 2){
                return [shape, i]
            } 
        }

        return null
    }
}

export default Box