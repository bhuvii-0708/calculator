// Append value to display
function appendValue(value) {
    document.getElementById("display").value += value;
}

// Clear the display (AC button)
function clearDisplay() {
    document.getElementById("display").value = "";
}

// Calculate square of the number
function squareNumber() {
    let display = document.getElementById("display");
    if (display.value !== "") {
        let num = parseFloat(display.value);
        display.value = num * num;
    }
}

// Perform calculation
function calculateResult() {
    let display = document.getElementById("display").value;

    try {
        // Evaluate expression
        let result = eval(display); // using eval for simplicity in this basic calculator
        document.getElementById("display").value = result;
    } catch (error) {
        document.getElementById("display").value = "Error";
    }
}
