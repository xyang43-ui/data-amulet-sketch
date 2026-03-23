/**
 * DATA AMULET - Conceptual Sketch Drawing (p5.js)
 * Logic: Simulating a mobile, wearable data node.
 */

let particles = [];
let numParticles = 600;
let noiseScale = 0.02;

function setup() {
  let canvas = createCanvas(800, 600);
  canvas.parent('canvas-container');
  for (let i = 0; i < numParticles; i++) {
    particles.push(new Particle());
  }
}

function draw() {
  background(26, 26, 20, 50); 
  
  // 1. Draw Simulated Amulet UI
  drawAmuletFrame();

  // 2. Simulate Local ESP32 Data Triggers
  let triggerLevel = mouseIsPressed ? 25 : 2; 
  
  for (let p of particles) {
    p.update(triggerLevel);
    p.display();
  }
}

class Particle {
  constructor() {
    this.pos = createVector(random(width), random(height));
    this.vel = createVector(random(-1, 1), random(-1, 1));
    this.acc = createVector(0, 0);
    this.color = color(210, 160, 75, 120); // Amber/Gold particles
  }

  update(level) {
    // Flow field logic
    let n = noise(this.pos.x * noiseScale, this.pos.y * noiseScale, frameCount * 0.01);
    let angle = n * TWO_PI * level;
    let force = p5.Vector.fromAngle(angle);
    force.mult(0.2);
    this.acc.add(force);
    this.vel.add(this.acc);
    this.vel.limit(1.5 + level/5);
    this.pos.add(this.vel);
    this.acc.mult(0);

    // Keep within amulet's digital "view"
    if (this.pos.dist(createVector(width/2, height/2)) > 250) {
      this.pos = createVector(width/2 + random(-10,10), height/2 + random(-10,10));
    }
  }

  display() {
    noStroke();
    fill(this.color);
    ellipse(this.pos.x, this.pos.y, 2.5);
  }
}

function drawAmuletFrame() {
  noFill();
  stroke(180, 160, 100, 100);
  strokeWeight(2);
  
  // Outer Shell (Circular Amulet)
  ellipse(width/2, height/2, 500); 
  
  // Inner Tech Frame
  stroke(100, 90, 60, 50);
  ellipse(width/2, height/2, 460);
  
  // Sensor Hubs
  fill(40, 40, 30);
  ellipse(width/2, height/2 - 50, 60); // Camera
  ellipse(width/2, height/2 + 50, 30); // Mic
  
  fill(180, 160, 100, 200);
  noStroke();
  textSize(10);
  textAlign(CENTER);
  text("ESP32-CAM: STREAMING", width/2, height/2 - 90);
  text("FFT_MIC: ACTIVE", width/2, height/2 + 80);
}
