// Sparkle cursor effect (mouse & touch)
document.addEventListener("mousemove", (e) => {
  const sparkle = document.querySelector(".cursor");
  sparkle.style.left = e.pageX + "px";
  sparkle.style.top = e.pageY + "px";
});

document.addEventListener("touchmove", (e) => {
  const sparkle = document.querySelector(".cursor");
  const touch = e.touches[0];
  sparkle.style.left = touch.pageX + "px";
  sparkle.style.top = touch.pageY + "px";
});
