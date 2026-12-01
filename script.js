// Your code here.

const container = document.querySelector(".container");
const cubes = document.querySelectorAll(".cube");

let selectedCube = null;
let offsetX = 0;
let offsetY = 0;


cubes.forEach((cube) => {
    cube.addEventListener("mousedown", function (event) {
        selectedCube = cube;

        const cubeRect = cube.getBoundingClientRect();

        offsetX = event.clientX - cubeRect.left;
        offsetY = event.clientY - cubeRect.top;

        cube.style.position = "absolute";
        cube.style.zIndex = "10";

        cube.style.left = cube.offsetLeft + "px";
        cube.style.top = cube.offsetTop + "px";
    });
});


document.addEventListener("mousemove", function (event) {
    if (selectedCube === null) {
        return;
    }

    const containerRect = container.getBoundingClientRect();

    const cubeWidth = selectedCube.offsetWidth;
    const cubeHeight = selectedCube.offsetHeight;

    let newX = event.clientX - containerRect.left - offsetX;
    let newY = event.clientY - containerRect.top - offsetY;

    newX = Math.max(0, Math.min(newX, container.clientWidth - cubeWidth));
    newY = Math.max(0, Math.min(newY, container.clientHeight - cubeHeight));

    selectedCube.style.left = newX + "px";
    selectedCube.style.top = newY + "px";
});


document.addEventListener("mouseup", function () {
    if (selectedCube !== null) {
        selectedCube.style.zIndex = "1";
        selectedCube = null;
    }
});
