console.log("Portfolio loaded...");

// Optional extra flicker effect boost
setInterval(() => {
const glitch = document.querySelector(".glitch");
if (glitch) {
glitch.style.opacity = (Math.random() * 0.5 + 0.5);
}
}, 200);