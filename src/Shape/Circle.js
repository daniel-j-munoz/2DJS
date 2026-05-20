import Shape from "./Shape.js"
import svg from "../svg.js"
import Box from "./Box.js"

export default class Circle extends Shape {
    // This would also be used to construct circles.
    // for the art or whatever

    static objects = []
    static selected = []
    static type = 1
    static count = 0
    static SIZE = 20
    static color = 'rgba(0, 0, 0, 0)'
    size // Diameter 
 
    constructor(parent, point, size){
        super(parent)
        Circle.objects.push(this)
        this.color = Circle.color
        this.size = size
        this.v1 = point 
        this.v2 = point

        let circle = document.createElementNS("http://www.w3.org/2000/svg", "circle")
        this.setId(Circle.type, Circle.count)
        circle.setAttribute('id', this.id)
        Circle.count++
        svg.appendChild(circle)        
    }

    draw(){
        let circle = document.getElementById(this.id)
        circle.setAttribute('cx', `${this.v1.x}`)
        circle.setAttribute('cy', `${this.v1.y}`)
        circle.setAttribute('r', `${this.size / 2}`)
        circle.setAttribute('fill', this.color)
        return this
    }

    clear(){
        let circle = document.getElementById(this.id)
        circle.setAttribute('r', `${0}`)
    }

    delete() {
        let burb = document.getElementById(this.id)
        if(burb instanceof Node){
            svg.removeChild(burb)
        }
        Circle.objects.splice(Circle.objects.indexOf(this), 1)
    }

    /**
     * Point in circle? 
     * 
     * this should call the clicked method...
     * @param {*} mouse 
     * @returns 
     */
    static point(mouse){
        // Issue w/ overlapping circles
        Circle.objects.forEach(shape => {
            let change = Math.sqrt(
                Math.pow(mouse.y - shape.v1.y, 2) +
                Math.pow(mouse.x - shape.v1.x, 2)
            )
            if(change <= shape.size/2){
                return shape
            }
        })

        return null
    }

    /**
     * Was the circle pressed? 
     * @param {*} mouse 
     * @returns 
     */
    clicked(mouse){
        let change = Math.sqrt((mouse.y - this.v1.y)**2 + (mouse.x - this.v1.x)**2)
        if(change <= this.size / 2){
            return this
        } else {
            return null
        }

    }

}