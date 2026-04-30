function openLetter() {
  document.getElementById("opening").style.display = "none";
  document.getElementById("menu").classList.remove("hidden");
}

function showSection(id) {
  document.querySelectorAll(".section").forEach(sec => {
    sec.classList.add("hidden");
  });

  document.getElementById(id).classList.remove("hidden");
}

function openLetter(){
  const opening = document.getElementById("opening");
  const menu = document.getElementById("menu");

  opening.style.opacity = "0";

  setTimeout(() => {
    opening.style.display = "none";
    menu.classList.remove("hidden");
  }, 500);
}
window.addEventListener("click", () => {
  const music = document.getElementById("bg-music");
  music.play();
}, { once: true });