const sumIntegers = () => {
    const contentDiv = document.getElementById('content');
    
    const input1 = prompt("Enter the first integer:");
    const input2 = prompt("Enter the second integer:");

    const num1 = parseInt(input1);
    const num2 = parseInt(input2);

    const isInteger = (value, originalInput) => {
        return !isNaN(value) && Number.isInteger(value) && originalInput !== null && originalInput.trim() !== "";
    };

    if (isInteger(num1, input1) && isInteger(num2, input2)) {
        const sum = num1 + num2;
        
        const sumSpan = document.createElement('span');
        sumSpan.textContent = sum;
        sumSpan.style.color = 'red';
        sumSpan.style.fontWeight = 'bold';

        const resultText = document.createTextNode(`${num1} + ${num2} = `);
        contentDiv.appendChild(resultText);
        contentDiv.appendChild(sumSpan);
    } else {
        const errorText = document.createTextNode('You must enter integers. You entered ');

        const errorSpan = document.createElement('span');
        errorSpan.textContent = "Error!";
        errorSpan.style.color = 'red';
        errorSpan.style.fontWeight = 'bold';

        contentDiv.appendChild(errorSpan);
        contentDiv.appendChild(document.createTextNode(' '));
        contentDiv.appendChild(errorText);
        contentDiv.appendChild(document.createTextNode(`"${input1}" and "${input2}". Try again.`));
    }
};

sumIntegers();