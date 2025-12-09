const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

let yesPadding = 15;

noBtn.addEventListener("click", () => {
  // Increase Yes button size
  yesPadding += 10;
  yesBtn.style.padding = yesPadding + "px " + yesPadding * 2 + "px";
  yesBtn.style.fontSize = 18 + yesPadding / 2 + "px";

  // Move No button to random position
  const x = Math.random() * (window.innerWidth - 150);
  const y = Math.random() * (window.innerHeight - 100);

  noBtn.style.position = "fixed";
  noBtn.style.left = x + "px";
  noBtn.style.top = y + "px";
});

yesBtn.addEventListener("click", () => {
  alert("Ótimo! 😊");
});
