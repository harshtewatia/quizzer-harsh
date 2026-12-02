const quizQuestions = [
    { question: "What is 12 multiplied by 5?", answer: "60" },
    { question: "What is the square root of 144?", answer: "12" },
    { question: "What is 25 percent of 200?", answer: "50" },
    { question: "What is the square of 9?", answer: "81" },
    { question: "What is 100 divided by 4?", answer: "25" }
];

function runQuiz() {
    let score = 0;

    for (let i = 0; i < quizQuestions.length; i++) {
        let userAnswer = prompt(quizQuestions[i].question);

        if (userAnswer !== null &&
            userAnswer.toLowerCase().trim() === quizQuestions[i].answer.toLowerCase().trim()) {
            score++;
            alert("Correct!");
        } else {
            alert("Wrong! The correct answer is: " + quizQuestions[i].answer);
        }
    }

    alert("Quiz Over! Your final score is " + score + " out of " + quizQuestions.length);
}

runQuiz();