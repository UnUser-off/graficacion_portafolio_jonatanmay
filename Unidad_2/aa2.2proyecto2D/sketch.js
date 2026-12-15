let angulo = 0;
let angulo2 = 0;
let star = [];
let ske = [];

function setup() {
  createCanvas(windowWidth, windowHeight);
  angleMode(DEGREES);
  rectMode(CENTER);

  //estrellas random
  for (let i = 0; i < 20; i++) {
    star.push({
      x: random(0, width),
      y: random(0, height * 0.24),
      r: random(1, 2)
    });
  }
  for (let i = 0; i < 10; i++) {
    let y = random(height * 0.24, height * 0.78);
    ske.push({
      x: random(10, width - 10),
      y: y,
      s: map(y, height * 0.24, height * 0.78, 0.7, 1.1)
    });
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

function draw() {
  background('PURPLE');

  // cielo
  push();
  fill(0);
  rect(width / 2, 75, width, 150);
  fill(255);
  noStroke();
  for (let i = 0; i < star.length; i++) {
    ellipse(star[i].x, star[i].y, star[i].r);
  }
  pop();

  // Luna 
  push();
  fill(255, 255, 204);
  ellipse(width * 0.16, 60, 50, 50);
  noStroke();
  fill(77, 77, 51, 200);
  ellipse(width * 0.16 - 14, 65, 20, 28);
  ellipse(width * 0.16 + 1, 76, 10, 16);
  ellipse(width * 0.16 + 3, 64, 5, 5);
  pop();

  //funcion de cambio de dia/noche
  push();
  if (mouseIsPressed) {
    noStroke();
    fill(170, 190, 255);
    rect(width / 2, 0, width, 350);
    fill(255, 255, 102);
    ellipse(width * 0.16, 60, 50, 50);
  }
  pop();

  angulo += 0.5;

  // esqueletos random
  for (let i = 0; i < ske.length; i++) {
    class esqueleto {
      constructor(esq) {
        this.sk =
        push();
        translate(ske[i].x, ske[i].y);
        scale(ske[i].s);
        fill(217, 217, 217);
        textSize(40);
        text("💀", 0, 0);
        rect(27, 33, 4, 40);
        ellipse(27, 53, 33, 5);

        // brazos
        push();
        translate(5, 13);
        rotate(angulo);
        rect(0, 9, 5, 18, 5);
        rect(0, 26, 5, 17, 5);
        pop();
        push();
        translate(49, 13);
        rotate(angulo2);
        rect(0, 9, 5, 18, 5);
        rect(0, 26, 5, 17, 5);
        pop();

        // piernas
        push();
        rect(11.5, 61.5, 5, 17, 5);
        rect(11.5, 78.5, 5, 17, 5);
        rect(42.5, 61.5, 5, 17, 5);
        rect(42.5, 78.5, 5, 17, 5);
        pop();

        // costillas
        noFill();
        stroke(255);
        strokeWeight(2);
        arc(27, 13, 44, 5, 180, 0);
        arc(27, 20, 27, 5, 160, 20);
        arc(27, 28, 24, 5, 160, 20);
        arc(27, 36, 17, 5, 160, 20);
        pop();
      }
    }
    const esqueleto1 = new esqueleto();
  }

  // personaje principal
  push();
  translate(mouseX, mouseY);
  fill(20, 20, 200);
  rect(0, 0, 42, 60, 15);
  rect(-34, 0, 15, 35, 15);
  rect(34, 0, 15, 35, 15);
  fill(25, 40, 90);
  rect(-13, 50, 15, 39, 15);
  rect(13, 50, 15, 39, 15);
  fill(255, 190, 115);
  noStroke();
  ellipse(0, -35, 46, 25);
  circle(0, -40, 40);
  arc(10, -50, 10, 25, 225, 20);
  arc(-10, -50, 10, 25, 155, 320);
  fill(255);
  ellipse(0, -29, 30, 17);
  stroke(2);
  ellipse(8, -45, 6, 13);
  ellipse(-8, -45, 6, 13);
  fill(153, 102, 51);
  arc(-8, -42, 5, 5, 180, 135);
  arc(8, -42, 5, 5, 180, 135);
  noFill();
  arc(0, -28, 23, 6, 355, 185);
  line(0, -25, 0, -34);
  fill(0);
  arc(0, -38, 5, 6, 0, 180);
  pop();

  // altar 
  push();
  translate(width / 2, height / 2);
  noStroke();
  fill(255, 153, 0);
  rect(0, 0, 200, 80, 5);
  fill(204, 122, 0);
  rect(0, -22, 180, 37, 5);
  fill(204, 102, 255);
  rect(0, -50, 150, 60, 5);
  fill(160, 80, 200);
  rect(0, -63, 130, 34, 5);
  fill(131, 66, 164);
  rect(0, -80, 100, 40, 5);
  pop();

  //altar
  push();
  translate(width / 2, height / 2);
  rect(-90, -40, 10, 20);
  rect( 90, -40, 10, 20);
  rect(-60, -80, 10, 20);
  rect( 60, -80, 10, 20);
  textSize(30);
  text('💀', -24, -90);
  text('💀', -80, -15);
  text('💀',  40, -15);
  textSize(15);
  text('🔥',  80, -55);
  text('🔥',-100, -55);
  text('🔥',  50, -95);
  text('🔥', -70, -95);
  textSize(20);
  text('🍬',  10, -15);
  text('🍛', -50, -50);
  text('🍮',  20, -50);
  text('🍬', -30, -15);
  pop();
}
