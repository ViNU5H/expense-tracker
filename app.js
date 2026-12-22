const expenseForm = document.querySelector("#expense-form");
const expenseName = document.querySelector("#expense-name");
const expenseAmount = document.querySelector("#expense-amount");
const expenseList = document.querySelector("#expense-list");
const totalAmount = document.querySelector("#total-amount");
const emptyMessage = document.querySelector("#empty-message");
const expenseDate = document.querySelector("#expense-date");
const expenseCount = document.querySelector("#expense-count");
const filterDate = document.querySelector("#filter-date");
const clearFilter = document.querySelector("#clear-filter");

// Load saved expenses, or start with an empty array.
const savedExpenses = localStorage.getItem("expenses");
let expenses = savedExpenses ? JSON.parse(savedExpenses) : [];

function saveExpenses() {
  localStorage.setItem("expenses", JSON.stringify(expenses));
}

function renderExpenses() {
  // Clear the old list before rebuilding it.
  expenseList.innerHTML = "";
  document.querySelector("#clear-all").disabled = expenses.length === 0;
  const selectedDate = filterDate.value;
  clearFilter.disabled = selectedDate === "";
  emptyMessage.hidden = expenses.some(
    (expense) => !selectedDate || expense.date === selectedDate,
  );
  emptyMessage.textContent = selectedDate
    ? "No expenses found for this date."
    : "No expenses yet. Add one to get started!";
  expenseCount.textContent = `${expenses.length} ${expenses.length === 1 ? "expense" : "expenses"} total`;

  let total = 0;

  expenses.forEach(function (expense, index) {
    total += expense.amount;
    if (selectedDate && expense.date !== selectedDate) return;
    const listItem = document.createElement("li");
    listItem.className = "flex justify-between rounded-lg bg-slate-100 p-3";

    const expenseText = document.createElement("div");

    const expenseDetails = document.createElement("p");
    expenseDetails.textContent = `${expense.name} — ${expense.amount.toFixed(2)}`;

    const expenseDateText = document.createElement("p");
    expenseDateText.className = "mt-1 text-sm text-slate-500";
    expenseDateText.textContent = expense.date || "No date";

    expenseText.appendChild(expenseDetails);
    expenseText.appendChild(expenseDateText);

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.setAttribute("aria-label", `Delete ${expense.name}`);
    deleteButton.className = "font-medium text-red-600 hover:text-red-800";

    deleteButton.addEventListener("click", function () {
      expenses.splice(index, 1);
      saveExpenses();
      renderExpenses();
    });

    listItem.appendChild(expenseText);
    listItem.appendChild(deleteButton);
    expenseList.prepend(listItem);
  });

  totalAmount.textContent = total.toFixed(2);
}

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
    date: date,
  };

  expenses.push(expense);
  saveExpenses();
  renderExpenses();
  expenseForm.reset();
  expenseName.focus();
});

// Show any expenses saved during an earlier visit.
renderExpenses();
filterDate.addEventListener("change", renderExpenses);
clearFilter.addEventListener("click", function () {
  filterDate.value = "";
  renderExpenses();
});

document.querySelector("#clear-all").addEventListener("click", () => {
  if (expenses.length === 0 || !confirm("Clear all expenses?")) return;
  expenses = [];
  saveExpenses();
  renderExpenses();
});
