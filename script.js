
const questions = [
    {
        question: "¿Quién es el protagonista de Naruto?",
        answers: ["Sasuke", "Naruto", "Kakashi", "Itachi"],
        correct: "Naruto"
    },
    {
        question: "¿Cómo se llama el barco de Luffy?",
        answers: ["Going Merry", "Red Force", "Thousand Sunny", "Polar Tang"],
        correct: "Thousand Sunny"
    },
    {
        question: "¿Quién es el hermano de Tanjiro?",
        answers: ["Zenitsu", "Inosuke", "Genya", "No tiene hermano varón"],
        correct: "Genya"
    },
    {
        question: "¿Cuál es el sueño de Luffy?",
        answers: ["Ser Hokage", "Ser el Rey de los Piratas", "Ser marine", "Ser espadachín"],
        correct: "Ser el Rey de los Piratas"
    },
    {
        question: "¿Cómo se llama el cuaderno de Light Yagami?",
        answers: ["Death Note", "Black Book", "Dark Note", "Life Book"],
        correct: "Death Note"
    },
    {
        question: "¿Quién es el rival de Goku?",
        answers: ["Krillin", "Piccolo", "Vegeta", "Gohan"],
        correct: "Vegeta"
    },
    {
        question: "¿Qué quiere ser Deku?",
        answers: ["Rey", "Héroe número uno", "Villano", "Maestro Pokémon"],
        correct: "Héroe número uno"
    },
    {
        question: "¿Cómo se llama el protagonista de Bleach?",
        answers: ["Ichigo", "Aizen", "Renji", "Uryu"],
        correct: "Ichigo"
    },
    {
        question: "¿Qué tipo de criatura es Pikachu?",
        answers: ["Agua", "Fuego", "Eléctrico", "Planta"],
        correct: "Eléctrico"
    },
    {
        question: "¿Quién es el capitán de los Sombrero de Paja?",
        answers: ["Zoro", "Sanji", "Luffy", "Usopp"],
        correct: "Luffy"
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const numberElement = document.getElementById("question-number");
const scoreElement = document.getElementById("score");
const feedbackElement = document.getElementById("feedback");
const nextButton = document.getElementById("next-btn");
const progressElement = document.getElementById("progress");

function showQuestion() {
    answered = false;

    const q = questions[currentQuestion];

    questionElement.textContent = q.question;
    numberElement.textContent =
        `Pregunta ${currentQuestion + 1} de ${questions.length}`;

    scoreElement.textContent = `Puntos: ${score}`;

    progressElement.style.width =
        `${(currentQuestion / questions.length) * 100}%`;

    answersElement.innerHTML = "";
    feedbackElement.textContent = "";
    nextButton.style.display = "none";

    q.answers.forEach(answer => {
        const button = document.createElement("button");

        button.textContent = answer;
        button.classList.add("answer-btn");

        button.onclick = () => checkAnswer(button, answer);

        answersElement.appendChild(button);
    });
}

function checkAnswer(button, answer) {
    if (answered) return;

    answered = true;

    const correctAnswer = questions[currentQuestion].correct;
    const buttons = document.querySelectorAll(".answer-btn");

    buttons.forEach(btn => {
        btn.disabled = true;

        if (btn.textContent === correctAnswer) {
            btn.classList.add("correct");
        }
    });

    if (answer === correctAnswer) {
        score++;
        feedbackElement.textContent = "¡Correcto! ⚡";
        feedbackElement.style.color = "#2ecc71";
    } else {
        button.classList.add("wrong");
        feedbackElement.textContent =
            `Incorrecto. La respuesta era: ${correctAnswer}`;
        feedbackElement.style.color = "#ff6b81";
    }

    scoreElement.textContent = `Puntos: ${score}`;
    nextButton.style.display = "block";
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.querySelector(".quiz-box").classList.add("hidden");

    const result = document.getElementById("result");
    result.classList.remove("hidden");

    progressElement.style.width = "100%";

    document.getElementById("final-score").textContent =
        `Conseguiste ${score} de ${questions.length} puntos.`;

    let message = "";

    if (score === 10) {
        message = "¡Eres un verdadero maestro del anime! 🏆";
    } else if (score >= 7) {
        message = "¡Increíble! Sabes bastante de anime 🔥";
    } else if (score >= 4) {
        message = "¡Vas por buen camino, sigue viendo anime! ⚔️";
    } else {
        message = "¡Necesitas entrenar más, futuro otaku! 💜";
    }

    document.getElementById("message").textContent = message;
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;

    document.querySelector(".quiz-box").classList.remove("hidden");
    document.getElementById("result").classList.add("hidden");

    showQuestion();
}

showQuestion();
