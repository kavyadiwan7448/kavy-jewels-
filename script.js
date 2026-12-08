const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {
    menuButton.addEventListener("click", function () {
        navLinks.classList.toggle("open");
    });
}

const beadInputs = document.querySelectorAll('input[name="beadColor"]');
const flowerInputs = document.querySelectorAll('input[name="flowerColor"]');
const beadElements = document.querySelectorAll(".preview-bead");
const flowerElements = document.querySelectorAll(".preview-flower");
const designSummary = document.getElementById("designSummary");
const designOrder = document.getElementById("designOrder");

const beadNames = {
    emerald: "Emerald",
    aqua: "Aqua",
    plum: "Plum",
    amber: "Amber"
};

const flowerNames = {
    pink: "Jaipur pink",
    marigold: "Marigold",
    ivory: "Ivory",
    lilac: "Lilac"
};

function updateDesign() {
    const selectedBead = document.querySelector('input[name="beadColor"]:checked');
    const selectedFlower = document.querySelector('input[name="flowerColor"]:checked');

    if (!selectedBead || !selectedFlower || !designSummary) {
        return;
    }

    for (const bead of beadElements) {
        bead.classList.remove("bead-emerald", "bead-aqua", "bead-plum", "bead-amber");
        bead.classList.add("bead-" + selectedBead.value);
    }

    for (const flower of flowerElements) {
        flower.classList.remove("flower-pink", "flower-marigold", "flower-ivory", "flower-lilac");
        flower.classList.add("flower-" + selectedFlower.value);
    }

    designSummary.textContent = flowerNames[selectedFlower.value] + " flower · " + beadNames[selectedBead.value] + " beads";
    if (designOrder) {
        designOrder.setAttribute("href", "https://wa.me/919752894321?text=Hi%20Kavy%2C%20I%20would%20like%20to%20ask%20about%20a%20custom%20pair.%20Flower%20colour%3A%20" + selectedFlower.value + "%20-%20bead%20colour%3A%20" + selectedBead.value + ".");
    }

    for (const input of beadInputs) {
        input.parentElement.classList.remove("selected");
    }
    for (const input of flowerInputs) {
        input.parentElement.classList.remove("selected");
    }
    selectedBead.parentElement.classList.add("selected");
    selectedFlower.parentElement.classList.add("selected");
}

for (const input of beadInputs) {
    input.addEventListener("click", updateDesign);
}

for (const input of flowerInputs) {
    input.addEventListener("click", updateDesign);
}

const sparkleOne = document.querySelector(".sparkle-one");
const sparkleTwo = document.querySelector(".sparkle-two");

if (sparkleOne && sparkleTwo) {
    setInterval(function () {
        sparkleOne.classList.toggle("sparkle-active");
        sparkleTwo.classList.toggle("sparkle-active");
    }, 700);
}

updateDesign();

const movingDecorations = document.querySelectorAll(".floating-flower, .floating-bead");

if (movingDecorations.length > 0) {
    setInterval(function () {
        for (const decoration of movingDecorations) {
            decoration.classList.toggle("float-active");
        }
    }, 1200);
}
