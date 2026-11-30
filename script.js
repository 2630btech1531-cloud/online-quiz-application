
const questions = [
    {
        question: "1. What does HTML stand for?",
        answers: [
            { text: "Hyper Text Markup Language", correct: true },
            { text: "High Text Machine Language", correct: false },
            { text: "Hyper Tool Multi Language", correct: false },
            { text: "Home Text Markup Language", correct: false }
        ]
    },
    {
        question: "2. Which language is used for styling websites?",
        answers: [
            { text: "HTML", correct: false },
            { text: "CSS", correct: true },
            { text: "Python", correct: false },
            { text: "C++", correct: false }
        ]
    },
    {
        question: "3. Which language makes websites interactive?",
        answers: [
            { text: "HTML", correct: false },
            { text: "CSS", correct: false },
            { text: "JavaScript", correct: true },
            { text: "SQL", correct: false }
        ]
    },
    {
        question: "4. What does CSS stand for?",
        answers: [
            { text: "Computer Style Sheet", correct: false },
            { text: "Creative Style System", correct: false },
            { text: "Cascading Style Sheets", correct: true },
            { text: "Colorful Style Sheets", correct: false }
        ]
    },
    {
        question: "5. Which HTML tag is used to create a link?",
        answers: [
            { text: "<link>", correct: false },
            { text: "<a>", correct: true },
            { text: "<p>", correct: false },
            { text: "<h1>", correct: false }
        ]
    }
];

let currentQuestionIndex = 0;
let score = 0;

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const feedback = document.getElementById("feedback");

// Start the quiz
function startQuiz() {
    startScreen.classList.add("hide");
    quizScreen.classList.remove("hide");

    currentQuestionIndex = 0;
    score = 0;

    showQuestion();
}

// Display a question
function showQuestion() {
    resetState();

    let currentQuestion = questions[currentQuestionIndex];

    questionElement.innerText = currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");

        button.innerText = answer.text;
        button.classList.add("answer-btn");

        button.dataset.correct = answer.correct;

        button.addEventListener("click", selectAnswer);

        answerButtons.appendChild(button);
    });
}

// Reset previous options
function resetState() {
    nextButton.style.display = "none";
    feedback.innerText = "";
    answerButtons.innerHTML = "";
}

// Check selected answer
function selectAnswer(event) {
    const selectedButton = event.target;

    const isCorrect = selectedButton.dataset.correct === "true";

    if (isCorrect) {
        selectedButton.classList.add("correct");
        feedback.innerText = "Correct Answer!";
        score++;
    } else {
        selectedButton.classList.add("wrong");
        feedback.innerText = "Wrong Answer!";
    }

    Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }

        button.disabled = true;
    });

    nextButton.style.display = "inline-block";

    if (currentQuestionIndex === questions.length - 1) {
        nextButton.innerText = "Show Result";
    } else {
        nextButton.innerText = "Next";
    }
}

// Move to the next question
function nextQuestion() {
    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

// Display final score
function showResult() {
    quizScreen.classList.add("hide");
    resultScreen.classList.remove("hide");

    document.getElementById("score").innerText =
        "Your Score: " + score + " / " + questions.length;
}

// Restart the quiz
function restartQuiz() {
    resultScreen.classList.add("hide");
    startScreen.classList.remove("hide");

    currentQuestionIndex = 0;
    score = 0;
}
