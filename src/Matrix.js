import Vector from "./Vector.js";
class Matrix {

    // Indexed like such... 
    // i'th column 
    // j'th row

    /**
     * E.g. 
     *       i0  i1  i2  i3
     *  j0 [ [], [], [], [] ]
     *  j1   [], [], [], []
     *  j2   [], [], [], []
     *  j3   [], [], [], []
     *  j4   [], [], [], []
     * 
     */

    /**
     * 
     * @param {*} n columns
     * @param {*} m rows
     */
    constructor(n, m) {
        this.data = []
        this.n = n
        this.m = m
       
        // Initialize indenity matrix
        for (let i = 0; i < n; i++) {
            this.data.push([]);
            for (let j = 0; j < m; j++) {
                this.data[i].push(0)
            }
        }
    }

    /**
     * Push or set column
     * @param {Array} column Array 
     * @param {number} [i] index
     */
    column(array, i) {
        if (i !== undefined) {
            // Set
            this.data[i] = array
        } else {
            // Push
            this.data.push(array)
        }
    }

    // /**
    //  * Push or set row
    //  * @param {*} row Array 
    //  * @param {*} j 
    //  */
    // row(row, j){
    //     // let i = 0

    //     // if(j !== undefined){
    //     //     // Set
    //     //     while(true){
    //     //         this.data[i][j] = row[i]
    //     //         i++
    //     //     }
    //     // } else {
    //     //     // Push
    //     //     while(true){
    //     //         this.data[i].push(row[i])
    //     //         i++
    //     //     }
    //     // }
    // }


    /**
     * Returns a matrix
     * @param {*} matrix 
     * @returns 
     */
    dot(matrix){
        // Columns === Rows
        if(this.n === matrix.m){

            let result = new Matrix(matrix.n, matrix.m);
    
            // Dot Corresponding Columns & Rows 
            for(let i = 0; i < this.n; i++){
                for(let row = 0; row < this.m; row++){
                    for(let col = 0; col < matrix.n; col++){
                        result.data[col][row] = result.data[col][row] +
                        this.data[i][row] * matrix.data[col][i]
                    }
                }
            }

            return result
        }

    }



    print() {
        for (let row = 0; row < this.data[0].length; row++) { // Loop through rows
            let rowString = '';
            for (let col = 0; col < this.data.length; col++) { // Loop through columns
                rowString += this.data[col][row] + ' ';
            }
            console.log(rowString.trim()); // Print the row
        }
    }

    /**
     * 
     * @param {*} angle Radians
     */
    static rotation(angle){
        let rotation = new Matrix(2, 2)
        rotation.column([Math.cos(angle), Math.sin(angle)], 0)
        rotation.column([-Math.sin(angle), Math.cos(angle)], 1)
        return rotation
    }


}

export default Matrix