const textCompliment = document.querySelector(".compliment__text");
const newCompliment = document.querySelector(".compliment__btn");

const compliments = [
  "Ти робиш світ трішки кращим просто своєю присутністю",
  "Твоя посмішка здатна підняти настрій оточуючим",
  "Ти помічаєш деталі, які інші пропускають — це цінно",
  "Твоя енергія надихає людей навколо",
  "Ти вмієш підтримати навіть тих, хто сумує",
  "Твоя доброта помітна всім, хто поряд",
  "Ти маєш гарне почуття гумору — це цінна якість",
  "Твої слова часто допомагають людям почуватися краще",
  "Ти вчиш нас бути уважнішими і терпимішими",
  "Твоя щирість робить світ світлішим",
];

const complimentsExtra = [
  "Ти робиш людей щасливішими своїм ставленням",
  "Ти вмієш знаходити позитив у будь-якій ситуації",
  "Твоє терпіння вражає",
  "Ти надихаєш інших своїм прикладом",
  "Твої ідеї завжди цікаві і корисні",
  "Ти даруєш комфорт і спокій оточуючим",
  "Ти уважно слухаєш і це цінно",
  "Твоя щирість помітна всім навколо",
  "Ти вмієш піднімати настрій без зайвих слів",
  "Твоє почуття гумору робить день світлішим",
  "Ти помічаєш деталі, які інші пропускають",
  "Твоє добре слово завжди доречне",
  "Ти вмієш підтримати навіть у складний момент",
  "Твоє розуміння допомагає іншим почуватися впевненіше",
  "Ти залишаєш після себе теплі спогади",
  "Ти даруєш енергію та натхнення просто своєю присутністю",
  "Твоя доброта завжди помітна",
  "Ти вмієш робити складне простим",
  "Твоя увага до інших — це рідкісний талант",
  "Ти додаєш радості у буденність",
];
const allCompliments = [...compliments, ...complimentsExtra];

let lastIndex = 0;
// console.log(textCompliment);

let intervalCompliment;

function startInterval() {
  intervalCompliment = setInterval(
    () => showCompliment(allCompliments, textCompliment),
    5000,
  );
}

function showCompliment(com, textCom) {
  let randomCom;
  do {
    randomCom = Math.floor(Math.random() * com.length);
  } while (lastIndex === randomCom);

  lastIndex = randomCom;

  textCom.classList.remove("fade-out");
  void textCom.offsetWidth;
  textCom.classList.add("fade-out");

  textCompliment.classList.add("fade-out");
  setTimeout(() => {
    textCom.textContent = com[randomCom] + "💘";
    textCom.classList.remove("fade-out");
  }, 500);
}

showCompliment(allCompliments, textCompliment);
startInterval();

newCompliment.addEventListener("click", () => {
  clearInterval(intervalCompliment);
  showCompliment(allCompliments, textCompliment);
  startInterval();
});
