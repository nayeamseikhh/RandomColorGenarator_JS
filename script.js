function red() {
  document.getElementById("main").style.backgroundColor = "red";
}

function green() {
  document.getElementById("main").style.backgroundColor = "green";
}
function pink() {
  document.getElementById("main").style.backgroundColor = "pink";
}
function blue() {
  document.getElementById("main").style.backgroundColor = "blue";
}
function black() {
  document.getElementById("main").style.backgroundColor = "black";
}
function orange() {
  document.getElementById("main").style.backgroundColor = "orange";
}
function purple() {
  document.getElementById("main").style.backgroundColor = "purple";
}

function getRandomColor() {
  // document.getElementById("Genarete");
  let letter = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letter[Math.floor(Math.random() * 16)];
  }

  document.getElementById("display").innerHTML = color;
  return color;
}

function setRandomColor() {
  $("#main").css("background-color", getRandomColor());
}
