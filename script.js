
const items = document.querySelector(".items");
const cubes = document.querySelectorAll(".item");

let isDown = false;
let activeCube = null;

let startX;
let startY;
let cubeX;
let cubeY;

cubes.forEach((cube) => {
  cube.addEventListener("mousedown", (e) => {
    isDown = true;
    activeCube = cube;

    items.classList.add("active");

   
    startX = e.clientX;
    startY = e.clientY;

   
    const rect = cube.getBoundingClientRect();
    const containerRect = items.getBoundingClientRect();

    cubeX = rect.left - containerRect.left + items.scrollLeft;
    cubeY = rect.top - containerRect.top;

    // Change cube position to absolute
    cube.style.position = "absolute";
    cube.style.left = cubeX + "px";
    cube.style.top = cubeY + "px";

  
    cube.style.zIndex = 1000;

    e.preventDefault();
  });
});


items.addEventListener("mousemove", (e) => {
  if (!isDown || !activeCube) return;

  const containerRect = items.getBoundingClientRect();

 
  let newX = cubeX + (e.clientX - startX);
  let newY = cubeY + (e.clientY - startY);

  
  const maxX = items.scrollWidth - activeCube.offsetWidth;
  const maxY = items.clientHeight - activeCube.offsetHeight;

  newX = Math.max(0, Math.min(newX, maxX));
  newY = Math.max(0, Math.min(newY, maxY));


  activeCube.style.left = newX + "px";
  activeCube.style.top = newY + "px";
});


function stopDragging() {
  if (!isDown) return;

  isDown = false;

  items.classList.remove("active");

  if (activeCube) {
    activeCube.style.zIndex = 1;
  }

  activeCube = null;
}

items.addEventListener("mouseup", stopDragging);
items.addEventListener("mouseleave", stopDragging);


document.addEventListener("mouseup", stopDragging);
