
function checkAnswer(question, correctAnswer) {

    let selectedAnswer = document.querySelector(
        'input[name="' + question + '"]:checked'
    );

    let result = document.getElementById(question + "-result");

    if (selectedAnswer === null) {

        result.textContent = "Please select an answer!";
        result.style.color = "orange";

    } else if (selectedAnswer.value === correctAnswer) {

        result.textContent = "Correct! Well done!";
        result.style.color = "green";

    } else {

        result.textContent = "Not quite! Try again.";
        result.style.color = "red";

    }

}
