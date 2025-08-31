const submitBtn = document.getElementById("submitForm");
const startBtn = document.getElementById("startQuiz");
const restartBtn = document.getElementById("restart");
const div = document.getElementById("quizQuestions");
const quiz = div.querySelectorAll("p");
const answer = document.getElementById("quizAnswer");
const win = document.getElementById("winAlert");
const loss = document.getElementById("lossAlert");

const quizArray = [];
quiz.forEach((p) => {
  quizArray.push(p.textContent);
});

quiz.forEach((p) => {
  p.style.display = "none";
});

answer.style.display = "none";

restartBtn.style.display = "none";

submitBtn.style.display = "none";

win.style.display = "none";

loss.style.display = "none";

let currentQuizIdx = null;

startBtn.addEventListener("click", function () {
  answer.style.display = "block";
  startBtn.style.display = "none";
  restartBtn.style.display = "block";
  submitBtn.style.display = "block";

  currentQuizIdx = Math.floor(Math.random() * quizArray.length);
  quiz[currentQuizIdx].style.display = "block";
});

restartBtn.addEventListener("click", function () {
  answer.style.display = "block";
  startBtn.style.display = "none";

  quiz.forEach((p) => {
    p.style.display = "none";
  });
  currentQuizIdx = Math.floor(Math.random() * quizArray.length);
  quiz[currentQuizIdx].style.display = "block";
});

submitBtn.addEventListener("click", function () {
  const userAnswer = document
    .getElementById("answer")
    .value.trim()
    .toLowerCase();
  if (currentQuizIdx === 0) {
    if (userAnswer === "mars") {
      win.style.display = "block";
      loss.style.display = "none";
    } else {
      loss.style.display = "block";
      win.style.display = "none";
    }
  } else if (currentQuizIdx === 1) {
    if (userAnswer === "clock") {
      win.style.display = "block";
      loss.style.display = "none";
    } else {
      loss.style.display = "block";
      win.style.display = "none";
    }
  } else if (currentQuizIdx === 2) {
    if (userAnswer === "yen") {
      win.style.display = "block";
      loss.style.display = "none";
    } else {
      loss.style.display = "block";
      win.style.display = "none";
    }
  } else if (currentQuizIdx === 3) {
    if (userAnswer === "m") {
      win.style.display = "block";
      loss.style.display = "none";
    } else {
      loss.style.display = "block";
      win.style.display = "none";
    }
  } else if (currentQuizIdx === 4) {
    if (userAnswer === "giraffe") {
      win.style.display = "block";
      loss.style.display = "none";
    } else {
      loss.style.display = "block";
      win.style.display = "none";
    }
  } else if (currentQuizIdx === 5) {
    if (userAnswer === "seven") {
      win.style.display = "block";
      loss.style.display = "none";
    } else {
      loss.style.display = "block";
      win.style.display = "none";
    }
  } else if (currentQuizIdx === 6) {
    if (userAnswer === "pluto") {
      win.style.display = "block";
      loss.style.display = "none";
    } else {
      loss.style.display = "block";
      win.style.display = "none";
    }
  } else if (currentQuizIdx === 7) {
    if (userAnswer === "newton") {
      win.style.display = "block";
      loss.style.display = "none";
    } else {
      loss.style.display = "block";
      win.style.display = "none";
    }
  } else if (currentQuizIdx === 8) {
    if (userAnswer === "destroy") {
      win.style.display = "block";
      loss.style.display = "none";
    } else {
      loss.style.display = "block";
      win.style.display = "none";
    }
  } else if (currentQuizIdx === 9) {
    if (userAnswer === "mount everest") {
      win.style.display = "block";
      loss.style.display = "none";
    } else {
      loss.style.display = "block";
      win.style.display = "none";
    }
  } else if (currentQuizIdx === 10) {
    if (userAnswer === "seven" || Number(userAnswer) === 7) {
      win.style.display = "block";
      loss.style.display = "none";
    } else {
      loss.style.display = "block";
      win.style.display = "none";
    }
  } else if (currentQuizIdx === 11) {
    if (userAnswer === "photosynthesis") {
      win.style.display = "block";
      loss.style.display = "none";
    } else {
      loss.style.display = "block";
      win.style.display = "none";
    }
  } else if (currentQuizIdx === 12) {
    if (userAnswer === "iron") {
      win.style.display = "block";
      loss.style.display = "none";
    } else {
      loss.style.display = "block";
      win.style.display = "none";
    }
  } else if (currentQuizIdx === 13) {
    if (Number(userAnswer) === 206) {
      win.style.display = "block";
      loss.style.display = "none";
    } else {
      loss.style.display = "block";
      win.style.display = "none";
    }
  } else if (currentQuizIdx === 14) {
    if (userAnswer === "o2") {
      win.style.display = "block";
      loss.style.display = "none";
    } else {
      loss.style.display = "block";
      win.style.display = "none";
    }
  } else if (currentQuizIdx === 15) {
    if (userAnswer === "jupiter") {
      win.style.display = "block";
      loss.style.display = "none";
    } else {
      loss.style.display = "block";
      win.style.display = "none";
    }
  } else if (currentQuizIdx === 16) {
    if (userAnswer === "evaporation") {
      win.style.display = "block";
      loss.style.display = "none";
    } else {
      loss.style.display = "block";
      win.style.display = "none";
    }
  } else if (currentQuizIdx === 17) {
    if (userAnswer === "au") {
      win.style.display = "block";
      loss.style.display = "none";
    } else {
      loss.style.display = "block";
      win.style.display = "none";
    }
  } else if (currentQuizIdx === 18) {
    if (Number(userAnswer) === 6561) {
      win.style.display = "block";
      loss.style.display = "none";
    } else {
      loss.style.display = "block";
      win.style.display = "none";
    }
  } else if (currentQuizIdx === 19) {
    if (userAnswer === "water") {
      win.style.display = "block";
      loss.style.display = "none";
    } else {
      loss.style.display = "block";
      win.style.display = "none";
    }
  }
});
