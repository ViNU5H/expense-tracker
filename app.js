const expenseForm = document.querySelector("#expense-form");
const expenseName = document.querySelector("#expense-name");
const expenseAmount = document.querySelector("#expense-amount");

expenseForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = expenseName.value;
  const amount = Number(expenseAmount.value);

  console.log("Expense:", name);
  console.log("Amount:", amount);
});