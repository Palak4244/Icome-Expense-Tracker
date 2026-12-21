// Get elements from the page
const form = document.querySelector("#transaction-form");
const descriptionInput = document.querySelector("#description");
const amountInput = document.querySelector("#amount");
const typeInput = document.querySelector("#type");
const categoryInput = document.querySelector("#category");
const dateInput = document.querySelector("#date");
const errorMessage = document.querySelector("#error-message");
const transactionList = document.querySelector("#transaction-list");
const emptyMessage = document.querySelector("#empty-message");
const totalIncomeEl = document.querySelector("#total-income");
const totalExpenseEl = document.querySelector("#total-expense");
const balanceEl = document.querySelector("#balance");

// Load saved transactions from localStorage
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

// Save transactions to localStorage
const saveTransactions = () => {
  localStorage.setItem("transactions", JSON.stringify(transactions));
};

// Format a number as rupees
const formatMoney = (number) => {
  return `₹${number.toFixed(2)}`;
};

// Calculate and show income, expenses and balance
const updateSummary = () => {
  const totalIncome = transactions
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + item.amount, 0);

  const totalExpense = transactions
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + item.amount, 0);

  totalIncomeEl.textContent = formatMoney(totalIncome);
  totalExpenseEl.textContent = formatMoney(totalExpense);
  balanceEl.textContent = formatMoney(totalIncome - totalExpense);
};

// Show all transactions on the page
const showTransactions = () => {
  transactionList.innerHTML = "";

  // Show or hide the empty message
  if (transactions.length === 0) {
    emptyMessage.style.display = "block";
  } else {
    emptyMessage.style.display = "none";
  }

  transactions.forEach((item) => {
    const li = document.createElement("li");
    li.classList.add("transaction", item.type);

    const sign = item.type === "income" ? "+" : "-";

    li.innerHTML = `
      <div class="transaction-info">
        <strong></strong>
        <small>${item.category} | ${item.date}</small>
      </div>
      <div class="transaction-amount">
        ${sign}${formatMoney(item.amount)}
        <span>${item.type}</span>
      </div>
      <button class="delete-btn">Delete</button>
    `;

    // textContent keeps the description safe from HTML tags
    li.querySelector("strong").textContent = item.description;

    li.querySelector(".delete-btn").addEventListener("click", () => {
      deleteTransaction(item.id);
    });

    transactionList.appendChild(li);
  });
};

// Delete a transaction by its id
const deleteTransaction = (id) => {
  transactions = transactions.filter((item) => item.id !== id);
  saveTransactions();
  showTransactions();
  updateSummary();
};

// Check the form values. Returns an error message or an empty string
const validateForm = () => {
  if (
    descriptionInput.value.trim() === "" ||
    amountInput.value === "" ||
    typeInput.value === "" ||
    categoryInput.value === "" ||
    dateInput.value === ""
  ) {
    return "Please fill in all the fields.";
  }

  if (Number(amountInput.value) <= 0) {
    return "Amount must be greater than zero.";
  }

  return "";
};

// Handle form submit
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const error = validateForm();
  if (error !== "") {
    errorMessage.textContent = error;
    return;
  }

  errorMessage.textContent = "";

  const newTransaction = {
    id: Date.now(),
    description: descriptionInput.value.trim(),
    amount: Number(amountInput.value),
    type: typeInput.value,
    category: categoryInput.value,
    date: dateInput.value,
  };

  transactions.push(newTransaction);
  saveTransactions();
  showTransactions();
  updateSummary();
  form.reset();
});

// Show saved data when the page loads
showTransactions();
updateSummary();
