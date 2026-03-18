const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const inputCantidad = document.getElementById("cantidad");
const inputCanvasWidth = document.getElementById("canvasWidth");
const inputCanvasHeight = document.getElementById("canvasHeight");
const btnAplicar = document.getElementById("btnAplicar");

let circles = [];

class Circle {
  constructor(x, y, radius, color, text, speed) {
    this.posX = x;
    this.posY = y;
    this.radius = radius;
    this.color = color;
    this.text = text;
    this.speed = speed;

    this.dx = (Math.random() < 0.5 ? -1 : 1) * this.speed;
    this.dy = (Math.random() < 0.5 ? -1 : 1) * this.speed;
  }

  draw(context) {
    // Sombra externa
    context.save();

    // Círculo glass principal
    context.beginPath();
    context.arc(this.posX, this.posY, this.radius, 0, Math.PI * 2);

    const gradient = context.createLinearGradient(
      this.posX - this.radius,
      this.posY - this.radius,
      this.posX + this.radius,
      this.posY + this.radius
    );

    gradient.addColorStop(0, "rgba(255, 255, 255, 0.35)");
    gradient.addColorStop(1, this.color);

    context.fillStyle = gradient;
    context.shadowColor = "rgba(255, 255, 255, 0.25)";
    context.shadowBlur = 15;
    context.fill();

    context.lineWidth = 2;
    context.strokeStyle = "rgba(255, 255, 255, 0.45)";
    context.stroke();
    context.closePath();

    // Reflejo superior
    context.beginPath();
    context.arc(
      this.posX - this.radius * 0.25,
      this.posY - this.radius * 0.25,
      this.radius * 0.45,
      0,
      Math.PI * 2
    );
    context.fillStyle = "rgba(255, 255, 255, 0.18)";
    context.fill();
    context.closePath();

    // Texto
    context.fillStyle = "rgba(255, 255, 255, 0.95)";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.font = `${Math.max(12, this.radius * 0.35)}px Arial`;
    context.fillText(this.text, this.posX, this.posY);

    context.restore();
  }

  update(context) {
    this.posX += this.dx;
    this.posY += this.dy;

    // Rebote horizontal
    if (this.posX + this.radius >= canvas.width) {
      this.posX = canvas.width - this.radius;
      this.dx = -this.dx;
    }

    if (this.posX - this.radius <= 0) {
      this.posX = this.radius;
      this.dx = -this.dx;
    }

    // Rebote vertical
    if (this.posY + this.radius >= canvas.height) {
      this.posY = canvas.height - this.radius;
      this.dy = -this.dy;
    }

    if (this.posY - this.radius <= 0) {
      this.posY = this.radius;
      this.dy = -this.dy;
    }

    this.draw(context);
  }
}

function getRandomPosition(radius, max) {
  return Math.random() * (max - radius * 2) + radius;
}

function getRandomRadius() {
  return Math.floor(Math.random() * 35) + 25;
}

function getRandomSpeed() {
  return Math.random() * 2.5 + 1;
}

function getRandomGlassColor() {
  const colors = [
    "rgba(0, 123, 255, 0.28)",
    "rgba(220, 53, 69, 0.28)",
    "rgba(25, 135, 84, 0.28)",
    "rgba(111, 66, 193, 0.28)",
    "rgba(255, 193, 7, 0.28)",
    "rgba(13, 202, 240, 0.28)",
    "rgba(253, 126, 20, 0.28)"
  ];

  return colors[Math.floor(Math.random() * colors.length)];
}

function setCanvasSize(width, height) {
  canvas.width = width;
  canvas.height = height;
}

function generarCirculos(cantidad) {
  circles = [];

  for (let i = 0; i < cantidad; i++) {
    const radius = getRandomRadius();
    const x = getRandomPosition(radius, canvas.width);
    const y = getRandomPosition(radius, canvas.height);
    const color = getRandomGlassColor();
    const speed = getRandomSpeed();
    const text = `C${i + 1}`;

    circles.push(new Circle(x, y, radius, color, text, speed));
  }
}

function aplicarCambios() {
  const cantidad = parseInt(inputCantidad.value);
  const width = parseInt(inputCanvasWidth.value);
  const height = parseInt(inputCanvasHeight.value);

  if (isNaN(cantidad) || cantidad < 1) {
    alert("Ingresa una cantidad válida de círculos.");
    return;
  }

  if (isNaN(width) || width < 300) {
    alert("Ingresa un ancho válido para el canvas.");
    return;
  }

  if (isNaN(height) || height < 200) {
    alert("Ingresa un alto válido para el canvas.");
    return;
  }

  setCanvasSize(width, height);
  generarCirculos(cantidad);
}

function drawCanvasOverlay() {
  const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  gradient.addColorStop(0, "rgba(255,255,255,0.08)");
  gradient.addColorStop(1, "rgba(255,255,255,0.02)");

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function animate() {
  requestAnimationFrame(animate);
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  drawCanvasOverlay();

  for (let circle of circles) {
    circle.update(ctx);
  }
}

btnAplicar.addEventListener("click", aplicarCambios);

window.addEventListener("load", () => {
  setCanvasSize(
    parseInt(inputCanvasWidth.value),
    parseInt(inputCanvasHeight.value)
  );
  generarCirculos(parseInt(inputCantidad.value));
  animate();
});