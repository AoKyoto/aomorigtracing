const splash = document.getElementById("splash");
const bootScreen = document.getElementById("bootScreen");
const startButton = document.getElementById("startButton");
const backButton = document.getElementById("backButton");

function startGame() {
  splash.classList.add("hidden");
  bootScreen.classList.remove("hidden");
  backButton.focus();
}

function returnToStart() {
  bootScreen.classList.add("hidden");
  splash.classList.remove("hidden");
  startButton.focus();
}

startButton.addEventListener("click", startGame);
backButton.addEventListener("click", returnToStart);

document.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !splash.classList.contains("hidden")) startGame();
  if (event.key === "Escape" && !bootScreen.classList.contains("hidden")) returnToStart();
});
