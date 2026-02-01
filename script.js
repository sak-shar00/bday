function goNext(page) {
  window.location.href = page;
}

function playMusic() {
  document.getElementById("music").play();
}
function openCard() {
  document.getElementById("popupCard").style.display = "flex";
}

function closeCard() {
  document.getElementById("popupCard").style.display = "none";
}