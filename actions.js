const body = document.querySelector("body");
const gridContainer = document.querySelector(".grid-box");
const updater = document.querySelector("button");

const defaultGridSize = 16;
const defaultGapSizePx = 2;
const maxGridSize = 100;
const itemClassName = "g-item";
const painterClass = "hovered";

function createGrid(size = defaultGridSize) {
    // Clear container before building
    gridContainer.innerHTML = "";

    for (let i = 0; i < size * size; i += 1) {
        const squareItem = document.createElement("div");
        squareItem.className = itemClassName;

        const gapShare = (defaultGapSizePx * (size - 1)) / size;

        squareItem.style.flex = `0 0 calc((100% / ${size}) - ${gapShare}px)`;
        squareItem.style.aspectRatio = "1 / 1";

        gridContainer.appendChild(squareItem);
    }
}

function getRandomRGB() {
    const r = Math.floor(Math.random() * 256);
    const g = Math.floor(Math.random() * 256);
    const b = Math.floor(Math.random() * 256);
    return `rgb(${r}, ${g}, ${b})`;
}

// initial rendering
createGrid();

updater.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();

    const enteredValue = prompt(
        "Enter desired size of the grid from 1 to 100:",
    );
    const newGridSize = parseInt(enteredValue);
    if (isNaN(newGridSize) || newGridSize <= 0 || newGridSize > 100) {
        createGrid();
        alert("Invalid input. Try again.");
        return;
    }

    createGrid(newGridSize);
});

body.addEventListener("mouseover", (e) => {
    e.preventDefault();

    // prevent re-painting
    if (e.target.className !== itemClassName) {
        return;
    }

    e.target.classList.add(painterClass);
    e.target.style.background = getRandomRGB();
});
