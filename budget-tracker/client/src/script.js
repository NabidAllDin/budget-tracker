// 1. SELECT DOM ELEMENTS
const balance = document.getElementById('balance');
const money_plus = document.getElementById('money-plus');
const money_minus = document.getElementById('money-minus');
const list = document.getElementById('list');
const form = document.getElementById('form');
const text = document.getElementById('text');
const amount = document.getElementById('amount');

// Toggle Buttons
const incomeBtn = document.getElementById('incomeBtn');
const expenseBtn = document.getElementById('expenseBtn');

// Global State for Transaction Type (Default to Income)
let isExpense = false;

// 2. FETCH TRANSACTIONS FROM LOCAL STORAGE
const localStorageTransactions = JSON.parse(localStorage.getItem('transactions'));
let transactions = localStorage.getItem('transactions') !== null ? localStorageTransactions : [];

// 3. EVENT LISTENERS

// Toggle Switch Logic
incomeBtn.addEventListener('click', () => {
    isExpense = false;
    incomeBtn.classList.add('active-income');
    expenseBtn.classList.remove('active-expense');
    // Optional: Change button text/color to match
});

expenseBtn.addEventListener('click', () => {
    isExpense = true;
    expenseBtn.classList.add('active-expense');
    incomeBtn.classList.remove('active-income');
});

// Add Transaction
form.addEventListener('submit', addTransaction);

// 4. FUNCTIONS

// Add new transaction
function addTransaction(e) {
    e.preventDefault();

    if (text.value.trim() === '' || amount.value.trim() === '') {
        alert('Please add a text and amount');
    } else {
        // Convert string to number
        let amountValue = +amount.value;

        // If 'Expense' mode is selected, ensure the number is negative
        if (isExpense) {
            amountValue = -Math.abs(amountValue);
        } else {
            amountValue = Math.abs(amountValue);
        }

        const transaction = {
            id: generateID(),
            text: text.value,
            amount: amountValue
        };

        transactions.push(transaction);

        addTransactionDOM(transaction);
        updateValues();
        updateLocalStorage();

        text.value = '';
        amount.value = '';
    }
}

// Generate random ID
function generateID() {
    return Math.floor(Math.random() * 100000000);
}

// Add transactions to DOM list
function addTransactionDOM(transaction) {
    // Get sign
    const sign = transaction.amount < 0 ? '-' : '+';
    const itemClass = transaction.amount < 0 ? 'minus' : 'plus';

    const item = document.createElement('li');

    // Add class based on value
    item.classList.add(itemClass);

    item.innerHTML = `
    ${transaction.text} <span>${sign}${Math.abs(transaction.amount)}</span>
    <button class="delete-btn" onclick="removeTransaction(${transaction.id})">x</button>
  `;

    list.appendChild(item);
}

// Update the balance, income and expense
function updateValues() {
    const amounts = transactions.map(transaction => transaction.amount);

    // Calculate Total Balance
    const total = amounts.reduce((acc, item) => (acc += item), 0).toFixed(2);

    // Calculate Income
    const income = amounts
        .filter(item => item > 0)
        .reduce((acc, item) => (acc += item), 0)
        .toFixed(2);

    // Calculate Expense
    const expense = (
        amounts.filter(item => item < 0).reduce((acc, item) => (acc += item), 0) *
        -1
    ).toFixed(2);

    balance.innerText = `$${total}`;
    money_plus.innerText = `+$${income}`;
    money_minus.innerText = `-$${expense}`;
}

// Remove transaction by ID
function removeTransaction(id) {
    transactions = transactions.filter(transaction => transaction.id !== id);
    updateLocalStorage();
    init();
}

// Update Local Storage Transactions
function updateLocalStorage() {
    localStorage.setItem('transactions', JSON.stringify(transactions));
}

// Init app
function init() {
    list.innerHTML = '';
    transactions.forEach(addTransactionDOM);
    updateValues();
}

init();