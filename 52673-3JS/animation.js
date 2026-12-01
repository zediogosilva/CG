// Importar Three.js
import * as THREE from 'three';

// Criar cena, câmera e renderizador
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer();

renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// Adicionar luz
const light = new THREE.PointLight(0xffffff, 1, 500);
light.position.set(10, 0, 25);
scene.add(light);

// Carregar fonte
const loader = new THREE.FontLoader();
loader.load('fonts/helvetiker_regular.typeface.json', function(font) {

    const word = "urtigues";
    let x_offset = 0;

    for (let i = 0; i < word.length; i++) {
        const geometry = new THREE.TextGeometry(word[i], {
            font: font,
            size: 1,
            height: 0.2,
            curveSegments: 12,
            bevelEnabled: true,
            bevelThickness: 0.05,
            bevelSize: 0.05,
            bevelSegments: 5
        });

        const material = new THREE.MeshPhongMaterial({color: 0x0033ff, specular: 0x555555, shininess: 30});
        const letter = new THREE.Mesh(geometry, material);

        letter.position.x = x_offset;
        scene.add(letter);

        x_offset += geometry.boundingBox.max.x - geometry.boundingBox.min.x;
    }
});

// Posicionar câmera
camera.position.z = 5;

// Função de animação
function animate() {
    requestAnimationFrame(animate);
    renderer.render(scene, camera);
}
animate();
