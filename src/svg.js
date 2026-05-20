const svg = document.createElementNS("http://www.w3.org/2000/svg","svg")
svg.setAttribute("width",window.innerWidth+"")
svg.setAttribute("height",window.innerHeight+"")

const rect = document.createElementNS("http://www.w3.org/2000/svg", "rect")
rect.setAttribute('id', 'svg');
rect.setAttribute("width", "100%") 
rect.setAttribute("height", "100%") 
rect.setAttribute("fill", "hsl(0, 0%, 15%)");

svg.appendChild(rect)

document.getElementById('main').appendChild(svg);

export default svg