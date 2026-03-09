(function () {
    let email: string = "verina@gmail.com";
    let password: string = "verina123";

    // 1- validate email and password
    let attempts: number = 0;
    while (attempts < 3) {
        console.log(`attempt ${attempts}`);
        let emailInput = window.prompt("Enter you email"); // string | null
        let passwordInput = window.prompt("Enter you password"); // string | null

        if (emailInput !== email) {
            window.alert("Incorrect email. Please try again.");
        } else if (passwordInput !== password) {
            window.alert("Incorrect password. Please try again.");
        } else {
            console.log("successfully logged in");
            break;
        }
        attempts++;
    }

    // 2- get number of questions
    let numQuestions: number;
    while (true) {
        numQuestions = Number(window.prompt("How many questions do you want?"));

        if (numQuestions <= 0) {
            window.alert("Please enter a number greater than 0.");
            continue;
        } else if (!numQuestions) {
            window.alert("Please enter a valid number.");
            continue;
        } else if (numQuestions % 1 !== 0) {
            window.alert("Please enter an integer number.");
            continue;
        }
        break;
    }

    // 3- start questions
    const operators: Operator[] = ["+", "-", "*", "/"];
    let score = 0;

    for (let i = 1; i <= numQuestions; i++) {
        let question = generateQuestion();
        console.log(`question ${i}`);
        console.log(question);

        let answerStr;

        // validation ta3bana gdan
        while (true) {
            answerStr = window.prompt(
                `Q${i}: ${question.num1} ${question.operator} ${question.num2}  = ?`,
            );
            // console.log(answerStr);

            if (
                answerStr === undefined ||
                answerStr === null ||
                answerStr === "" ||
                isNaN(Number(answerStr))
            ) {
                window.alert("Invalid answer. Please try again.");
                continue;
            }

            console.log("user answer: ", answerStr);
            break;
        }

        // console.log(Number(answerStr) === question.correctAnswer);

        if (Number(answerStr) === question.correctAnswer) score++;
    }

    // 4- show score
    window.alert(`Your score: ${score} of ${numQuestions}`);
    console.log("Score: ", score);

    function generateQuestion(): Question {
        const num1 = Math.floor(Math.random() * 10) + 1;
        const num2 = Math.floor(Math.random() * 10) + 1;
        const operatorIdx = Math.floor(Math.random() * operators.length);
        // console.log(operatorIdx);
        // console.log(operators[operatorIdx]);

        return {
            num1,
            num2,
            operator: operators[operatorIdx],
            correctAnswer: getAnswer(num1, num2, operators[operatorIdx]),
        };
    }

    function getAnswer(num1: number, num2: number, operator: Operator): number {
        switch (operator) {
            case "+":
                return num1 + num2;
            case "-":
                return num1 - num2;
            case "*":
                return num1 * num2;
            case "/":
                let ans = num1 / num2;
                return Math.round(ans * 100) / 100; // round to 2
        }
    }

    interface Question {
        num1: number;
        num2: number;
        operator: Operator;
        correctAnswer: number;
    }

    type Operator = "+" | "-" | "*" | "/";

    // enum Operator {
    //     Addition = "+",
    //     Subtraction = "-",
    //     Multiplication = "*",
    //     Division = "/",
    // }
})();
