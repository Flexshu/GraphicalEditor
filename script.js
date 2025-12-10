const canvas = document.querySelector('canvas');
const context = canvas.getContext('2d');
const shapeInput = document.getElementById('shapeInput');
const colorInput = document.getElementById('colorInput');
const inputs = document.getElementById('inputs');

let x1 = 0;
let y1 = 0;
let x2 = 0;
let y2 = 0;
let isDrawing = false;

let shapes = [];

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight - inputs.getBoundingClientRect().bottom;
}
resizeCanvas();

function drawRectangle(x1, y1, x2, y2, color){
    context.fillStyle = color;
    context.fillRect(x1, y1, x2 - x1, y2 - y1);
}

function drawCircle(x1, y1, x2, y2, color){
    context.fillStyle = color;
    const dx = x2 - x1;
    const dy = y2 - y1;
    const radius = Math.sqrt(dx * dx + dy * dy) / 2;
    context.beginPath();
    context.arc((x2 + x1) / 2, (y2 + y1) / 2, radius, 0, 2 * Math.PI);
    context.fill();
}

function drawRombus(x1, y1, x2, y2, color){
    context.fillStyle = color;
    const midX = (x1 + x2) / 2;
    const midY = (y1 + y2) / 2;
    context.beginPath();
    context.moveTo(midX, y1);
    context.lineTo(x2, midY);
    context.lineTo(midX, y2);
    context.lineTo(x1, midY);
    context.lineTo(midX, y1);
    context.fill();
}

function drawTriangle(x1, y1, x2, y2, color){
    context.fillStyle = color;
    context.beginPath();
    context.moveTo(x1, y2);
    context.lineTo(x2, y2);
    context.lineTo((x1 + x2) / 2, y1);
    context.lineTo(x1, y2);
    context.fill();
}

function clearCanvas(){
    context.clearRect(0, 0, canvas.width, canvas.height);
}

function drawShapes(){
    shapes.forEach(shape => {
        if (shape.type == "rectangle"){
            drawRectangle(shape.x1, shape.y1, shape.x2, shape.y2, shape.color);
        }
        if (shape.type == "circle"){
            drawCircle(shape.x1, shape.y1, shape.x2, shape.y2, shape.color);
        }
        if (shape.type == "rombus"){
            drawRombus(shape.x1, shape.y1, shape.x2, shape.y2, shape.color);
        }
        if (shape.type == "triangle"){
            drawTriangle(shape.x1, shape.y1, shape.x2, shape.y2, shape.color);
        }
    });
}

function draw(){
    const shape = shapeInput.value;
    const color = colorInput.value;
    clearCanvas();
    drawShapes();
    if (shape == "rectangle"){
        drawRectangle(x1, y1, x2, y2, color);
    }
    if (shape == "circle"){
        drawCircle(x1, y1, x2, y2, color);
    }
    if (shape == "rombus"){
        drawRombus(x1, y1, x2, y2, color);
    }
    if (shape == "triangle"){
        drawTriangle(x1, y1, x2, y2, color);
    }
}

function saveShape(){
    const shape = shapeInput.value;
    const color = colorInput.value;
    if (shape == "rectangle"){
        shapes.push({type: "rectangle", x1: x1, y1: y1, x2: x2, y2: y2, color: color});
    }
    if (shape == "circle"){
        shapes.push({type: "circle", x1: x1, y1: y1, x2: x2, y2: y2, color: color});
    }
    if (shape == "rombus"){
        shapes.push({type: "rombus", x1: x1, y1: y1, x2: x2, y2: y2, color: color});
    }
    if (shape == "triangle"){
        shapes.push({type: "triangle", x1: x1, y1: y1, x2: x2, y2: y2, color: color});
    }
}

canvas.addEventListener('mousedown', (event) => {
    isDrawing = true;
    x1 = event.offsetX;
    y1 = event.offsetY;
});

canvas.addEventListener('mousemove', (event) => {
    if (!isDrawing) {
        return;
    }
    x2 = event.offsetX;
    y2 = event.offsetY;
    draw();
});

canvas.addEventListener('mouseup', (event) => {
    if (!isDrawing) {
        return;
    }
    isDrawing = false;
    x2 = event.offsetX;
    y2 = event.offsetY;
    draw();
    saveShape();
});

canvas.addEventListener('mouseleave', (event) => {
    if (!isDrawing) {
        return;
    }
    isDrawing = false;
    x2 = event.offsetX;
    y2 = event.offsetY;
    draw();
    saveShape();
});

function resetCanvas(){
    clearCanvas();
    shapes = [];
}