const button = document.getElementById("clickButton");
const messageBox = document.getElementById("messageBox");
const meterFill = document.getElementById("meterFill");
const clickHint = document.getElementById("clickHint");
const floatingHintsContainer = document.getElementById("floatingHints");

let clicks = 0;
let lastClickTime = Date.now();

// YOUR messages — shown once, in order.
const messages = [
  "Okay but why didn't you tell me yesterday ",
  "Anjaliiii, I am WAITING.",
  "Stop smiling and just tell me 😒",
  "You promised tomorrow. Today IS tomorrow.",
  "I even made a WEBSITE?? Respect that and spill ✨",
  "Don't act like you forgot.",
  "I swear the tea better be strong.",
  "Fine. I’ll wait. (Not really.)"
];

// cute floating hints
function randomFloatingHint() {
  const hints = ["??", "ummm", "HELLOOO", "click again", "plsssss 😭", "👀"];

  const hint = document.createElement("div");
  hint.className = "hint";
  hint.textContent = hints[Math.floor(Math.random() * hints.length)];

  hint.style.left = Math.random() * 80 + "vw";
  hint.style.top = "70vh";

  floatingHintsContainer.appendChild(hint);

  setTimeout(() => hint.remove(), 2200);
}

button.addEventListener("click", () => {
  lastClickTime = Date.now();

  if (clicks < messages.length) {
    // show next message
    messageBox.textContent = messages[clicks];

    // update drama meter percentage
    const percentage = ((clicks + 1) / messages.length) * 100;
    meterFill.style.width = percentage + "%";

    clicks++;

    // floating hints only while messages exist
    randomFloatingHint();
  } else {
    // all messages finished → lock state
    messageBox.textContent = "Okay now seriously… tell me. ";
    meterFill.style.width = "100%";
    button.disabled = true;
    button.innerText = "DONE ✔";
    button.style.opacity = "0.7";
    clickHint.classList.add("hidden");
  }
});

// detect if user stops clicking
setInterval(() => {
  if (Date.now() - lastClickTime > 2500 && clicks < messages.length) {
    clickHint.classList.remove("hidden");
  } else {
    clickHint.classList.add("hidden");
  }
}, 500);
