"use strict";

import { compliments, complimentsExtra, phrases } from "./compliments.data.js";
import { changeCompliment } from "./compliments.logic.js";
import { heartAnim } from "./hearts.js";
// import { s } from "./trueWords.logc.js";

document.addEventListener("DOMContentLoaded", function () {
  heartAnim(); //функція анімації сердечок
  // пошук елементів
  const textCompliment = document.querySelector(".compliment__text");
  const newCompliment = document.querySelector(".compliment__btn");
  const btnShowText = document.querySelector(".buttons__advice");
  const container = document.querySelector(".phrases");
  const allCompliments = [...compliments, ...complimentsExtra];

  //функція компліменту

  let interval;

  function startInterval() {
    interval = setInterval(() => {
      changeCompliment({
        list: allCompliments,
        element: textCompliment,
      });
    }, 5000);
  }

  changeCompliment({
    list: allCompliments,
    element: textCompliment,
  });

  startInterval();

  newCompliment.addEventListener("click", () => {
    clearInterval(interval);
    changeCompliment({
      list: allCompliments,
      element: textCompliment,
    });
    startInterval();
  });

  // функція фрази

  let phraseElement = document.createElement("p");
  phraseElement.classList.add("phrase");
  container.appendChild(phraseElement); // створили один раз

  let lastIndex = -1;

  btnShowText.addEventListener("click", () => {
    let randomIndex;

    do {
      randomIndex = Math.floor(Math.random() * phrases.length);
    } while (randomIndex === lastIndex);

    lastIndex = randomIndex;

    phraseElement.classList.remove("show");

    setTimeout(() => {
      phraseElement.textContent = phrases[randomIndex];
      phraseElement.classList.add("show");
    }, 600);
  });
});
