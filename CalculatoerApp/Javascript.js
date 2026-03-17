//get our buttons from the DOM
var buttons = document.querySelectorAll('.btn-number, .btn-operator')
var equalsButton = document.querySelector('.btn-equals')
var display = document.querySelector('.display')
var clearButton= document.querySelector('.btn-clear')

let displayData = "";

//loop over the buttons
buttons.forEach(button => {

    //for each button, we want to add a "click" event listener
    button.addEventListener('click', () => { 

        //get the value of the clicked button from the attribute
        const buttonValue = button.getAttribute('data-num');

        //update our displayData variable with the value of the clicked button
        displayData += buttonValue;
        //update the display with the new value
        display.textContent = displayData
    })
})

// add an event listener to the equals button
equalsButton.addEventListener('click', () => { 

    // use the eval() function to evaluate the expression and output it to the display
    displayData = eval(displayData)
    display.textContent = displayData// textContent property sets or returns the text content of the specified node, and all its descendants.
})

clearButton.addEventListener('click', () => {

displayData = "";
display.textContent = displayData;
});
