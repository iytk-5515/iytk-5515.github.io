let heading = document.getElementById("titleh1");
let degree = 0;
let direction = 1;
const maxDegree = 30;
const minDegree = -30;
const step = 15;

function rotateHeading() {
  degree += step * direction;
  if (degree >= maxDegree){
    degree = maxDegree;
    direction = -1;
  }else if (degree <= minDegree){
    degree = minDegree;
    direction = 1;
  }
  heading.style.transform = 'rotateX(' + degree + 'deg)';
}
setInterval(rotateHeading,500);