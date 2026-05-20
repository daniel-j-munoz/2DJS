import Shape from "./Shape.js"
import svg from "../svg.js"

class Line extends Shape {
    static objects = []
    static type = 2
    static count = 0
    size = 1.5

    /**
     * 
     * @param {*} parent Optional
     */
    constructor(parent, v1, v2){
        
        super(parent)
    
        Line.objects.push(this)
        this.v1 = v1 
        this.v2 = v2
        let line = document.createElementNS("http://www.w3.org/2000/svg", "line")
        this.setId(Line.type, Line.count)
        line.setAttribute('id', this.id)
        svg.appendChild(line)
        Line.count++

        this.color = 'blue'
    }

    draw(){
        let line = document.getElementById(this.id)
        line.setAttribute('x1', `${this.v1.x}`)
        line.setAttribute('y1', `${this.v1.y}`)
        line.setAttribute('x2', `${this.v2.x}`)
        line.setAttribute('y2', `${this.v2.y}`)
        line.setAttribute('stroke', this.color) 
        line.setAttribute('stroke-width', `${this.size}`) 
        return this
    }

    clear(){
        let line = document.getElementById(this.id);
        line.setAttribute('x1', '0');
        line.setAttribute('y1', '0');
        line.setAttribute('x2', '0');
        line.setAttribute('y2', '0');
        line.setAttribute('stroke-width', '0');        
    }

    static clear(){
        Line.objects.forEach(line => {
            line.clear()
        })
    }

    delete(){
        svg.removeChild(document.getElementById(this.id))
        Line.objects.splice(Line.objects.indexOf(this), 1)
    }
}

export default Line