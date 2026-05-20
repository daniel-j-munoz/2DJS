import g from "../src/Global.js";

// create a more interconnected id system that 
// is more global and shared across all files

export function mousedown(event, button, i){
    var buttons = document.querySelectorAll('.header-div')

    // Toggle
    button.getElementById().style.backgroundColor = 'blue'
    console.log('State is ')
    g.state = i
    
    // // Turn off
    // buttons.forEach(function(btn) {
    //     if (btn.id !== button) {
    //         btn.classList.remove('active');
    //     }
    // });

}

