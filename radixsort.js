document.getElementById("transactionForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const accountNumber = document.getElementById("account_number").value.trim();
    const cardNumber = document.getElementById("card_number").value.trim();
    const cvv = document.getElementById("cvv").value.trim();
    const amount = parseInt(document.getElementById("amount").value.trim(), 10);

    // ✅ Validation rules
    if (!/^\d{9,18}$/.test(accountNumber)) {
        alert("Account Number must be between 9 and 18 digits.");
        return;
    }

    if (!/^\d{9,18}$/.test(cardNumber)) {
        alert("Card Number must be between 9 and 18 digits.");
        return;
    }

    if (!/^\d{3,4}$/.test(cvv)) {
        alert("CVV must be 3 or 4 digits.");
        return;
    }

    const type = document.getElementById("type").value;
    if (type === "Withdrawal" && amount > 10000) {
        alert("Withdrawal amount cannot exceed ₹10,000.");
        return;
    }

    const data = {
        name: document.getElementById("name").value.trim(),
        account_number: accountNumber,
        card_number: cardNumber,
        cvv: cvv,
        address: document.getElementById("address").value.trim(),
        amount: amount,
        type: type,
        date: document.getElementById("date").value
    };

    const res = await fetch("save_transaction.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    });

    const responseText = await res.text();
    alert(responseText);

    if (responseText.includes("Transaction saved")) {
        await loadTransactions();
    }
});

// ---------- BUTTON EVENT LISTENERS ----------
document.getElementById("loadBtn").addEventListener("click", loadTransactions);
document.getElementById("sortAmountBtn").addEventListener("click", sortByAmount);
document.getElementById("sortDateBtn").addEventListener("click", sortByDate);
document.getElementById("sortNameBtn").addEventListener("click", sortByName);

let transactions = [];

// ---------- LOAD TRANSACTIONS ----------
async function loadTransactions() {
    const res = await fetch("get_transactions.php");
    transactions = await res.json();
    displayTransactions(transactions);
}

// ---------- DISPLAY TRANSACTIONS ----------
function displayTransactions(list) {
    const tbody = document.querySelector("#transactionTable tbody");
    tbody.innerHTML = "";
    list.forEach(t => {
        const row = `<tr>
            <td>${t.id}</td>
            <td>${t.user_name}</td>
            <td>${t.account_number}</td>
            <td>${t.card_number}</td>
            <td>${t.cvv}</td>
            <td>${t.address}</td>
            <td>${t.amount}</td>
            <td>${t.type}</td>
            <td>${t.date}</td>
        </tr>`;
        tbody.innerHTML += row;
    });
}

// ---------- SORT FUNCTIONS ----------
function sortByAmount() {
    transactions.sort((a, b) => Number(a.amount) - Number(b.amount));
    displayTransactions(transactions);
}

function sortByDate() {
    transactions.sort((a, b) => new Date(a.date) - new Date(b.date));
    displayTransactions(transactions);
}

function sortByName() {
    transactions.sort((a, b) => a.user_name.localeCompare(b.user_name));
    displayTransactions(transactions);
}
