import * as THREE from 'three';
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

//escena, cámara, render
const camera = new THREE.PerspectiveCamera( 75, window.innerWidth / window.innerHeight, 0.1, 1000 );
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x00afda);
camera.position.set(0, 0, 20);
const canvasElement = document.querySelector('#scene');
const renderer = new THREE.WebGLRenderer({ canvas: canvasElement});
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;

//luz
const luzAmb= new THREE.AmbientLight(0xffffff, 0.4);
scene.add(luzAmb);
const luzSol= new THREE.DirectionalLight(0xffffff, 0.8);
luzSol.position.set(5,10,2);
luzSol.castShadow = true;
luzSol.shadow.mapSize.width = 1024;
luzSol.shadow.mapSize.height = 1024;
luzSol.shadow.bias = -0.0005;
scene.add(luzSol);

//control
const controls = new OrbitControls(camera, renderer.domElement);

 
//base
const suelog= new THREE.BoxGeometry( 40, 0.1, 40 );
const suelom= new THREE.MeshStandardMaterial({color: 0x00ff5f});
const suelo= new THREE.Mesh(suelog, suelom);
suelo.position.set(0, -5, 0);
scene.add(suelo);

//suelo parque
const parqueg= new THREE.BoxGeometry(20,1,20);
const parquem= new THREE.MeshStandardMaterial({color: 0xa6a6a6});
const parque= new THREE.Mesh(parqueg, parquem);
parque.position.set(0, -4.9, 0);
scene.add(parque);

//casa
const parriba= 15;
const pfondo= 15;
const paltura= 15;
const geometriaplataforma = new THREE.BoxGeometry(parriba, paltura, pfondo);
const materialplataforma = new THREE.MeshStandardMaterial({   color: 0x794d20});
const plataforma = new THREE.Mesh(geometriaplataforma, materialplataforma);
plataforma.castShadow = true;
plataforma.receiveShadow = true;
plataforma.position.set(0, 3, 0);
scene.add(plataforma);

//pilares
const pg= new THREE.BoxGeometry(1,8,0.5);
const pm= new THREE.MeshStandardMaterial({color: 0x996633});
const pil= new THREE.Mesh(pg,pm);
pil.position.set(6, -1, 12);
pil.castShadow = true;
pil.receiveShadow = true;
scene.add(pil);
const pg2= new THREE.BoxGeometry( 1, 8, 0.5 );
const pm2= new THREE.MeshStandardMaterial({color: 0x996633});
const pil2= new THREE.Mesh(pg2, pm2);
pil2.position.set(-6,-1, 12);
pil2.castShadow = true;
pil2.receiveShadow = true;
scene.add(pil2);

//techo
const tg= new THREE.BoxGeometry( 14, 0.5, 20 );
const tm= new THREE.MeshStandardMaterial({color: 0x996633});
const techo= new THREE.Mesh(tg, tm);
techo.position.set(0, 3, 3);
scene.add(techo);

//puerta y ventana
const vent = new THREE.BoxGeometry( 3, 4, 0 );
const ventm = new THREE.MeshStandardMaterial({color: 0x0099cc});
const ventana = new THREE.Mesh(vent, ventm);
ventana.position.set(0, 6, 7.6);
scene.add(ventana);
const vent2 = new THREE.BoxGeometry( 3, 4, 0 );
const ventm2 = new THREE.MeshStandardMaterial({color: 0x0099cc});
const ventana2 = new THREE.Mesh(vent2, ventm2);
ventana2.position.set(4, 6, 7.6);
scene.add(ventana2);
const vent3 = new THREE.BoxGeometry( 3, 4, 0 );
const ventm3 = new THREE.MeshStandardMaterial({color: 0x0099cc});
const ventana3 = new THREE.Mesh(vent3, ventm3);
ventana3.position.set(-4, 6, 7.6);
scene.add(ventana3);
const puertag = new THREE.BoxGeometry( 3, 6, 0 );
const puertam = new THREE.MeshStandardMaterial({color: 0x000000});
const puerta = new THREE.Mesh(puertag, puertam);
puerta.position.set(0, -1.5, 7.6);
scene.add(puerta);

function animate() {
   
renderer.render( scene, camera );

}
renderer.setAnimationLoop( animate );
