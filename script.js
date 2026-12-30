const button = document.getElementById("celebrate-btn");

button.addEventListener("click", () => {
  // Call the global confetti() function provided by the CDN library
  confetti({
    particleCount: 120,
    spread: 80,
    origin: { y: 0.6 }
  });
});
