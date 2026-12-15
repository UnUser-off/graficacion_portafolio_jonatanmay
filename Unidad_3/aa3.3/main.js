import * as THREE from 'three';
import{OrbitControls} from 'three/addons/controls/OrbitControls.js';

const canvas = document.querySelector('#canvas');
const escena = new THREE.Scene();
escena.background = new THREE.Color(0x6600cc);
const camara = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
camara.position.set(0,5,12);
const render=new THREE.WebGLRenderer({canvas, antialias: true});
render.setSize(window.innerWidth, window.innerHeight);
render.setPixelRatio(Math.min(window.devicePixelRatio, 2));
 
render.shadowMap.enabled = true;
render.shadowMap.type = THREE.PCFShadowMap;

const luzAmb= new THREE.AmbientLight(0xffffff, 0.4);
escena.add(luzAmb);
const luzSol= new THREE.DirectionalLight(0xffffff, 0.8);
luzSol.position.set(5,10,2);
luzSol.castShadow = true;
luzSol.shadow.mapSize.width = 1024;
luzSol.shadow.mapSize.height = 1024;
luzSol.shadow.bias = -0.0005;
escena.add(luzSol);

const control = new OrbitControls(camara, render.domElement);
control.enableDamping = true;
control.dampingFactor = 0.05;

const textureLoader = new THREE.TextureLoader();

const geometriaCubo = new THREE.BoxGeometry(2, 2, 2);
const materialCubo = new THREE.MeshLambertMaterial({ 
    color: 0xff0000,
    map: textureLoader.load('textura.jpg'),
    roughness: 0.5,
    metalness: 0.5
});

const cubo = new THREE.Mesh(geometriaCubo, materialCubo);
cubo.castShadow = true;
cubo.receiveShadow = true;
escena.add(cubo);

const parriba= 0.8;
const pfondo= 1.0;
const paltura= 0.2;
const separacionP= 0.8;
const psegmentos= 6;

const geometriaplataforma = new THREE.BoxGeometry(parriba, paltura, pfondo, psegmentos, psegmentos, psegmentos);
const materialplataforma = new THREE.MeshStandardMaterial({   color: 0x00ff00});
const plataforma = new THREE.Mesh(geometriaplataforma, materialplataforma);
plataforma.castShadow = true;
plataforma.receiveShadow = true;
plataforma.position.set(0, -1.5, 0);
escena.add(plataforma);

const esfRadio = 0.5;
const esfsegmentos= 3;
const geometriaesf = new THREE.SphereGeometry(esfRadio, esfsegmentos, esfsegmentos);
const materialesf = new THREE.MeshStandardMaterial({ color: 0xff0000 });
const esfera = new THREE.Mesh(geometriaesf, materialesf);
escena.add(esfera);
esfera.position.y = 2.5;
esfera.castShadow = true;
esfera.receiveShadow = true;
escena.add(esfera);

cubo.position.y = 0.2 + separacionP;

window.addEventListener('resize', () => {
    camara.aspect = window.innerWidth / window.innerHeight;
    camara.updateProjectionMatrix();
    render.setSize(window.innerWidth, window.innerHeight);
    render.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});


function animate() {
    cubo.rotation.y += 0.01;
    esfera.rotation.x += 0.01;
    control.update();
    render.render(escena, camara);
}

render.setAnimationLoop(animate);
