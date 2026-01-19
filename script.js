let output = document.getElementById("textResultContent");
let num1 = 0;
let num2 = 0;
let op = 0;

let num1Input = true;

let numberButtons = document.getElementsByClassName("num-button");

function selectNumber(inputNum) {
    if (num1Input) {
        output.textContent += inputNum;

        document.getElementById("divideButton").disabled = false;
        document.getElementById("multiplyButton").disabled = false;
        document.getElementById("minusButton").disabled = false;
        document.getElementById("plusButton").disabled = false;
    }
    else {
        output.textContent += inputNum;
        num2 = parseInt(output.textContent);
        document.getElementById("ansButton").disabled = false;
        document.getElementById("ansButton").disabled = false;
    }

}

function selectOp(operation) {
    if (operation == '+') {
        op = 1;
    }
    else if (operation == '-') {
        op = 2;
    }
    else if (operation == '*') {
        op = 3;
    }
    else if (operation == '/') {
        op = 4;
    }

    document.getElementById("divideButton").disabled = true;
    document.getElementById("multiplyButton").disabled = true;
    document.getElementById("minusButton").disabled = true;
    document.getElementById("plusButton").disabled = true;
    document.getElementById("ansButton").disabled = true;

    for (let button of numberButtons) {
        button.disabled = false;
    }

    num1 = parseInt(output.textContent);
    num1Input = false;
    output.textContent = "";
}

function calculate() {
    let ans = 0;
    switch (op) {
        case 1:
            ans = num1 + num2;
            break;
        case 2:
            ans = num1 - num2;
            break;
        case 3:
            ans = num1 * num2;
            break;
        case 4:
            if (num2 != 0) {
                ans = num1 / num2;
            }
            else {
                ans = "Infinity";
            }
            break;
    }
    output.textContent = ans;
    num1 = parseInt(output.textContent);
    num1Input = false;

    for (let button of numberButtons) {
        button.disabled = true;
    }

    if (ans != "Infinity") {
        document.getElementById("divideButton").disabled = false;
        document.getElementById("multiplyButton").disabled = false;
        document.getElementById("minusButton").disabled = false;
        document.getElementById("plusButton").disabled = false;
    }

    if(ans == "Infinity") {
        document.getElementById("ansButton").disabled = true;
    }
}

function eraseAll() {
    output.textContent = "";
    num1Input = true;
    op = 0;
    num1 = 0;
    num2 = 0;

    document.getElementById("divideButton").disabled = true;
    document.getElementById("multiplyButton").disabled = true;
    document.getElementById("minusButton").disabled = true;
    document.getElementById("plusButton").disabled = true;
    document.getElementById("ansButton").disabled = true;

    for (let button of numberButtons) {
        button.disabled = false;
    }
}