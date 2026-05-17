function LetResult() {
    const inputValue = document.getElementById('input').value.trim();
    const resultElement = document.getElementById('result');

    if (!inputValue) {
        resultElement.textContent = '';
        return;
    }

    const expression = inputValue.replace(/\s+/g, '');
    const operatorIndex = findOperatorIndex(expression);

    if (operatorIndex === -1) {
        const value = parseFloat(expression);
        resultElement.textContent = Number.isNaN(value) ? 'Invalid input' : value;
        return;
    }

    const operator = expression[operatorIndex];
    const leftPart = expression.substring(0, operatorIndex);
    const rightPart = expression.substring(operatorIndex + 1);
    const num1 = parseFloat(leftPart);
    const num2 = parseFloat(rightPart);

    if (Number.isNaN(num1) || Number.isNaN(num2) || rightPart === '') {
        resultElement.textContent = 'Invalid expression';
        return;
    }

    let result;
    switch (operator) {
        case '+':
            result = num1 + num2;
            break;
        case '-':
            result = num1 - num2;
            break;
        case '*':
            result = num1 * num2;
            break;
        case '/':
            result = num2 === 0 ? 'Error: Division by zero' : num1 / num2;
            break;
        default:
            result = 'Unsupported operator';
    }

    resultElement.textContent = result;
}

function findOperatorIndex(expression) {
    for (let i = 1; i < expression.length; i++) {
        const char = expression[i];
        if (char === '+' || char === '*' || char === '/' || char === '-') {
            return i;
        }
    }
    return -1;
}
function AddSymbol(symbol) {
    const input = document.getElementById('input');
    input.value += symbol;
}

function ClearInput() {
    const input = document.getElementById('input');
    input.value = '';
}