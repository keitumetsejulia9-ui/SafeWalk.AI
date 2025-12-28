function simulateFall() {
  document.getElementById("bot").style.backgroundColor = "red";
  document.getElementById("status").innerText = "Status: Fall Detected!";
  alert("⚠ Fall Detected! Sending Alert...");
}
const bot = document.getElementById("bot");
const status = document.getElementById("status");

bot.addEventListener("click", () => {
  if (bot.style.animationPlayState === "paused") {
    bot.style.animationPlayState = "running";
    status.textContent = "Bot is moving!";
  } else {
    bot.style.animationPlayState = "paused";
    status.textContent = "Bot stopped.";
  }
});
function simulateFall() {
  const bot = document.getElementById("bot");
  const status = document.getElementById("status");
  const alertBox = document.getElementById("alert");

  bot.style.backgroundColor = "red";
  bot.style.animationPlayState = "paused";
  status.textContent = "Bot stopped due to fall!";
  alertBox.textContent = "⚠ Fall detected! Sending alert...";

  // Reset after 3 seconds
  setTimeout(() => {
    bot.style.backgroundColor = "#4CAF50";
    bot.style.animationPlayState = "running";
    status.textContent = "Bot is moving!";
    alertBox.textContent = "";
  }, 3000);
}
let isMoving = true;

function toggleBot() {
  const bot = document.getElementById("bot");
  const status = document.getElementById("status");

  if (isMoving) {
    bot.style.animation = "none";
    status.innerText = "Bot paused.";
  } else {
    bot.style.animation = "moveBot 3s linear infinite";
    status.innerText = "Normal";
  }

  isMoving = !isMoving;
}


