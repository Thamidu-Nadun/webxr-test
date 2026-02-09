import * as THREE from 'three';
import { ARButton } from 'three/examples/jsm/Addons.js';
import './style.css';

const canvas = document.getElementById('canvas');

const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
};

// Handle window resize
window.addEventListener('resize', () => {
    sizes.width = window.innerWidth;
    sizes.height = window.innerHeight;

    camera.aspect = sizes.width / sizes.height;
    camera.updateProjectionMatrix();

    renderer.setSize(sizes.width, sizes.height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});

// Scene
const scene = new THREE.Scene();

// Camera
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100);
camera.position.set(0, 0, 3);
scene.add(camera);

// Light
const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
const directionalLight = new THREE.DirectionalLight(0xffffff, 2);
directionalLight.position.set(1, 1, 0);

scene.add(ambientLight, directionalLight);

// Object
const mesh = new THREE.Mesh(
    new THREE.BoxGeometry(1, 1, 1),
    new THREE.MeshStandardMaterial()
);
mesh.position.set(0, 0, -1);
scene.add(mesh);

// Renderer
const renderer = new THREE.WebGLRenderer({
    canvas: canvas,
    antialias: true,
    alpha: true
});
renderer.setSize(sizes.width, sizes.height);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.xr.enabled = true;

// append AR button
document.body.appendChild(ARButton.createButton(renderer, {
    requiredFeatures: ['local-floor']
}))

// Animate
renderer.setAnimationLoop(() => {
    mesh.rotation.y += 0.01;
    renderer.render(scene, camera);
})

