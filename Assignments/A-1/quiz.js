
document.getElementById("quizSection").style.display = "none";

function startQuiz() {

    let name = document.getElementById("name").value;
    let section = document.getElementById("section").value;

    if (name == "" || section == "") {
        alert("Please enter your name and section.");
        return;
    }

    document.getElementById("userSection").style.display = "none";
    document.getElementById("quizSection").style.display = "block";
}


function submitQuiz() {

    let score = 0;

    let answers = {
    q1: "b",
    q2: "c",
    q3: "b",
    q4: "a",
    q5: "b"
};

    for (let question in answers) {

        let selected = document.querySelector(
            'input[name="' + question + '"]:checked'
        );

        if (selected && selected.value == answers[question]) {
            score++;
        }
    }

    let name = document.getElementById("name").value;

    document.getElementById("result").innerHTML =
        name + ", your score is " + score + " / 5";
}


function clearQuiz() {

    let options = document.querySelectorAll(
        'input[type="radio"]'
    );

    options.forEach(function(option) {
        option.checked = false;
    });

    document.getElementById("result").innerHTML = "";
}