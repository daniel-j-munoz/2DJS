import { Button } from "./Shape/UI/Button.js";
import Div from "./Shape/UI/Div.js";
import Slider from "./Shape/UI/Slider.js";
import Vector from "./Vector.js";

let header = {
    offset: new Vector(0, 0),
    ratio: new Vector(100, 10), // Ratio between width & height perctanges... 
    color: 'brown'
}


let width = 20 // As Perctange
let panel = {
    LRatio: new Vector(width, 100), 
    RRatio: new Vector(-width, 100),
    offset: new Vector(0, 0),
    color: 'darkgreen'
}

let width_ = 2
let resize = {
    LRatio: new Vector(width_, 100),
    RRatio: new Vector(-width_, 100),
    offset: new Vector(0, 0),
    color: 'green'
}

let slider = {
    ratio: new Vector(100, 1.7),
    offset: new Vector(0, 10)
}

export let button = {
    color: 'green', 
    colorPressed: 'brown', 
    colorHover: 'purple'
}

// Header 40 ID
let a = new Div(null, new Vector(0, 0), header.offset, header.ratio)
a.color = header.color
a.draw()

// Buttons 
// Polygon 
let nemo = new Button(a, new Vector(0, 0), new Vector(10, 10), new Vector(10, 50))
nemo.color = button.color
nemo.text('0')
nemo.draw()

// Points
let plum = new Button(a, nemo.v3(), new Vector(10, 0), new Vector(10, 50))
plum.color = button.color
plum.text('1')
plum.draw()


// Left Panel
let b = new Div(null, a.v4(), panel.offset, panel.LRatio)
b.color = panel.color
b.draw()

// Left Resize
let c = new Div(null, b.v3(), resize.offset, resize.LRatio)
c.color = resize.color
c.draw()

// Right Panel
let d = new Div(null, a.v2, panel.offset, panel.RRatio)
d.color = panel.color
d.draw()

// Right Resize
let e = new Div(null, d.v3(), resize.offset, resize.RRatio)
e.color = resize.color
e.draw()

// Right Panel -------------------------------
// Right Element (Slider), should be indexed zero relative to right panel

// X Slider
let f = new Slider(d, d.v3(), slider.offset, slider.ratio, window.innerWidth)
f.color = 'black'
f.knob.color = 'white'
f.knob.draw()
f.draw()

// y_coordinate
let g = new Slider(d, f.v4(), slider.offset, slider.ratio, window.innerWidth)
g.color = 'black'
g.knob.color = 'white'
g.knob.draw()
g.draw()

// Rotatoin 
let h = new Slider(d, g.v4(), slider.offset, slider.ratio, 2*Math.PI)
h.color = 'black'
h.knob.color = 'white'
h.knob.draw()
h.draw()


















// Seperate right panel along w/ it's children into a new class 
// to work w/ ui better