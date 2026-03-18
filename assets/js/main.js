const canvas = document.getElementById("canvas");
let ctx = canvas.getContext("2d");

// Obtiene las dimensiones de la pantalla actual
const window_height = window.innerHeight / 2;
const window_width = window.innerWidth / 2;

// El canvas tiene las mismas dimensiones que la pantalla
canvas.height = window_height;
canvas.width = window_width;

canvas.style.background = "#ff8";

class Circle {
  constructor(x, y, radius, color, text, speed) {
    this.posX = x;
    this.posY = y;
    this.radius = radius;
    this.color = color;
    this.text = text;
    this.speed = speed;

    this.dx = 1 * this.speed;
    this.dy = 1 * this.speed;
  }

  draw(context) {
    context.beginPath();
    context.strokeStyle = this.color;
    context.lineWidth = 2;

    context.arc(this.posX, this.posY, this.radius, 0, Math.PI * 2, false);
    context.stroke();
    context.closePath();

    context.beginPath();
    context.fillStyle = this.color;
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.font = "20px Arial";
    context.fillText(this.text, this.posX, this.posY);
    context.closePath();
  }

  update(context) {
    // Primero mueve
    this.posX += this.dx;
    this.posY += this.dy;

    // Rebote en borde derecho
    if (this.posX + this.radius >= canvas.width) {
      this.posX = canvas.width - this.radius;
      this.dx = -this.dx;
    }

    // Rebote en borde izquierdo
    if (this.posX - this.radius <= 0) {
      this.posX = this.radius;
      this.dx = -this.dx;
    }

    // Rebote en borde inferior
    if (this.posY + this.radius >= canvas.height) {
      this.posY = canvas.height - this.radius;
      this.dy = -this.dy;
    }

    // Rebote en borde superior
    if (this.posY - this.radius <= 0) {
      this.posY = this.radius;
      this.dy = -this.dy;
    }

    this.draw(context);
  }
}

// Genera una posición aleatoria válida considerando el radio
function getRandomPosition(radius, max) {
  return Math.random() * (max - radius * 2) + radius;
}

// Círculo 1
let randomRadius1 = Math.floor(Math.random() * 100 + 30);
let randomX1 = getRandomPosition(randomRadius1, canvas.width);
let randomY1 = getRandomPosition(randomRadius1, canvas.height);

let miCirculo = new Circle(randomX1, randomY1, randomRadius1, "blue", "Tec1", 5);

// Círculo 2
let randomRadius2 = Math.floor(Math.random() * 100 + 30);
let randomX2 = getRandomPosition(randomRadius2, canvas.width);
let randomY2 = getRandomPosition(randomRadius2, canvas.height);

let miCirculo2 = new Circle(randomX2, randomY2, randomRadius2, "red", "Tec2", 2);

function updateCircle() {
  requestAnimationFrame(updateCircle);
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  miCirculo.update(ctx);
  miCirculo2.update(ctx);
}

updateCircle();