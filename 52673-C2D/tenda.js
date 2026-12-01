// Criar o canvas
var canvas = document.getElementById('myCanvas');
var ctx = canvas.getContext('2d');

// Definir o modelo da figura (tenda)
var tent = {
  x: 100,
  y: 100,
  width: 200,
  height: 100,
  color: 'red'
};


// Definir o objeto "companheiro" (sol)
var sun = {
  x: 50,
  y: 50,
  radius: 20,
  color: 'yellow'
};

// Função para desenhar a tenda
function drawTent() {
  ctx.beginPath();
  // Desenhar o triângulo superior da tenda
  ctx.moveTo(tent.x, tent.y);
  ctx.lineTo(tent.x + tent.width / 2, tent.y - tent.height);
  ctx.lineTo(tent.x + tent.width, tent.y);
  ctx.closePath();

  // Preencher a tenda
  ctx.fillStyle = tent.color;
  ctx.fill();

  // Desenhar a entrada da tenda
  ctx.beginPath();
  ctx.moveTo(tent.x + (tent.width * (3/8)), tent.y);
  ctx.lineTo(tent.x + (tent.width / 2), tent.y - (tent.height * (3/4)));
  ctx.lineTo(tent.x + (tent.width * (5/8)), tent.y);
  ctx.fillStyle = 'yellow';
  ctx.fill();
}

// Função para desenhar o sol
function drawSun() {
  ctx.beginPath();
  ctx.arc(sun.x, sun.y, sun.radius, 0, Math.PI*2, false);
  ctx.closePath();
  ctx.fillStyle = sun.color;
  ctx.fill();
}

// Função para atualizar a cena
function updateScene() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawTent();
  drawSun();

  // Fazer o sol seguir a tenda
  if (sun.x < tent.x) {
    sun.x += 1;
  } else if (sun.x > tent.x) {
    sun.x -= 1;
  }

  if (sun.y < tent.y) {
    sun.y += 1;
  } else if (sun.y > tent.y) {
    sun.y -= 1;
  }

  requestAnimationFrame(updateScene);
}

updateScene();
