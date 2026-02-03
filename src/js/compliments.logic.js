let lastIndex = -1;

export function getRandomIndex(length) {
  let index;
  do {
    index = Math.floor(Math.random() * length);
  } while (index === lastIndex);

  lastIndex = index;
  return index;
}

export function changeCompliment({
  list,
  element,
  emoji = "💘",
  animationTime = 500,
}) {
  const index = getRandomIndex(list.length);

  element.classList.remove("fade-out");
  void element.offsetWidth;
  element.classList.add("fade-out");

  setTimeout(() => {
    element.textContent = list[index] + emoji;
    element.classList.remove("fade-out");
  }, animationTime);
}
