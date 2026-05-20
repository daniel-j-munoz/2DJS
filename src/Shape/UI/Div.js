import Rectangle from "../Rectangle.js"
import Vector from "../../Vector.js"
import svg from "../../svg.js"


// at this point bro... i am making my own slider... 



// i will not handle exceptions, becuase it is a fucking NIGHTMARE
// just follow the bounds of things... it's pretty straightfoward
class Div extends Rectangle { // Wrapper class of Rectangle
    
    // shape
    static shapes = new Map()
    // Basically v1 relative to the parent
    west
    north 
    
    /**
     * Negative width and height are valid
     * They are in terms of perctange
     * West and East are complementary to each other
     * you can also subtract west spacing...
     * @param {*} parent 
     * @param {*} v1 
     * @param {*} param2 
     * @param {*} param3 
     */
    constructor(parent, v1, offset, ratio){

        super(parent, v1, v1)

        let space = new Vector(window.innerWidth, window.innerHeight)
        if(parent !== null){
            space = parent.size() 
        }

        // offset = offset.scale(1/100).scale(space)
        ratio = ratio.scale(1/100).hadamard(space)

        this.v1 = v1.plus(offset)
        this.v2 = this.v1.plus(ratio)
    }

    text(myText){
        let baby = document.getElementById(this.id + 'text') 
        if(baby instanceof Node){
            baby.textContent = myText
        } else {
            let jerry = document.createElementNS("http://www.w3.org/2000/svg", "text")
            jerry.setAttribute('id', this.id + 'text')
            jerry.setAttribute("x", this.v1.x + this.size().x / 2)
            jerry.setAttribute("y", this.v1.y + this.size().y / 2)
            jerry.setAttribute("text-anchor", "middle")
            jerry.setAttribute("dominant-baseline", "middle")
            jerry.setAttribute('fill', 'white')
            jerry.textContent = myText
            svg.appendChild(jerry)
        }
    }
}

export default Div