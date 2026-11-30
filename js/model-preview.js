// Controls for the 3D Model Preview page.
document.addEventListener("DOMContentLoaded", () => {
    const viewer = document.getElementById("model-viewer");
    const resetButton = document.getElementById("reset-view");
    const fullscreenButton = document.getElementById("fullscreen-view");
    if (!viewer) return;
    if (resetButton) {
        resetButton.addEventListener("click", () => {
            viewer.cameraOrbit = "0deg 75deg 105%";
            viewer.cameraTarget = "auto";
            viewer.fieldOfView = "30deg";
        });
    }
    if (fullscreenButton) {
        fullscreenButton.addEventListener("click", async () => {
            const stage = document.querySelector(".model-stage");
            if (!stage) return;
            if (document.fullscreenElement) {
                await document.exitFullscreen();
            } else if (stage.requestFullscreen) {
                await stage.requestFullscreen();
            }
        });
    }
});
