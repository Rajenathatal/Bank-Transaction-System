document.getElementById("transactionForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const cardNumber = document.getElementById("card_number").value.trim();
    const cvv = document.getElementById("cvv").value.trim();
    const amount = parseInt(document.getElementById("amount").value.trim(), 10);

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
        card_number: cardNumber,
        cvv: cvv,
        amount: amount,
        type: type,
        date: document.getElementById("date").value,
        address: ""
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

document.getElementById("loadBtn").addEventListener("click", loadTransactions);
document.getElementById("sortAmountBtn").addEventListener("click", sortByAmount);
document.getElementById("sortDateBtn").addEventListener("click", sortByDate);
document.getElementById("sortNameBtn").addEventListener("click", sortByName);

let transactions = [];

// =========================
// LOAD USER TRANSACTIONS
// =========================
async function loadTransactions() {
    const username = document.getElementById("name").value.trim();

    if (!username) {
        alert("Enter your Name first so we can load YOUR transactions only.");
        return;
    }

    const res = await fetch("get_transactions.php?user=" + encodeURIComponent(username));
    transactions = await res.json();
    displayTransactions(transactions);
}

// =========================
// DISPLAY TABLE
// =========================
function displayTransactions(list) {
    const tbody = document.querySelector("#transactionTable tbody");
    tbody.innerHTML = "";

    list.forEach(t => {
        const row = `
            <tr>
                <td>${t.user_name}</td>
                <td>${t.amount}</td>
                <td>${t.address}</td>
                <td>${t.type}</td>
                <td>${t.date}</td>
            </tr>`;
        tbody.innerHTML += row;
    });
}

// RADIX SORT (NUMBERS)
function getMax(list) {
    let max = 0;
    for (let n of list) {
        if (n > max) max = n;
    }
    return max;
}

function countingSort(arr, exp, keyFunc) {
    const output = new Array(arr.length);
    const count = new Array(10).fill(0);

    for (let i = 0; i < arr.length; i++) {
        const index = Math.floor(keyFunc(arr[i]) / exp) % 10;
        count[index]++;
    }

    for (let i = 1; i < 10; i++) {
        count[i] += count[i - 1];
    }

    for (let i = arr.length - 1; i >= 0; i--) {
        const index = Math.floor(keyFunc(arr[i]) / exp) % 10;
        output[--count[index]] = arr[i];
    }

    for (let i = 0; i < arr.length; i++) {
        arr[i] = output[i];
    }
}

function radixSort(arr, keyFunc) {
    let max = getMax(arr.map(keyFunc));
    for (let exp = 1; Math.floor(max / exp) > 0; exp *= 10) {
        countingSort(arr, exp, keyFunc);
    }
}

function sortByAmount() {
    radixSort(transactions, t => Number(t.amount));
    displayTransactions(transactions);
}

function sortByDate() {
    // Convert yyyy-mm-dd into a sortable number YYYYMMDD
    radixSort(transactions, t => Number(t.date.replace(/-/g, "")));
    displayTransactions(transactions);
}

function sortByName() {
    // Cannot do Radix Sort on variable-length strings → keep localeCompare
    transactions.sort((a, b) => a.user_name.localeCompare(b.user_name));
    displayTransactions(transactions);
}
