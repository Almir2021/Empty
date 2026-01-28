const myCanvas= document.getElementById("myCanvas");
const ctx = myCanvas.getContext("2d");

let drawing = false ;
let posX = 0;
let posY = 0;
let currentColor = "black";
let isEraser = false;

myCanvas.addEventListener("mousedown" , (e) => {
    init(e)
    drawing=true})
    

myCanvas.addEventListener("mouseup", () => {
    drawing= false;

})
myCanvas.addEventListener("mousemove",(e)=> {
   draw(e);
})

function init(e) {
    posX = e.offsetX;
    posY = e.offsetY;

}

function draw(e) { 
    if(drawing) {
        if(isEraser) {
            ctx.clearRect(e.offsetX - 5, e.offsetY - 5, 10, 10);
        } else {
            ctx.beginPath();
            ctx.lineWidth = 3;
            ctx.strokeStyle = currentColor;
            ctx.moveTo(posX, posY);
            ctx.lineTo(e.offsetX, e.offsetY);
            ctx.stroke();
            ctx.closePath();
        }
        posX = e.offsetX;
        posY = e.offsetY;
    }
}

// Button event listeners
document.getElementById("clear-btn").addEventListener("click", () => {
    ctx.clearRect(0, 0, myCanvas.width, myCanvas.height);
});

document.getElementById("black-btn").addEventListener("click", () => {
    currentColor = "black";
});

document.getElementById("red-btn").addEventListener("click", () => {
    currentColor = "red";
});

document.getElementById("blue-btn").addEventListener("click", () => {
    currentColor = "blue";
});

document.getElementById("green-btn").addEventListener("click", () => {
    currentColor = "green";
});

document.getElementById("color-picker-btn").addEventListener("change", (e) => {
    currentColor = e.target.value;
    isEraser = false;
});

document.getElementById("eraser-btn").addEventListener("click", () => {
    isEraser = true;
});

document.getElementById("save-btn").addEventListener("click", () => {
    const link = document.createElement("a");
    link.href = myCanvas.toDataURL("image/png");
    link.download = "canvas-drawing.png";
    link.click();
});