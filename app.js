// Select elements from the page
const expenseForm = document.querySelector("#expense-form");
const expenseName = document.querySelector("#expense-name");
const expenseAmount = document.querySelector("#expense-amount");
const expenseDate = document.querySelector("#expense-date");

const expenseList = document.querySelector("#expense-list");
const emptyMessage = document.querySelector("#empty-message");
const expenseCount = document.querySelector("#expense-count");
const totalAmount = document.querySelector("#total-amount");

const filterDate = document.querySelector("#filter-date");
const clearFilter = document.querySelector("#clear-filter");
const clearAllButton = document.querySelector("#clear-all");

// Load saved expenses, or start with an empty array
const savedExpenses = localStorage.getItem("expenses");
let expenses = savedExpenses ? JSON.parse(savedExpenses) : [];

// Save the expenses array in the browser
function saveExpenses() {
  localStorage.setItem("expenses", JSON.stringify(expenses));
}

// Update the expense list, message, count, total, and buttons
function renderExpenses() {
  expenseList.innerHTML = "";

  const selectedDate = filterDate.value;

  clearFilter.disabled = selectedDate === "";
  clearAllButton.disabled = expenses.length === 0;

  // Find expenses that match the selected date
  const visibleExpenses = expenses.filter(function (expense) {
    return selectedDate === "" || expense.date === selectedDate;
  });

  emptyMessage.hidden = visibleExpenses.length > 0;

  if (selectedDate !== "") {
    emptyMessage.textContent = "No expenses found for this date.";
  } else {
    emptyMessage.textContent = "No expenses yet. Add one to get started!";
  }

  // The count always includes all expenses
  expenseCount.textContent = `${expenses.length} ${
    expenses.length === 1 ? "expense" : "expenses"
  }`;

  let total = 0;

  expenses.forEach(function (expense, index) {
    // The total always includes all expenses
    total = total + expense.amount;

    // Skip expenses that do not match the selected date
    if (selectedDate !== "" && expense.date !== selectedDate) {
      return;
    }

    const listItem = document.createElement("li");
    listItem.className =
      "flex justify-between rounded-lg bg-slate-100 p-3";

    // Group the expense details and date together
    const expenseText = document.createElement("div");

    const expenseDetails = document.createElement("p");
    expenseDetails.textContent =
      `${expense.name} — ${expense.amount.toFixed(2)}`;

    const expenseDateText = document.createElement("p");
    expenseDateText.className = "mt-1 text-sm text-slate-500";
    expenseDateText.textContent = expense.date || "No date";

    expenseText.appendChild(expenseDetails);
    expenseText.appendChild(expenseDateText);

    // Create a delete button for this expense
    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Delete";
    deleteButton.className =
      "font-medium text-red-600 hover:text-red-800";
    deleteButton.setAttribute("aria-label", `Delete ${expense.name}`);

    deleteButton.addEventListener("click", function () {
      expenses.splice(index, 1);
      saveExpenses();
      renderExpenses();
    });

    listItem.appendChild(expenseText);
    listItem.appendChild(deleteButton);

    // Show the most recently added expense first
    expenseList.prepend(listItem);
  });

  totalAmount.textContent = total.toFixed(2);
}

// Add an expense when the form is submitted
expenseForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = expenseName.value.trim();
  const amount = Number(expenseAmount.value);
  const date = expenseDate.value;

  if (name === "") {
    alert("Please enter an expense name.");
    return;
  }

  if (!Number.isFinite(amount) || amount <= 0) {
    alert("Please enter an amount greater than zero.");
    return;
  }

  const expense = {
    name: name,
    amount: amount,
    date: date
  };

  expenses.push(expense);
  saveExpenses();
  renderExpenses();

  expenseForm.reset();
  expenseName.focus();
});

// Update the list when the selected filter date changes
filterDate.addEventListener("change", function () {
  renderExpenses();
});

// Remove the date filter
clearFilter.addEventListener("click", function () {
  filterDate.value = "";
  renderExpenses();
});

// Delete all expenses after confirmation
clearAllButton.addEventListener("click", function () {
  if (expenses.length === 0) {
    return;
  }

  const confirmed = confirm("Delete all expenses?");

  if (confirmed) {
    expenses = [];
    saveExpenses();
    renderExpenses();
  }
});

// Display saved expenses when the page opens
renderExpenses();