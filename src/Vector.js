
import Matrix from "./Matrix.js"

class Vector {

    constructor(x, y){
        this.matrix = new Matrix(1, 2) // 2 x 1
        this.matrix.column([x, y], 0)
        this.x = this.matrix.data[0][0]
        this.y = this.matrix.data[0][1]    
    }


    // Construct a unit vector given an angle
    static unit(angle){
        return new Vector(
            Math.cos(angle),
            Math.sin(angle)
        )
    }

    // Snap onto imaginary rectangle
    snap(){

        let x,y

        if(Math.round(this.x) === 0){
            x = 0
        } else if(this.x > 0 || Math.round(this.x) === 1){
            x = 1
        } else if (this.x < 0 || Math.round(this.x) === -1){
            x = -1
        } else {
            x = 0
        }

        if(Math.round(this.y) === 0){
            y = 0
        } else if(this.y > 0 || Math.round(this.y) === 1){
            y = 1
        } else if (this.y < 0 || Math.round(this.y) === -1){
            y = -1
        } else {
            y = 0
        }

        return new Vector(
            x,
            y
        )
    }


    unit(){

    }

    dot(v){
        return this.x * v.x + this.y * v.y
    }


    magnitude(){
        return Math.sqrt(
            (this.x * this.x) +
            (this.y * this.y)
        )
    }

    plus(v){
        return new Vector(
            this.x + v.x,
            this.y + v.y
        ) 
    }

    minus(v){
        return new Vector(
            this.x - v.x,
            this.y - v.y
        )
    }

    scale(x){
        return new Vector(
            this.x * x,
            this.y * x
        )
    }

    hadamard(v){
        return new Vector(
            this.x * v.x,
            this.y * v.y)
    }

    normal(){
        return(
            new Vector(
                this.y * -1,
                this.x
            )
        )
    }

    // Flip along the y axis
    flipX(){
        return new Vector(
            this.x * -1,
            this.y
        )
    }


    // Transformation Matrices

    rotate(angle){
        // If vector is 2 x 1 
        let A = new Matrix(2, 2)
        A.column([Math.cos(angle), Math.sin(angle)], 0)
        A.column([-Math.sin(angle), Math.cos(angle)], 1)
        A = A.dot(this.matrix)
        return new Vector(A.data[0][0], A.data[0][1]);
    }   

    stretch(x, y){
        let A = new Matrix(2, 2)
        A.column([x, 0], 0)
        A.column([0, y], 1)
        A = A.dot(this.matrix)
        return new Vector(A.data[0][0], A.data[0][1])
    }


    cross(v){
        return this.x * v.y - this.y * v.x
    }

    quadrant(){
        if(this.x > 0 && this.y < 0){
            return 1
        } else if(this.x < 0 && this.y < 0){
            return 2
        } else if(this.x < 0 && this.y > 0){
            return 3
        } else if(this.x > 0 && this.y > 0){
            return 4
        } else {
            return 0
        }
    }

     // Find all combinations at varying lengths
    // To be implemented into arry wrapper class
    static nCr(arr) {
        let result = [];

        const recurse = (currentCombo, remainingElements) => {
            if (currentCombo.length > 0) {
                result.push(currentCombo.join(' '));
            }

            for (let i = 0; i < remainingElements.length; i++) {
                recurse(
                    [...currentCombo, remainingElements[i].id],
                    remainingElements.slice(i + 1)
                );
            }
        };

        recurse([], arr);
        return result;
    }
}

export default Vector 