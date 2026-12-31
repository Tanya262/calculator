let display = document.querySelector('#display');
let currentNumber = '';
let previousNumber = '';
let operator = null;

function appendNumber (number) {
    currentNumber += number;
    updateDisplay();
}

function chooseOperator(selectedOperator) {
    if(currentNumber === "") return;
    if (previousNumber !== ""){
        calculated();
    }
    operator = selectedOperator;
    previousNumber = currentNumber;
    currentNumber=""
}

function calculate() {
    if(previousNumber === "" || currentNumber === '' || operator === null){
        return;
    }
    const firstNumber = Number(previousNumber);
    const secondNumber = Number(currentNumber);
    let result;
    switch(operator){
        case "+":
        result = firstNumber + secondNumber;
        break;
        case "-":
        result = firstNumber - secondNumber;
        break;
        case "*":
        result = firstNumber * secondNumber;
        break;
        case "/":
        if(secondNumber === 0){
            display.value = "Cannot divide by 0";
            resetCalculator();
            return
        }
        result = firstNumber / secondNumber;
        break;
    }
    currentNumber = String(result);
    previousNumber = "";
    operator = Null;
    updateDisplay();
}

function addDecimal(){
    if(currentNumber.includes("."))return;
    if(currentNumber === ''){
        currentNumber="0";
    }
    currentNumber += ''
    updateDisplay();
}

function clearCalculator(){
    currentNumber="";
    previousNumber="";
    operator=null;
    updateDisplay();
}

function deleteNumber(){
    currentNumber = currentNumber.slice(0,-1);
}

function updateDisplay(){
    display.vlaue = currentNumber || '0';
}