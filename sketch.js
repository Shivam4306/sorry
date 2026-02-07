let startTime;
let sorryCount = 0;

// Motion & state
let shivX, shivY, shivVx, shivState;
let ishaX, ishaY;
let kickTriggered = false;
let kickStartTime = 0;
let apologyEffort = 0;

// No preload needed - we'll draw cartoon characters!

function setup() {
  createCanvas(1280, 720);
  frameRate(30);
  startTime = millis();

  // initial positions
  shivX = width / 2 - 400;
  shivY = 250;
  shivVx = 0;
  shivState = 'walking';

  ishaX = width / 2 + 150;
  ishaY = 250;
}
function draw() {
  let t = (millis() - startTime) / 1000; // seconds

  if (t < 15) {
    sceneIntro();
  } else if (t < 35) {
    sceneApology();
  } else if (t < 50) {
    sceneConvincing();
  } else if (t < 60) {
    sceneHappy();
  } else {
    noLoop(); // stop after 1 minute
  }
}

// 🌿 Scene 1 – Intro
function sceneIntro() {
  background(200, 100, 120);

  drawGirl(width / 2 + 150, 250);
  drawBoy(width / 2 - 400, 250, 0);

  textAlign(CENTER);
  fill(255);
  textSize(48);
  text("Wait... I need to say something", width / 2, 100);
}

// 😔 Scene 2 – Boy apologizing with bouncing "SORRY"
function sceneApology() {
  background(220, 150, 160);

  // labels
  textAlign(CENTER);
  fill(255);
  textSize(18);
  text("Isha", ishaX, ishaY - 120);
  text("Shiv", shivX, shivY - 120);

  // walking logic (shiv moves toward isha until kicked)
  let t = (millis() - startTime) / 1000;
  let walkProgress = fmap(t, 15, 28, 0, 1);
  if (!kickTriggered && shivState === 'walking') {
    shivX = (width / 2 - 400) + walkProgress * 300;
  }

  // if close enough, trigger kick
  if (!kickTriggered && shivX + 80 >= ishaX - 40) {
    kickTriggered = true;
    kickStartTime = millis();
    shivState = 'kicked';
    shivVx = -12; // fly back
  }

  // update shiv motion when kicked
  if (kickTriggered) {
    let since = millis() - kickStartTime;
    shivX += shivVx;
    shivVx *= 0.93;
    shivY += sin(since / 80) * 2;
    // show stars and Ouch
    if (since < 1200) {
      fill(255, 220, 0);
      textSize(28);
      textAlign(CENTER);
      text("✶ Ouch! ✶", shivX, shivY - 80);
    }
    // after some time allow apology effort
    if (since > 900) {
      shivState = 'recover';
    }
  }

  // draw characters (isha may show kick posture briefly)
  let sinceKick = kickTriggered ? millis() - kickStartTime : 0;
  let isKicking = kickTriggered && sinceKick < 300;
  drawGirl(ishaX, ishaY, 0, false, isKicking);
  drawBoy(shivX, shivY, kickTriggered ? -0.5 : -0.3);

  // Bouncing "SORRY" text
  let time = millis() - startTime - 15;
  let numSorrys = floor(time / 500) + 1;
  
  for (let i = 0; i < numSorrys && i < 5; i++) {
    let bounce = sin((time - i * 500) / 200) * 30;
    let yPos = 150 + bounce;
    let alphaVal = max(0, 255 - (time - i * 500) / 500 * 255);
    
    fill(255, 100, 100, alphaVal);
    textSize(60);
    textAlign(CENTER);
    text("SORRY", width / 2, yPos);
  }

  fill(255);
  textSize(32);
  textAlign(CENTER);
  text("I didn't mean to hurt you...", width / 2, 650);
}

// 💔 Scene 3 – More convincing
function sceneConvincing() {
  background(180, 200, 220);

  // Isha still facing away, unsure
  let turnProgress = fmap((millis() - startTime) / 1000, 35, 50, 0, 0.3);
  // reposition the pair for comic pleading
  let centerX = width / 2 - 60;
  let t = (millis() - startTime) / 1000;
  // if shiv was kicked earlier, show him trying harder: kneel, offer hearts
  if (kickTriggered) {
    apologyEffort += 0.02; // grows over time
  }

  // shiv begging position (kneel -> stand)
  let kneel = constrain(map(apologyEffort, 0, 1, 20, -10), -10, 20);
  drawGirl(width / 2 + 150 - turnProgress * 100, 250, turnProgress);
  drawBoy(centerX, 260 + kneel, apologyEffort > 0.6 ? 0.4 : -0.6);

  // hearts/forgiving animation
  if (apologyEffort > 0) {
    for (let i = 0; i < floor(apologyEffort * 6); i++) {
      let hx = centerX + sin((t + i) * 2) * 60 + i * 6;
      let hy = 200 - i * 12 - (t * 30 % 40);
      fill(255, 60, 90, 200 - i * 30);
      textSize(24);
      textAlign(CENTER);
      text('❤️', hx, hy);
    }
  }

  // Multiple SORRY text falling
  let time = millis() - startTime - 35;
  fill(255, 80, 80);
  textSize(80);
  textAlign(CENTER);
  
  // Main falling text
  let fallPos = (time / 1000) * 400;
  fill(255, 100, 100, 200 - fallPos / 2);
  text("SORRY", width / 2, 200 - fallPos);

  fill(255);
  textSize(28);
  text("Please forgive me...", width / 2, 650);
}

// ✨ Scene 4 – Happy ending
function sceneHappy() {
  background(100, 200, 255);

  // Both faced towards each other
  drawBoy(width / 2 - 280, 250, 0.5); // Happy smile
  drawGirl(width / 2 + 60, 250, -0.3, true); // Happy

  textAlign(CENTER);
  fill(255);
  textSize(56);
  text("I forgive you ❤️", width / 2, 150);
  
  // Heart animation
  let time = (millis() - startTime - 50) / 1000;
  let heartBeat = sin(time * 3) * 10;
  textSize(80);
  text("❤️", width / 2, 600 + heartBeat);
  
  // Final love line for Isha
  textSize(32);
  fill(255, 240, 200);
  text("Love you, Isha 💕", width / 2, 210);
}

// ======= CARTOON CHARACTER FUNCTIONS =======

function drawBoy(x, y, expression = 0) {
  push();
  translate(x, y);
  
  // Body (blue shirt)
  fill(50, 150, 255);
  rect(-40, 60, 80, 90, 10);
  
  // Legs
  fill(80, 80, 80);
  rect(-25, 150, 20, 60);
  rect(5, 150, 20, 60);
  
  // Shoes
  fill(0);
  rect(-25, 210, 20, 15);
  rect(5, 210, 15, 15);
  
  // Head
  fill(255, 200, 150);
  circle(0, -10, 60);
  
  // Hair
  fill(50, 30, 10);
  arc(0, -35, 60, 50, PI, TWO_PI);
  
  // Eyes
  fill(255);
  circle(-15, -15, 12);
  circle(15, -15, 12);
  
  fill(0);
  circle(-15, -15, 6);
  circle(15, -15, 6);
  
  // Mouth (changes with expression)
  strokeWeight(3);
  stroke(0);
  noFill();
  if (expression < -0.2) {
    // Sad mouth
    arc(0, 5, 20, 15, 0, PI);
  } else if (expression > 0.2) {
    // Happy mouth
    arc(0, 5, 20, 15, PI, TWO_PI);
  } else {
    // Neutral mouth
    line(-10, 5, 10, 5);
  }
  
  pop();
}

function drawGirl(x, y, turnAngle = 0, isHappy = false, isKicking = false) {
  push();
  translate(x, y);

  // Simple shadow
  noStroke();
  fill(0, 0, 0, 30);
  ellipse(0, 245, 100, 20);

  // Simple dress
  fill(255, 150, 200);
  rect(-30, 50, 60, 100, 8);

  // Simple legs
  fill(255, 220, 230);
  if (isKicking) {
    rect(-18, 150, 12, 30);
    push();
    translate(-10, 140);
    rotate(-PI/4);
    rect(0, -10, 12, 36, 6);
    pop();
    rect(6, 150, 12, 60);
  } else {
    rect(-18, 150, 12, 60);
    rect(6, 150, 12, 60);
  }

  // Shoes
  fill(180, 120, 140);
  ellipse(-12, 212, 22, 12);
  ellipse(18, 212, 22, 12);

  // Head
  fill(255, 245, 230); // lighter skin
  circle(0, -20, 46);

  // Simple blonde hair (cap)
  fill(235, 190, 100);
  arc(0, -30, 64, 50, PI, TWO_PI);

  // Eyes
  fill(255);
  ellipse(-10, -22, 10, 8);
  ellipse(10, -22, 10, 8);
  fill(60, 120, 200);
  ellipse(-10, -22, 5, 5);
  ellipse(10, -22, 5, 5);

  // Smile / mouth
  stroke(80, 30, 30);
  strokeWeight(2);
  noFill();
  if (isHappy) {
    arc(0, -8, 18, 10, PI, TWO_PI);
  } else {
    line(-6, -8, 6, -8);
  }
  noStroke();

  pop();
}

// Helper function for mapping values
function fmap(value, start1, stop1, start2, stop2) {
  return start2 + (stop2 - start2) * ((value - start1) / (stop1 - start1));
}
