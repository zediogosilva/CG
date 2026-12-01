// Definindo os objetos gráficos para Pacman e fantasmas
let pacman = document.createElementNS("http://www.w3.org/2000/svg", "svg");
pacman.setAttribute("viewBox", "0 0 400 400");
pacman.setAttribute("width", "400");
pacman.setAttribute("height", "400");
pacman.innerHTML = `
  <!-- Corpo do cavalo -->
  <rect x="50" y="200" width="150" height="50" fill="saddlebrown" />

  <!-- Cabeça do cavalo -->
  <rect x="50" y="150" width="25" height= "50" fill="saddlebrown" />

  <!-- Perna dianteira esquerda -->
  <rect x="50" y="250" width="20" height="50" fill="saddlebrown" />

  <!-- Perna dianteira direita -->
  <rect x="180" y="250" width="20" height="50" fill="saddlebrown" />

  <!-- Perna traseira esquerda -->
  <rect x="80" y="250" width="20" height="50" fill="saddlebrown" />

  <!-- Perna traseira direita -->
  <rect x="150" y="250" width="20" height="50" fill="saddlebrown" />

  <!-- Nariz do cavalo -->
  <rect x="40" y="165" width="20" height="12" fill="saddlebrown" />

  <!-- Orelha do cavalo -->
  <rect x="69" y="141" width="6" height="14" fill="saddlebrown" />

  <!-- Orelha do cavalo -->
  <rect x="59" y="141" width="6" height="14" fill="saddlebrown" />

  <!-- Cabeça do jóquei -->
  <circle cx="120" cy="150" r="10" fill="yellow" />

  <!-- Corpo do jóquei -->
  <rect x="115" y="160" width="10" height="40" fill="red" />

  <!-- Braço do jóquei -->
  <rect x="120" y="175" width="2" height="15" fill="yellow" />

  <!-- Perna do jóquei -->
  <rect x="117" y="200" width="6" height="30" fill="gray" />

  <!-- Nariz do cavalo -->
  <rect x="195" y="200" width="20" height="12" fill="saddlebrown" />
  <rect x="215" y="205" width="20" height="12" fill="saddlebrown" />
`;

let ghost = document.createElementNS("http://www.w3.org/2000/svg", "svg");
ghost.setAttribute("viewBox", "0 0 400 400");
ghost.setAttribute("width", "400");
ghost.setAttribute("height", "400");
ghost.innerHTML = `
<!-- Pernas -->
<rect x="60" y="170" width="15" height="15" fill="black" />

<rect x="85" y="170" width="15" height="15" fill="black" />

<rect x="115" y="170" width="15" height="15" fill="black" />

<rect x="145" y="170" width="15" height="15" fill="black" />

<!-- Corpo -->
<rect x="60" y="90" width="100" height="80" fill="black" />

<!-- Cabeça -->
<circle cx="110" cy="90" r="50" fill="black" />

<!-- Olhos -->
<circle cx="90" cy="80" r="8" fill="white" />

<circle cx="130" cy="80" r="8" fill="white" />

`;

// Adicionando Pacman e fantasmas à arena
let svg = document.querySelector("svg");
svg.appendChild(pacman);

// Adicionando dois fantasmas à arena
for (let i = 0; i < 2; i++) {
    let ghostClone = ghost.cloneNode(true);
    svg.appendChild(ghostClone);
}

// Definindo parâmetros do modelo
let hunt_distance = 50;
let max_vel = 10;

// Movendo o Pacman
document.addEventListener("keydown", function(event) {
    let elements = pacman.querySelectorAll("rect, circle");

    elements.forEach(function(element) {
        let x = parseFloat(element.getAttribute("x"));
        let y = parseFloat(element.getAttribute("y"));

        switch(event.key) {
            case "w":
                element.setAttribute("y", y - 1);
                break;
            case "a":
                element.setAttribute("x", x - 1);
                break;
            case "s":
                element.setAttribute("y", y + 1);
                break;
            case "d":
                element.setAttribute("x", x + 1);
                break;
        }
    });

    // Movendo a cabeça do jóquei (usando o atributo "fill")
    let jockeyHead = pacman.querySelector("[fill='yellow']");
    let jockeyHeadX = parseFloat(jockeyHead.getAttribute("cx"));
    let jockeyHeadY = parseFloat(jockeyHead.getAttribute("cy"));

    switch(event.key) {
        case "w":
            jockeyHead.setAttribute("cy", jockeyHeadY - 1);
            break;
        case "a":
            jockeyHead.setAttribute("cx", jockeyHeadX - 1);
            break;
        case "s":
            jockeyHead.setAttribute("cy", jockeyHeadY + 1);
            break;
        case "d":
            jockeyHead.setAttribute("cx", jockeyHeadX + 1);
            break;
    }
});

// Atualizando o comportamento dos fantasmas
setInterval(function () {
    let px = parseInt(pacman.querySelector("[fill='yellow']").getAttribute("cx"));
    let py = parseInt(pacman.querySelector("[fill='yellow']").getAttribute("cy"));

    let ghosts = document.querySelectorAll("svg > svg");

    ghosts.forEach(function (ghost) {
        let gx = parseInt(ghost.getAttribute("x"));
        let gy = parseInt(ghost.getAttribute("y"));

        // Caçar
        if (px > gx) ghost.setAttribute("x", gx + 1);
        if (py > gy) ghost.setAttribute("y", gy + 1);
        if (px < gx) ghost.setAttribute("x", gx - 1);
        if (py < gy) ghost.setAttribute("y", gy - 1);
    });
}, 100);
