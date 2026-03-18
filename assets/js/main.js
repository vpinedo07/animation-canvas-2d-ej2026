const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const inputCantidad = document.getElementById("cantidad");
const inputCanvasWidth = document.getElementById("canvasWidth");
const inputCanvasHeight = document.getElementById("canvasHeight");
const selectEfecto = document.getElementById("efecto");
const btnAplicar = document.getElementById("btnAplicar");

let circles = [];

// Parámetros físicos
const GRAVITY = 0.25;
const FRICTION_X = 0.992;      // fricción horizontal suave
const BOUNCE_FACTOR = 0.75;    // pérdida de energía en el rebote
const STOP_BOUNCE_LIMIT = 0.9; // si la velocidad vertical es muy pequeña, se detiene
const STOP_X_LIMIT = 0.08;     // si la velocidad horizontal es mínima, se detiene

class Circle {
  constructor(x, y, radius, color, text, vx, vy) {
    this.posX = x;
    this.posY = y;
    this.radius = radius;
    this.color = color;
    this.text = text;

    this.vx = vx;
    this.vy = vy;

    this.isStopped = false;
  }

  draw(context) {
    context.save();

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
    context.shadowColor = "rgba(255, 255, 255, 0.28)";
    context.shadowBlur = 16;
    context.fill();

    context.lineWidth = 2;
    context.strokeStyle = "rgba(255, 255, 255, 0.45)";
    context.stroke();
    context.closePath();

    // Reflejo
    context.beginPath();
    context.arc(
      this.posX - this.radius * 0.25,
      this.posY - this.radius * 0.25,
      this.radius * 0.42,
      0,
      Math.PI * 2
    );
    context.fillStyle = "rgba(255, 255, 255, 0.18)";
    context.fill();
    context.closePath();

    context.fillStyle = "rgba(255, 255, 255, 0.95)";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.font = `${Math.max(12, this.radius * 0.35)}px Arial`;
    context.fillText(this.text, this.posX, this.posY);

    context.restore();
  }

  update(context) {
    if (!this.isStopped) {
      // gravedad
      this.vy += GRAVITY;

      // movimiento
      this.posX += this.vx;
      this.posY += this.vy;

      // rebote lateral izquierdo
      if (this.posX - this.radius <= 0) {
        this.posX = this.radius;
        this.vx = -this.vx * BOUNCE_FACTOR;
      }

      // rebote lateral derecho
      if (this.posX + this.radius >= canvas.width) {
        this.posX = canvas.width - this.radius;
        this.vx = -this.vx * BOUNCE_FACTOR;
      }

      // rebote superior
      if (this.posY - this.radius <= 0) {
        this.posY = this.radius;
        this.vy = -this.vy * BOUNCE_FACTOR;
      }

      // rebote inferior
      if (this.posY + this.radius >= canvas.height) {
        this.posY = canvas.height - this.radius;

        // rebota perdiendo energía
        this.vy = -this.vy * BOUNCE_FACTOR;

        // fricción al tocar el suelo
        this.vx *= 0.96;

        // se detiene cuando el rebote ya es muy pequeño
        if (Math.abs(this.vy) < STOP_BOUNCE_LIMIT) {
          this.vy = 0;
        }

        if (Math.abs(this.vx) < STOP_X_LIMIT) {
          this.vx = 0;
        }

        if (this.vy === 0 && this.vx === 0) {
          this.isStopped = true;
        }
      }

      // fricción ligera constante
      this.vx *= FRICTION_X;
    }

    this.draw(context);
  }
}

function setCanvasSize(width, height) {
  canvas.width = width;
  canvas.height = height;
}

function getRandomRadius() {
  return Math.floor(Math.random() * 30) + 20;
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

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

function getSpawnData(effect, radius, index, total) {
  const separation = radius * 2.4;
  const spread = 30 + index * 4;

  switch (effect) {
    case "top-left":
      return {
        x: radius + (index % 4) * separation,
        y: radius + Math.floor(index / 4) * separation,
        vx: randomBetween(3, 8),
        vy: randomBetween(1, 4)
      };

    case "top-right":
      return {
        x: canvas.width - radius - (index % 4) * separation,
        y: radius + Math.floor(index / 4) * separation,
        vx: randomBetween(-8, -3),
        vy: randomBetween(1, 4)
      };

    case "bottom-left":
      return {
        x: radius + (index % 4) * separation,
        y: canvas.height - radius - Math.floor(index / 4) * separation,
        vx: randomBetween(3, 8),
        vy: randomBetween(-10, -4)
      };

    case "bottom-right":
      return {
        x: canvas.width - radius - (index % 4) * separation,
        y: canvas.height - radius - Math.floor(index / 4) * separation,
        vx: randomBetween(-8, -3),
        vy: randomBetween(-10, -4)
      };

    case "from-bottom":
      return {
        x: ((canvas.width / (total + 1)) * (index + 1)),
        y: canvas.height - radius - 2,
        vx: randomBetween(-2.5, 2.5),
        vy: randomBetween(-12, -6)
      };

    case "from-top":
      return {
        x: ((canvas.width / (total + 1)) * (index + 1)),
        y: radius + 2,
        vx: randomBetween(-2.5, 2.5),
        vy: randomBetween(0, 2)
      };

    default:
      return {
        x: radius + spread,
        y: radius + spread,
        vx: randomBetween(3, 8),
        vy: randomBetween(1, 4)
      };
  }
}

function generarCirculos(cantidad, effect) {
  circles = [];

  for (let i = 0; i < cantidad; i++) {
    const radius = getRandomRadius();
    const color = getRandomGlassColor();
    const text = `C${i + 1}`;

    const spawn = getSpawnData(effect, radius, i, cantidad);

    // asegurar que nazcan dentro del canvas
    let x = Math.min(Math.max(spawn.x, radius), canvas.width - radius);
    let y = Math.min(Math.max(spawn.y, radius), canvas.height - radius);

    circles.push(
      new Circle(x, y, radius, color, text, spawn.vx, spawn.vy)
    );
  }
}

function aplicarCambios() {
  const cantidad = parseInt(inputCantidad.value);
  const width = parseInt(inputCanvasWidth.value);
  const height = parseInt(inputCanvasHeight.value);
  const effect = selectEfecto.value;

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
  generarCirculos(cantidad, effect);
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

  for (const circle of circles) {
    circle.update(ctx);
  }
}

btnAplicar.addEventListener("click", aplicarCambios);

window.addEventListener("load", () => {
  setCanvasSize(
    parseInt(inputCanvasWidth.value),
    parseInt(inputCanvasHeight.value)
  );

  generarCirculos(
    parseInt(inputCantidad.value),
    selectEfecto.value
  );

  animate();
});