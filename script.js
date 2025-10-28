let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function updateDashboard() {
  const income = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const expense = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = income - expense;

  document.getElementById("total-balance").textContent = "₹" + balance.toFixed(2);
  document.getElementById("total-income").textContent = "₹" + income.toFixed(2);
  document.getElementById("total-expense").textContent = "₹" + expense.toFixed(2);

  renderTable();
  renderCharts(income, expense);
}

function addTransaction(e) {
  e.preventDefault();

  const description = document.getElementById("desc").value.trim();
  const amount = parseFloat(document.getElementById("amount").value);
  const category = document.getElementById("category").value;
  const type = document.getElementById("type").value;

  if (!description || isNaN(amount)) {
    alert("Please enter valid details!");
    return;
  }

  const newTransaction = { description, amount, category, type, date: new Date().toLocaleDateString() };
  transactions.push(newTransaction);
  localStorage.setItem("transactions", JSON.stringify(transactions));

  document.getElementById("transaction-form").reset();
  updateDashboard();
}

function renderTable() {
  const tableBody = document.getElementById("transaction-body");
  tableBody.innerHTML = "";

  transactions.forEach((t, index) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${t.description}</td>
      <td>${t.category}</td>
      <td>${t.type}</td>
      <td>₹${t.amount}</td>
      <td>${t.date}</td>
      <td><button onclick="deleteTransaction(${index})">❌</button></td>
    `;
    tableBody.appendChild(row);
  });
}

function deleteTransaction(index) {
  transactions.splice(index, 1);
  localStorage.setItem("transactions", JSON.stringify(transactions));
  updateDashboard();
}

function renderCharts(income, expense) {
  const ctx1 = document.getElementById("expenseChart").getContext("2d");
  const ctx2 = document.getElementById("barChart").getContext("2d");

  const expenseData = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + curr.amount;
      return acc;
    }, {});

  new Chart(ctx1, {
    type: "pie",
    data: {
      labels: Object.keys(expenseData),
      datasets: [
        {
          data: Object.values(expenseData),
          backgroundColor: ["#FF6384", "#36A2EB", "#FFCE56", "#4CAF50"],
        },
      ],
    },
  });

  new Chart(ctx2, {
    type: "bar",
    data: {
      labels: ["Income", "Expense"],
      datasets: [
        {
          label: "Monthly Overview",
          data: [income, expense],
          backgroundColor: ["#2ecc71", "#e74c3c"],
        },
      ],
    },
  });
}

document.getElementById("transaction-form").addEventListener("submit", addTransaction);

updateDashboard();