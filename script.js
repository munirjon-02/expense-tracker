let expenses = JSON.parse(localStorage.getItem('expenses')) || [];

const filterMonth = document.getElementById('filterMonth');
const filterYear = document.getElementById('filterYear');

function updateYearOptions() {
    const years = [...new Set(expenses.map(e => e.date.split('-')[0]))];
    const selectedYear = filterYear.value; // save current selection
    filterYear.innerHTML = '<option value="all">All Years</option>';
    years.sort((a,b) => b-a).forEach(year => {
        const option = document.createElement('option');
        option.value = year;
        option.textContent = year;
        if (year === selectedYear) option.selected = true; // preserve selection
        filterYear.appendChild(option);
    });
}

function updateList() {
    const list = document.getElementById('expenseList');
    const balanceEl = document.getElementById('balance');
    list.innerHTML = '';
    let balance = 0;

    // Sort expenses by date (newest first)
    expenses.sort((a, b) => new Date(b.date) - new Date(a.date));

    // Apply month/year filters
    const filteredExpenses = expenses.filter(expense => {
        let passMonth = filterMonth.value === 'all' || expense.date.slice(5,7) === filterMonth.value;
        let passYear = filterYear.value === 'all' || expense.date.slice(0,4) === filterYear.value;
        return passMonth && passYear;
    });

    filteredExpenses.forEach((expense, index) => {
        balance += Number(expense.amount);
        const li = document.createElement('li');
        li.innerHTML = `
            <div class="expense-info">
                ${expense.desc} - $${expense.amount} (${expense.category})<br>
                <small>Date: ${expense.date}</small>
            </div>
            <button class="delete-btn" onclick="deleteExpense(${index})">Delete</button>
        `;
        list.appendChild(li);
    });

    balanceEl.textContent = balance.toFixed(2);
    localStorage.setItem('expenses', JSON.stringify(expenses));
    updateYearOptions();
}

function addExpense() {
    const desc = document.getElementById('desc').value.trim();
    const amount = document.getElementById('amount').value;
    const category = document.getElementById('category').value;
    const date = document.getElementById('date').value;

    if (!desc || !amount || !category || !date) {
        alert('Please fill out all fields');
        return;
    }

    expenses.push({ desc, amount, category, date });
    document.getElementById('desc').value = '';
    document.getElementById('amount').value = '';
    document.getElementById('category').value = '';
    document.getElementById('date').value = '';

    updateList();
}

function deleteExpense(index) {
    expenses.splice(index, 1);
    updateList();
}

document.getElementById('addBtn').addEventListener('click', addExpense);
document.getElementById('clearBtn').addEventListener('click', () => {
    if (confirm('Are you sure you want to clear all expenses?')) {
        expenses = [];
        updateList();
    }
});

filterMonth.addEventListener('change', updateList);
filterYear.addEventListener('change', updateList);

// Initialize list on page load
updateList();