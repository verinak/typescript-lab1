(function () {
    var email = "verina@gmail.com";
    var password = "verina123";
    // 1- validate email and password
    var attempts = 0;
    while (attempts < 3) {
        console.log("attempt ".concat(attempts));
        var emailInput = window.prompt("Enter you email"); // string | null
        var passwordInput = window.prompt("Enter you password"); // string | null
        if (emailInput !== email) {
            window.alert("Incorrect email. Please try again.");
        }
        else if (passwordInput !== password) {
            window.alert("Incorrect password. Please try again.");
        }
        else {
            console.log("successfully logged in");
            break;
        }
        attempts++;
    }
    // 2- get number of questions
    var numQuestions;
    while (true) {
        numQuestions = Number(window.prompt("How many questions do you want?"));
        if (numQuestions <= 0) {
            window.alert("Please enter a number greater than 0.");
            continue;
        }
        else if (!numQuestions) {
            window.alert("Please enter a valid number.");
            continue;
        }
        else if (numQuestions % 1 !== 0) {
            window.alert("Please enter an integer number.");
            continue;
        }
        break;
    }
    // 3- start questions
    var operators = ["+", "-", "*", "/"];
    var score = 0;
    for (var i = 1; i <= numQuestions; i++) {
        var question = generateQuestion();
        console.log("question ".concat(i));
        console.log(question);
        var answerStr = void 0;
        // validation ta3bana gdan
        while (true) {
            answerStr = window.prompt("Q".concat(i, ": ").concat(question.num1, " ").concat(question.operator, " ").concat(question.num2, "  = ?"));
            // console.log(answerStr);
            if (answerStr === undefined ||
                answerStr === null ||
                answerStr === "" ||
                isNaN(Number(answerStr))) {
                window.alert("Invalid answer. Please try again.");
                continue;
            }
            console.log("user answer: ", answerStr);
            break;
        }
        // console.log(Number(answerStr) === question.correctAnswer);
        if (Number(answerStr) === question.correctAnswer)
            score++;
    }
    // 4- show score
    window.alert("Your score: ".concat(score, " of ").concat(numQuestions));
    console.log("Score: ", score);
    function generateQuestion() {
        var num1 = Math.floor(Math.random() * 10) + 1;
        var num2 = Math.floor(Math.random() * 10) + 1;
        var operatorIdx = Math.floor(Math.random() * operators.length);
        // console.log(operatorIdx);
        // console.log(operators[operatorIdx]);
        return {
            num1: num1,
            num2: num2,
            operator: operators[operatorIdx],
            correctAnswer: getAnswer(num1, num2, operators[operatorIdx]),
        };
    }
    function getAnswer(num1, num2, operator) {
        switch (operator) {
            case "+":
                return num1 + num2;
            case "-":
                return num1 - num2;
            case "*":
                return num1 * num2;
            case "/":
                var ans = num1 / num2;
                return Math.round(ans * 100) / 100; // round to 2
        }
    }
    // enum Operator {
    //     Addition = "+",
    //     Subtraction = "-",
    //     Multiplication = "*",
    //     Division = "/",
    // }
})();
