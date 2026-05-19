
function setup() {
  let myCanvas1=createCanvas(1000,500);
  myCanvas1.parent('p5-container');
}

function draw() {
  background(152, 82, 84);

   fill(152, 82, 84); //yellow
  stroke(108, 19, 35); //orange outline
  strokeWeight(10); //orange outline
  
  circle(mouseX, mouseY, 20);
  
}

//slick slider
$('.slider').slick({
  dots: true,
  speed:300,
  slidesToShow: 1,
  centerMode: true,
  arrows: true,
  variableWidth: true,
});
		
