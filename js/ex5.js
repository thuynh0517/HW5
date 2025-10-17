const displayNumberTable = () => {
    const outputDiv = document.getElementById('output');
    const table = document.createElement('table');
    table.classList.add('number-table');

    for (let i = 1; i <= 12; i++) {
        const row = document.createElement('tr');
        const cell = document.createElement('td');
        cell.textContent = i;
        cell.classList.add('number-cell');

        if (i % 4 === 0) {
            cell.classList.add('blue-background');
        }

        row.appendChild(cell);
        table.appendChild(row);
    }

    outputDiv.appendChild(table);
};

displayNumberTable();