import * as THREE from 'three';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xffffff);
const camera = new THREE.PerspectiveCamera( 75, window.innerWidth / window.innerHeight,
 0.1, 1000 );
camera.position.z = 20;
const canvasElement = document.querySelector('#mcanvas');
const renderer = new THREE.WebGLRenderer({ canvas: canvasElement
});
renderer.setSize( window.innerWidth, window.innerHeight );
const geometry = new THREE.BoxGeometry( 5, 10, 8 );
const mat = new THREE.MeshBasicMaterial( { color: 0xffad33 } );
const cubo = new THREE.Mesh( geometry, mat );
scene.add( cubo );
function animate() {
  requestAnimationFrame(animate);   
  renderer.render( scene, camera );
  
  cubo.rotation.x += 0.00009;
  cubo.rotation.y += 0.00006;
}
renderer.setAnimationLoop( animate );
