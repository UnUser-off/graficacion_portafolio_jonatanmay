function setup() {
  createCanvas(700, 500, WEBGL);
  
  
}
function draw() {
  rotateX(frameCount * 0.01);
  rotateY(frameCount * 0.01);
  strokeWeight(10);
  stroke(255,255,255);
  fill(250,0,250, 50);
  background(120);
  
  quad(-80,-80,50,80,-30,0,80,80,60,-70,70,-60);
  quad(-90,-90,60,90,-40,10,90,90,70,-80,80,-70);
  
  
  fill(250,0,0);
  circle(90,90,60); 
  fill(250,0,0);
  circle(-90,-90,60);  

  noFill();
  triangle(-270, -70, -270,-200, -150, -200);
  noFill();
  triangle(220, 70, 230,200, 120, 200);
}
