// Get the display element
let display = document.getElementById('result');
// Function to append value to the display
function appendToDisplay(value) {
    display.value += value;
}
// Function to clear the display
function clearDisplay() {
    display.value = '';
}
// Function to calculate the result
function calculate() {
    try {
        //Check if the display is empty before evaluating
        if (display.value === '') {
            display.value = '0';
            return;
        }
        // Use eval to calculate (we'll make this safer in future versions)
        let result = eval(display.value);
        //Check if the result is valid
        if (isNaN(result) || isFinite(result)) {
            display.value = 'Error';
        }
        else {
            display.value = result;
        }
    } catch (error) {
        display.value = 'Error';
    }
}

//Optional : Add keyboard support
document.addEventListener('keydown', function (event) {
    const key = event.key;
    //Numbers and Operators
    if ((key >= '0' && key <= '9') || ['+', '-', '*', '/', '.'].includes(key)) {
        appendToDisplay(key);
    }
    //Enter key for clear and calculate
    else if (key === 'Enter') {
        calculate();
    }

    //Escape key for clear
    else if (key === 'Escape') {
        clearDisplay();
    }
    //Backspace to delete last character
    else if (key === 'Backspace') {
        display.value = display.value.slice(0, -1);
    }
})

