const gmailInput = document.querySelector("#gmail_input");
const gmailButton = document.querySelector("#gmail_button");
const gmailResult = document.querySelector("#gmail_result");

const regExp = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

gmailButton.addEventListener("click", () => {
  const emailValue = gmailInput.value;

  if (regExp.test(emailValue)) {
    gmailResult.textContent = "OK";
    gmailResult.style.color = "green";
  } else {
    gmailResult.textContent = "NOT OK";
    gmailResult.style.color = "red";
  }
});

const childBlock = document.querySelector(".child_block");
const parentBlock = document.querySelector(".parent_block");

const parentWidth = parentBlock.offsetWidth;
const childWidth = childBlock.offsetWidth;
const maxOffset = parentWidth - childWidth;

let position = 0;

function moveBlock() {
  position++;

  childBlock.style.left = `${position}px`;

  if (position < maxOffset) {
    setTimeout(moveBlock, 1);
  } else {
    console.log("Движение завершено.");
  }
}

moveBlock();

const secondsDisplay = document.querySelector("#seconds");
const startButton = document.querySelector("#start");
const stopButton = document.querySelector("#stop");
const resetButton = document.querySelector("#reset");

let interval;
let seconds = 0;

const updateTime = () => {
  seconds++;
  secondsDisplay.textContent = seconds;
};

startButton.addEventListener("click", () => {
  if (!interval) {
    interval = setInterval(updateTime, 1000);
    console.log("Секундомер запущен. ID интервала:", interval);
  }
});

stopButton.addEventListener("click", () => {
  clearInterval(interval);
  interval = null;
  console.log("Секундомер остановлен.");
});

resetButton.addEventListener("click", () => {
  clearInterval(interval);
  interval = null;
  seconds = 0;

  secondsDisplay.textContent = seconds;
  console.log("Секундомер сброшен.");
});
