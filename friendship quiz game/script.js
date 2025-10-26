// DOM Elements
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");


const quizQuestions = [
  {
    question: "what's my favorite style?",
    answers: [
      { text: "clasic style", correct: false },
      { text: "old money style", correct: true },
      { text: "khalidji style", correct: false },
      { text: "all of them", correct: false },
    ],
  },
  {
    question: "What's my favorite fastfood ?",
    answers: [
      { text: "burger", correct: false },
      { text: "pizza", correct: false },
      { text: "tacos", correct: true },
      
    ],
  },
  {
    question: "What's my favorite color?",
    answers: [
      { text: "brown", correct: false },
      { text: "black", correct:  true },
      { text: "white", correct: false },
      { text: "all of them", correct: false },
    ],
  },
  {
    question: "What's my favorite subject?",
    answers: [
      { text: "Math and science", correct: false },
      { text: "English and history", correct: true },
      { text: "Music", correct: false },
      { text: "Art", correct: false },
    ],
  },
  {
    question: "What I prefer cuddling or kissing?",
    answers: [
      { text: "codling", correct: true },
      { text: "kissing", correct: false },
  
    ],
  },
  {
    question: "What's my favorite movie genre?",
    answers: [
      { text: "Action", correct: false },
      { text: "Comedy", correct: false },
      { text: "Horror", correct: true },
      { text: "all of them", correct: false },
    ],
  },
  {
    question: "Which love moment hits me the hardest?",
    answers: [
      { text: "Late night dances", correct: false },
      { text: "love letter", correct: false },
      { text: "hugs", correct: false },
      { text: "crazy moments", correct: true },
    ],
  },
  {
    question: "Which I prefer?",
    answers: [
      { text: "gold", correct: false },
      { text: "silver", correct: false },
      { text:"diamon", correct: true},
    ],
  },
  {
    question: "Which ice cream flavor I like?",
    answers: [
      { text: "vanilla", correct: false },
      { text: "strawberry", correct: false },
      { text: "choclate", correct: true },
      { text: "mix all of them", correct: false },
    ],
  },
   {
    question: "Which one is my favorite in tvd show ?",
    answers: [
      { text: "anne", correct: false },
      { text: "stefen", correct: false },
      { text: "damon", correct: true },
     { text: "klaus", correct: false },
    ],
  },
];


// QUIZ STATE VARS
let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;

totalQuestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

// event listeners
startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);

function startQuiz() {
  // reset vars
  currentQuestionIndex = 0;
  score = 0;
  scoreSpan.textContent = 0;

  startScreen.classList.remove("active");
  quizScreen.classList.add("active");

  showQuestion();
}

function showQuestion() {
  // reset state
  answersDisabled = false;

  const currentQuestion = quizQuestions[currentQuestionIndex];

  currentQuestionSpan.textContent = currentQuestionIndex + 1;

  const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
  progressBar.style.width = progressPercent + "%";

  questionText.textContent = currentQuestion.question;

  answersContainer.innerHTML = "";

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("answer-btn");

    // what is dataset? it's a property of the button element that allows you to store custom data
    button.dataset.correct = answer.correct;

    button.addEventListener("click", selectAnswer);

    answersContainer.appendChild(button);
  });
}

function selectAnswer(event) {
  // optimization check
  if (answersDisabled) return;

  answersDisabled = true;

  const selectedButton = event.target;
  const isCorrect = selectedButton.dataset.correct === "true";

  // Here Array.from() is used to convert the NodeList returned by answersContainer.children into an array, this is because the NodeList is not an array and we need to use the forEach method
  Array.from(answersContainer.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    } else if (button === selectedButton) {
      button.classList.add("incorrect");
    }
  });

  if (isCorrect) {
    score++;
    scoreSpan.textContent = score;
  }

  setTimeout(() => {
    currentQuestionIndex++;

    // check if there are more questions or if the quiz is over
    if (currentQuestionIndex < quizQuestions.length) {
      showQuestion();
    } else {
      showResults();
    }
  }, 1000);
}

function showResults() {
  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");

  finalScoreSpan.textContent = score;

  const percentage = (score / quizQuestions.length) * 100;

  if (percentage === 100) {
    resultMessage.textContent = "Perfect! You're a genius!";
  } else if (percentage >= 80) {
    resultMessage.textContent = "Great job! You know your stuff!";
  } else if (percentage >= 60) {
    resultMessage.textContent = "Good effort! Keep learning!";
  } else if (percentage >= 40) {
    resultMessage.textContent = "Not bad! Try again to improve!";
  } else {
    resultMessage.textContent = "Keep studying! You'll get better!";
  }
}

function restartQuiz() {
  resultScreen.classList.remove("active");

  startQuiz();
}