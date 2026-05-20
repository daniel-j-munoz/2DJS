    
    
class Map {
    constructor() {
        this.keys = [];
        this.values = [];
    }

    add(key, value) {
        this.keys.push(key);
        this.values.push(value);
    }

    size() {
        return this.values.length;
    }

    get(i) {
        return this.values[i];
    }

    set(i, key, value) {
        this.keys[i] = key;
        this.values[i] = value;
    }

    key(i) {
        return this.keys[i];
    }

    copy(start, end) {
        let copy = new Map();
        for (let i = start; i < end; i++) {
            copy.add(this.key(i), this.get(i));
        }
        return copy;
    }

    mergeSort() {
        return this.split(this);
    }

    split(map) {
        if (map.size() <= 1) {
            return map;
        } else {
            let mid = Math.floor(map.size() / 2);
            let l = map.copy(0, mid);
            let r = map.copy(mid, map.size());

            l = this.split(l);
            r = this.split(r);
            return this.merge(l, r);
        }
    }

    merge(l, r) {
        let result = new Map();
        let i = 0;
        let j = 0;

        while (i < l.size() && j < r.size()) {
            if (l.get(i) < r.get(j)) {
                result.add(l.key(i), l.get(i));
                i++;
            } else {
                result.add(r.key(j), r.get(j));
                j++;
            }
        }

        while (i < l.size()) {
            result.add(l.key(i), l.get(i));
            i++;
        }

        while (j < r.size()) {
            result.add(r.key(j), r.get(j));
            j++;
        }

        return result;
    }

    bubbleSort() {
        let x = this.copy(0, this.size());

        for (let bubble = 0; bubble < this.size() - 1; bubble++) {
            for (let j = 0; j < this.size() - bubble - 1; j++) {
                if (x.get(j) > x.get(j + 1)) {
                    let pastKey = x.key(j);
                    let pastValue = x.get(j);
                    x.set(j, x.key(j + 1), x.get(j + 1));
                    x.set(j + 1, pastKey, pastValue);
                }
            }
        }

        return x;
    }

    //  // Find all combinations at varying lengths
    // // To be implemented into arry wrapper class
    // static nCr(arr) {
    //     let result = [];

    //     const recurse = (currentCombo, remainingElements) => {
    //         if (currentCombo.length > 0) {
    //             result.push(currentCombo.join(''));
    //         }

    //         for (let i = 0; i < remainingElements.length; i++) {
    //             recurse(
    //                 [...currentCombo, remainingElements[i].id],
    //                 remainingElements.slice(i + 1)
    //             );
    //         }
    //     };

    //     recurse([], arr);
    //     return result;
    // }


}


export default Map 