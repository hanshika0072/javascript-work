const darkBtn = document.getElementById("darkBtn");
const lightBtn = document.getElementById("lightBtn");
const title = document.getElementById("title");

// Dark Mode
darkBtn.addEventListener("click", () => {
  document.body.style.backgroundColor = "#121212";
  document.body.style.color = "#ffffff";
  title.innerText = "Dark Mode 🌙";
});

// Light Mode
lightBtn.addEventListener("click", () => {
  document.body.style.backgroundColor = "#ffffff";
  document.body.style.color = "#000000";
  title.innerText = "Light Mode 🌞";
});

