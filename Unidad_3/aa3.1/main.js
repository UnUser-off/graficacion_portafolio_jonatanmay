import * as THREE from 'three';
import './style.css'
import heroImg from './assets/hero.png'
import javascriptLogo from './assets/javascript.svg'
import viteLogo from './assets/vite.svg'
import { setupCounter } from './counter.js'


const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera( 75, window.innerWidth / window.innerHeight, 0.1, 1000 );

const renderer = new THREE.WebGLRenderer();
renderer.setSize( window.innerWidth, window.innerHeight );
document.body.appendChild( renderer.domElement );

const geometry = new THREE.BoxGeometry( 1, 3, 1 );
const material = new THREE.MeshBasicMaterial( { color: 0xfeef36} );
const cube = new THREE.Mesh( geometry, material );
scene.add( cube );
const geometry2 = new THREE.SphereGeometry( 0.6, 32, 32 );
const material2 = new THREE.MeshBasicMaterial( { color: 0xffff00} );
const esferaAmarilla = new THREE.Mesh( geometry2, material2 );
scene.add( esferaAmarilla );
const geometry3 = new THREE.SphereGeometry( 0.6, 32, 32 );
const material3 = new THREE.MeshBasicMaterial( { color:  0x00ff00   } );
const esferaVerde = new THREE.Mesh( geometry3, material3 );
esferaVerde.translateY(1);
scene.add( esferaVerde );
const geometry4 = new THREE.SphereGeometry( 0.6, 32, 32 );
const material4 = new THREE.MeshBasicMaterial( { color: 0xff0000 } );
const esferaRoja = new THREE.Mesh( geometry4, material4 );
esferaRoja.translateY(-1);
scene.add( esferaRoja );

camera.position.z = 5;

function animate( time ) {
 let escala = 1.02 + Math.sin(Date.now() * 0.003) * 0.1;
 cube.rotateY(0.01);
cube.scale.set(escala, escala+0.1, escala);
esferaAmarilla.scale.set(escala, escala, escala);
esferaVerde.scale.set(escala, escala, escala);
esferaRoja.scale.set(escala, escala, escala);
  renderer.render( scene, camera );
}
renderer.setAnimationLoop( animate );

document.querySelector  ('#app').innerHTML = `
<section id="center">
  <div class="hero">
    <img src="${heroImg}" class="base" width="170" height="179">
    <img src="${javascriptLogo}" class="framework" alt="JavaScript logo"/>
    <img src="${viteLogo}" class="vite" alt="Vite logo" />
  </div>
  <div>
    <h1>Get started</h1>
    <p>Edit <code>src/main.js</code> and save to test <code>HMR</code></p>
  </div>
  <button id="counter" type="button" class="counter"></button>
</section>

<div class="ticks"></div>

<section id="next-steps">
  <div id="docs">
    <svg class="icon" role="presentation" aria-hidden="true"><use href="/icons.svg#documentation-icon"></use></svg>
    <h2>Documentation</h2>
    <p>Your questions, answered</p>
    <ul>
      <li>
        <a href="https://vite.dev/" target="_blank">
          <img class="logo" src="${viteLogo}" alt="" />
          Explore Vite
        </a>
      </li>
      <li>
        <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" target="_blank">
          <img class="button-icon" src="${javascriptLogo}" alt="">
          Learn more
        </a>
      </li>
    </ul>
  </div>
  <div id="social">
    <svg class="icon" role="presentation" aria-hidden="true"><use href="/icons.svg#social-icon"></use></svg>
    <h2>Connect with us</h2>
    <p>Join the Vite community</p>
    <ul>
      <li><a href="https://github.com/vitejs/vite" target="_blank"><svg class="button-icon" role="presentation" aria-hidden="true"><use href="/icons.svg#github-icon"></use></svg>GitHub</a></li>
      <li><a href="https://chat.vite.dev/" target="_blank"><svg class="button-icon" role="presentation" aria-hidden="true"><use href="/icons.svg#discord-icon"></use></svg>Discord</a></li>
      <li><a href="https://x.com/vite_js" target="_blank"><svg class="button-icon" role="presentation" aria-hidden="true"><use href="/icons.svg#x-icon"></use></svg>X.com</a></li>
      <li><a href="https://bsky.app/profile/vite.dev" target="_blank"><svg class="button-icon" role="presentation" aria-hidden="true"><use href="/icons.svg#bluesky-icon"></use></svg>Bluesky</a></li>
    </ul>
  </div>
</section>

<div class="ticks"></div>
<section id="spacer"></section>
`

setupCounter(document.querySelector('#counter'))
