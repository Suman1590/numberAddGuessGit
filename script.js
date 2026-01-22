"use strict";

const messageEl = document.querySelector(".message");
const targetEl = document.querySelector(".target");
const currentEl = document.querySelector(".current");
const btnAdd = document.querySelector(".btn-add");
const btnReset = document.querySelector(".btn-reset");
const gameEl = document.querySelector(".game");
const clickDisplayEl = document.querySelector(".click-display");

let targetNumber;
let currentNumber;
let playing;

const init = function () {
  targetNumber = Math.trunc(Math.random() * 20) + 5;
  currentNumber = 0;
  playing = true;

  targetEl.textContent = targetNumber;
  currentEl.textContent = currentNumber;
  messageEl.textContent = "🎮 Start clicking to reach the target!";

  gameEl.classList.remove("win", "lose");
  btnAdd.classList.remove("btn-disabled");
  btnAdd.style.pointerEvents = "auto";
};

const showClickNumber = function (number) {
  clickDisplayEl.classList.remove("show");
  clickDisplayEl.textContent = `+${number}`;

  // Trigger reflow to restart animation
  void clickDisplayEl.offsetWidth;

  clickDisplayEl.classList.add("show");
};

init();

btnAdd.addEventListener("click", function () {
  if (!playing) return;

  const randomStep = Math.trunc(Math.random() * 5) + 1;

  // Show the generated number
  showClickNumber(randomStep);

  currentNumber += randomStep;
  currentEl.textContent = currentNumber;
  targetEl.textContent = targetNumber;

  if (currentNumber === targetNumber) {
    messageEl.textContent = `🎉 You Win! Perfect Hit! (+${randomStep})`;
    gameEl.classList.add("win");
    btnAdd.classList.add("btn-disabled");
    btnAdd.style.pointerEvents = "none";
    playing = false;
  } else if (currentNumber > targetNumber) {
    messageEl.textContent = `💥 You Lost! Went over by ${currentNumber - targetNumber}! (+${randomStep})`;
    gameEl.classList.add("lose");
    btnAdd.classList.add("btn-disabled");
    btnAdd.style.pointerEvents = "none";
    playing = false;
  } else {
    const remaining = targetNumber - currentNumber;
    if (remaining <= 2) {
      messageEl.textContent = `⚠️ So close! ${remaining} away! (+${randomStep})`;
    } else {
      messageEl.textContent = `✅ Added ${randomStep}! Keep going... (${remaining} away)`;
    }
  }
});

btnReset.addEventListener("click", init);
