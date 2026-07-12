document.addEventListener("DOMContentLoaded", () => {
    const display = document.getElementById("display");
    const buttons = document.querySelectorAll(".btn");

    // Loop through buttons and attach an event listener to each
    buttons.forEach(button => {
        button.addEventListener("click", () => {
            const value = button.getAttribute("data-value");
            const action = button.getAttribute("data-action");

            if (action === "clear") {
                // Clear the entire screen
                display.value = "";
            } 
            else if (action === "delete") {
                // Delete the last character
                display.value = display.value.slice(0, -1);
            } 
            else if (action === "calculate") {
                // Evaluate the expression using if-else validation
                if (display.value.trim() !== "") {
                    try {
                        // Using Function constructor to evaluate safely instead of eval()
                        display.value = new Function(`return ${display.value}`)();
                    } catch (error) {
                        display.value = "Error";
                    }
                }
            } 
            else {
                // Prevent duplicate consecutive operators
                const lastChar = display.value.slice(-1);
                const operators = ["+", "-", "*", "/"];
                
                if (operators.includes(value) && operators.includes(lastChar)) {
                    // Replace the last operator instead of adding a new one
                    display.value = display.value.slice(0, -1) + value;
                } else {
                    display.value += value;
                }
            }
        });
    });
});