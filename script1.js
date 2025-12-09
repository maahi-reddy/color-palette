const generatorBtn = document.getElementById("generator-btn");
const paletteContainer = document.querySelector(".palette-container");

generatorBtn.addEventListener("click", generatePalette);

paletteContainer.addEventListener("click", function (e) {
    // Case 1: Click on copy icon
    if (e.target.classList.contains("copy-btn")) {
        const hexValue = e.target.previousElementSibling.textContent;
        navigator.clipboard.writeText(hexValue)
            .then(() => showCopySuccess(e.target))
            .catch((err) => console.log(err));
    }
    // Case 2: Click on color box itself
    else if (e.target.classList.contains("color")) {
        const hexValue = e.target.parentElement.querySelector(".hex-value").textContent;
        const copyIcon = e.target.parentElement.querySelector(".copy-btn");
        navigator.clipboard.writeText(hexValue)
            .then(() => showCopySuccess(copyIcon))
            .catch((err) => console.log(err));
    }
});

function showCopySuccess(element) {
    element.classList.remove("far", "fa-copy");
    element.classList.add("fas", "fa-check");
    element.style.color = "#48bb78";

    setTimeout(() => {
        element.classList.remove("fas", "fa-check");
        element.classList.add("far", "fa-copy");
        element.style.color = "";
    }, 1500);
}

function generatePalette() {
    const colors = [];
    for (let i = 0; i < 5; i++) {
        colors.push(generateRandomColor());
    }
    updatePaletteDisplay(colors);
}

function generateRandomColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

function updatePaletteDisplay(colors) {
    const colorBoxes = document.querySelectorAll(".color-box");

    colorBoxes.forEach((box, index) => {
        const color = colors[index];
        const colorDiv = box.querySelector(".color");
        const hexValue = box.querySelector(".hex-value");

        colorDiv.style.backgroundColor = color;
        hexValue.textContent = color;
    });
}

generatePalette();
