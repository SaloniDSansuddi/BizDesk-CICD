
// Sample application data

let invoices = [
    { id: "INV-001", customer: "Rahul Sharma", amount: 15000, status: "Paid" },
    { id: "INV-002", customer: "Priya Enterprises", amount: 8500, status: "Pending" },
    { id: "INV-003", customer: "Arun Kumar", amount: 12000, status: "Paid" }
];

let customers = [
    { name: "Rahul Sharma", email: "rahul@gmail.com", phone: "9876543210" },
    { name: "Priya Enterprises", email: "priya@gmail.com", phone: "9876543211" },
    { name: "Arun Kumar", email: "arun@gmail.com", phone: "9876543212" }
];

let expenses = [
    { description: "Office Rent", amount: 8000 },
    { description: "Internet Bill", amount: 2000 },
    { description: "Stationery", amount: 2000 }
];

// Navigation

const navigationLinks = document.querySelectorAll(".sidebar nav a");

navigationLinks.forEach(link => {
    link.addEventListener("click", function(event) {
        event.preventDefault();

        navigationLinks.forEach(item => item.classList.remove("active"));
        this.classList.add("active");

        document.querySelectorAll(".page").forEach(page => {
            page.classList.remove("active-page");
        });

        const selectedPage = this.dataset.page;
        document.getElementById(selectedPage).classList.add("active-page");

        document.getElementById("page-title").textContent =
            this.textContent.trim();

        if (selectedPage === "invoices") displayInvoices();
        if (selectedPage === "customers") displayCustomers();
        if (selectedPage === "expenses") displayExpenses();
    });
});

// Invoice Management

function displayInvoices() {
    const list = document.getElementById("invoice-list");

    list.innerHTML = invoices.map(invoice => `
        <tr>
            <td>${invoice.id}</td>
            <td>${escapeHTML(invoice.customer)}</td>
            <td>₹${invoice.amount.toLocaleString("en-IN")}</td>
            <td>
                <span class="${invoice.status === "Paid" ? "paid" : "pending"}">
                    ${invoice.status}
                </span>
                ${invoice.status === "Pending" ?
                    `<button onclick="markPaid('${invoice.id}')">Mark Paid</button>` : ""}
            </td>
        </tr>
    `).join("");

    updateDashboard();
}

function addInvoice() {
    const customer = prompt("Enter customer name:");
    if (!customer || !customer.trim()) return;

    const amount = Number(prompt("Enter invoice amount:"));

    if (!Number.isFinite(amount) || amount <= 0) {
        alert("Please enter a valid amount.");
        return;
    }

    const id = "INV-" + String(invoices.length + 1).padStart(3, "0");

    invoices.push({
        id,
        customer: customer.trim(),
        amount,
        status: "Pending"
    });

    displayInvoices();
    alert("Invoice created successfully!");
}

function markPaid(id) {
    const invoice = invoices.find(item => item.id === id);

    if (invoice) {
        invoice.status = "Paid";
        displayInvoices();
    }
}

// Customer Management

function displayCustomers() {
    const list = document.getElementById("customer-list");

    list.innerHTML = customers.map(customer => `
        <tr>
            <td>${escapeHTML(customer.name)}</td>
            <td>${escapeHTML(customer.email)}</td>
            <td>${escapeHTML(customer.phone)}</td>
        </tr>
    `).join("");
}

function addCustomer() {
    const name = prompt("Enter customer name:");
    if (!name || !name.trim()) return;

    const email = prompt("Enter customer email:");
    if (!email || !email.trim()) return;

    const phone = prompt("Enter customer phone number:");
    if (!phone || !phone.trim()) return;

    customers.push({
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim()
    });

    displayCustomers();
    alert("Customer added successfully!");
}

// Expense Management

function displayExpenses() {
    const list = document.getElementById("expense-list");

    list.innerHTML = expenses.map(expense => `
        <tr>
            <td>${escapeHTML(expense.description)}</td>
            <td>₹${expense.amount.toLocaleString("en-IN")}</td>
        </tr>
    `).join("");

    updateDashboard();
}

function addExpense() {
    const description = prompt("Enter expense description:");
    if (!description || !description.trim()) return;

    const amount = Number(prompt("Enter expense amount:"));

    if (!Number.isFinite(amount) || amount <= 0) {
        alert("Please enter a valid amount.");
        return;
    }

    expenses.push({
        description: description.trim(),
        amount
    });

    displayExpenses();
    alert("Expense added successfully!");
}

// Dashboard Updates

function updateDashboard() {
    const revenue = invoices
        .filter(item => item.status === "Paid")
        .reduce((sum, item) => sum + item.amount, 0);

    const outstanding = invoices
        .filter(item => item.status === "Pending")
        .reduce((sum, item) => sum + item.amount, 0);

    const totalExpenses = expenses.reduce(
        (sum, item) => sum + item.amount, 0
    );

    document.getElementById("revenue").textContent =
        "₹" + revenue.toLocaleString("en-IN");

    document.getElementById("invoice-count").textContent = invoices.length;

    document.getElementById("outstanding").textContent =
        "₹" + outstanding.toLocaleString("en-IN");

    document.getElementById("expense-total").textContent =
        "₹" + totalExpenses.toLocaleString("en-IN");

    document.getElementById("recent-invoices").innerHTML =
        invoices.slice(-3).reverse().map(invoice => `
            <tr>
                <td>${invoice.id}</td>
                <td>${escapeHTML(invoice.customer)}</td>
                <td>₹${invoice.amount.toLocaleString("en-IN")}</td>
                <td>
                    <span class="${invoice.status === "Paid" ? "paid" : "pending"}">
                        ${invoice.status}
                    </span>
                </td>
            </tr>
        `).join("");
}

// Basic HTML escaping for user-entered text

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// Initial display

displayInvoices();
displayCustomers();
displayExpenses();
updateDashboard();
