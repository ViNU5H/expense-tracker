const expenseForm = document.querySelector("#expense-form");
const expenseName = document.querySelector("#expense-name");
const expenseAmount = document.querySelector("#expense-amount");
const expenseList = document.querySelector("#expense-list");

expenseForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = expenseName.value.trim();
  const amount = Number(expenseAmount.value);

  if (name === "") {
    alert("Please enter an expense name.");
    return;
  }

  const listItem = document.createElement("li");
  listItem.className = "flex justify-between rounded-lg bg-slate-100 p-3";
  listItem.textContent = `${name} — ${amount.toFixed(2)}`;

  expenseList.appendChild(listItem);
  expenseForm.reset();
});