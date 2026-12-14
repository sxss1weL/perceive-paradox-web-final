const viewPosition = document.querySelector("#view-position");
const coverToggle = document.querySelector("#cover-toggle");
const motionToggle = document.querySelector("#motion-toggle");
const stepButton = document.querySelector("#step-button");
const resetButton = document.querySelector("#reset-button");
const viewWindow = document.querySelector("#view-window");
const viewCover = document.querySelector("#view-cover");
const objectPosition = document.querySelector("#object-position");
const solidObject = document.querySelector("#solid-object");
const codeObject = document.querySelector("#code-object");
const status = document.querySelector("#state-status");
const objectData = document.querySelector("#object-data");

let position = 320;
let velocity = 48;
let simulationTime = 0;
let running = false;
let frameId;
let lastTime;

// Observation changes the drawing, not the simulated position or velocity.
function render() {
    const viewLeft = 20 + Number(viewPosition.value) * 4.2;
    const inView = position + 30 >= viewLeft && position - 30 <= viewLeft + 180;
    const solid = inView && !coverToggle.checked;
    const representation = solid ? "solid" : "code";
    let message = "Solid: the object is in view.";

    if (coverToggle.checked) {
        message = "Code: the view is covered.";
    } else if (!inView) {
        message = "Code: the object is outside the viewing window.";
    }

    viewWindow.setAttribute("x", viewLeft);
    viewCover.setAttribute("transform", `translate(${viewLeft} 0)`);
    viewCover.style.display = coverToggle.checked ? "" : "none";
    objectPosition.setAttribute("transform", `translate(${position} 154)`);
    solidObject.style.display = solid ? "" : "none";
    codeObject.style.display = solid ? "none" : "";

    // Avoid repeating the same announcement on every animation frame.
    if (status.textContent !== message) {
        status.textContent = message;
    }

    objectData.textContent = `position: ${position.toFixed(1)} px\n`
        + `velocity: ${velocity > 0 ? "+" : ""}${velocity} px/s\n`
        + `representation: ${representation}\n`
        + `simulation time: ${simulationTime.toFixed(1)} s`;
}

function advance(seconds) {
    position += velocity * seconds;
    simulationTime += seconds;

    if (position >= 560) {
        position = 560;
        velocity = -48;
    } else if (position <= 80) {
        position = 80;
        velocity = 48;
    }
    render();
}

function animate(time) {
    const seconds = Math.min((time - lastTime) / 1000, 0.05);
    lastTime = time;
    advance(seconds);
    frameId = requestAnimationFrame(animate);
}

function pause() {
    running = false;
    cancelAnimationFrame(frameId);
    motionToggle.textContent = "Start motion";
    motionToggle.setAttribute("aria-pressed", "false");
    stepButton.disabled = false;
}

motionToggle.addEventListener("click", function () {
    if (running) {
        pause();
        return;
    }

    running = true;
    lastTime = performance.now();
    motionToggle.textContent = "Pause motion";
    motionToggle.setAttribute("aria-pressed", "true");
    stepButton.disabled = true;
    frameId = requestAnimationFrame(animate);
});

stepButton.addEventListener("click", function () {
    advance(0.25);
});

resetButton.addEventListener("click", function () {
    pause();
    position = 320;
    velocity = 48;
    simulationTime = 0;
    viewPosition.value = "50";
    coverToggle.checked = false;
    render();
});

viewPosition.addEventListener("input", render);
coverToggle.addEventListener("change", render);

// Pause when leaving the tab so returning never skips ahead in the simulation.
document.addEventListener("visibilitychange", function () {
    if (document.hidden && running) {
        pause();
    }
});

for (const control of [viewPosition, coverToggle, motionToggle, stepButton, resetButton]) {
    control.disabled = false;
}
render();
