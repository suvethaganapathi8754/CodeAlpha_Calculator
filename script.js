// Function to append values to the screen
function appendToScreen(value) {
    const screen = document.getElementById('screen');
    if (screen.value === '0' && value !== 'C') {
        screen.value = value;
    } else {
        screen.value += value;
    }
}

// Function to clear the screen
function clearScreen() {
    document.getElementById('screen').value = '';
}

// Function to calculate the result
function calculateResult() {
    const screen = document.getElementById('screen');
    let expression = screen.value;

    // Replace '×' with '*' and '÷' with '/'
    expression = expression.replace(/×/g, '*').replace(/÷/g, '/');
    
    try {
        // Evaluate the expression
        screen.value = eval(expression);
    } catch (error) {
        screen.value = 'Error';
    }
}

// Add keyboard support
document.addEventListener('keydown', function (event) {
    const screen = document.getElementById('screen');
    const key = event.key;

    // Handle the case where number or operator key is pressed
    if (/[0-9]/.test(key) || ['+', '-', '*', '/', '.', 'Enter', 'Backspace'].includes(key)) {
        if (key === 'Enter') {
            calculateResult();
        } else if (key === 'Backspace') {
            screen.value = screen.value.slice(0, -1);
        } else {
            appendToScreen(key);
        }
    }

    // Prevent typing more than one operator in a row
    if (['+', '-', '*', '/'].includes(key) && screen.value.slice(-1) === key) {
        event.preventDefault();
    }
});
