import Vector from "../../Vector.js"
import Polygon from "../../Shape/Polygon.js"
import Box from "../../Shape/Box.js"
import Mass from "../../Mass.js";

let center, pastMove;
let cumulativeAngle = 0

document.addEventListener('mousedown', function(event) {
    let box = Box.get(Polygon.sequence())

    if(event.button === 0 && box instanceof Box) {
        center = box.v2.plus(box.v1).scale(1/2)
        pastMove = new Vector(event.offsetX, event.offsetY)

        let point = box.findPoint(pastMove)
        if (point instanceof Array) {
            if(point[1] < 4){
                pastMove = pastMove.minus(center)
                document.addEventListener('mousemove', mousemove)
                document.addEventListener('mouseup', mouseup)
            }   
        }
    }
})

function mousemove(event) {
    let move = new Vector(event.offsetX, event.offsetY).minus(center)
    let angle = calculateAngle(pastMove, move)

    if (event.shiftKey) {
        angle = handleShiftRotation(angle)
    } else {
        cumulativeAngle = 0
    }

    Mass.rotate(angle, center)
    pastMove = move
}

function mouseup() {
    document.removeEventListener('mousemove', mousemove)
    document.removeEventListener('mouseup', mouseup)
}

function calculateAngle(v1, v2) {
    const dotProduct = v1.dot(v2);
    const magnitudeProduct = v1.magnitude() * v2.magnitude();
    let angle = Math.acos(Math.max(-1, Math.min(1, dotProduct / magnitudeProduct)));
    return v1.cross(v2) < 0 ? -angle : angle;
}

function handleShiftRotation(angle) {
    cumulativeAngle += angle;
    if (Math.abs(cumulativeAngle) >= Math.PI / 6) {
        angle = Math.sign(cumulativeAngle) * Math.PI / 6
        cumulativeAngle = 0
    } else {
        angle = 0
    }
    return angle
}

