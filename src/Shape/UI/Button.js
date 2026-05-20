import Div from "./Div.js";



export class Button extends Div{

    static objects = []

    static type = 6
    static count = 0

    constructor(parent, v1, offset, ratio){
        super(parent, v1, offset, ratio)

        Button.objects.push(this)
        let jerry = document.getElementById(this.id)
        this.setId(Button.type, Button.count)
        jerry.setAttribute('id', this.id)
        Button.count++
    }


    /**
     * Was a button pressed? 
     * @param {*} mouse 
     * @returns 
     */
    static pressed(mouse){
        for(let i = 0; i < Button.objects.length; i++){
            let button = Button.objects[i]
            if(
                ((mouse.x >= button.v1.x) !== (mouse.x >= button.v2.x)) && 
                ((mouse.y >= button.v1.y) !== (mouse.y >= button.v2.y))
            ){
                return button
            }
        }

        return null
    }
}