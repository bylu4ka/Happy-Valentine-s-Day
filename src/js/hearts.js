export function heartAnim() {
  const heartsWrapper = document.createElement("div");
  heartsWrapper.classList.add("hearts-wrapper");
  document.body.appendChild(heartsWrapper);

  function createHeart() {
    const heart = document.createElement("span");
    heart.classList.add("heart");
    heart.textContent = "💖";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = "100vh";

    heartsWrapper.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 4000);
  }

  setInterval(createHeart, 500);
}
