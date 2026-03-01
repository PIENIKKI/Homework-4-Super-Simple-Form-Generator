/* 
Homework #4- Super Simple Form Generator
Nikki Piellusch
January 3,2026
The soccer ball will move based on mouse movement
*/
function setup() {
  createCanvas(600, 600);
}

function draw() {
  background(30, 94, 18); //green
  rectMode(CORNER);
  fill(107, 250, 250); // blue sky
  rect(0, 0, width, 130); //sky
  fill(255);
  rect(140, 70, 300, 100);

  soccerBall(mouseX, mouseY);
}

function soccerBall(x, y) {
  fill(255);
  circle(x, y, 165); // soccer ball
  //Add black spots
  rectMode(CENTER);
  fill(0);
  rect(x + 50, y, 60, 40, 60); // black spot to the right in the middle
  rect(x - 50, y, 60, 40, 60); // black spot on the left in the middle lower than the sport above
  rect(x, y + 60, 60, 40, 60); // black spot on the bottom
  rect(x, y - 60, 60, 40, 60); // black spot on the top

  rect(x, y, 30, 30, 60);
}
