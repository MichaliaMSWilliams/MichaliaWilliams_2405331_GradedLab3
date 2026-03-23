let receipts = JSON.parse(localStorage.getItem("receipts")) || [];
let lastGeneratedReceipt = null;

// DISPLAY CURRENT TIME
function updateTime() {
    const now = new Date();
    document.getElementById("currentTime").textContent = now.toLocaleString();
}
setInterval(updateTime, 1000);
updateTime();

// GET FORM DATA
function getFormData() {
    const gender = document.querySelector('input[name="gender"]:checked');
    return {
        id: Date.now(),
        username: document.getElementById("username").value,
        gender: gender ? gender.value : "",
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        address: document.getElementById("address").value,
        amount: document.getElementById("amount").value,
        paymentdate: document.getElementById("paymentdate").value,
        rentperiod: document.getElementById("rentperiod").value,
        to: document.getElementById("to").value,
        paymentmethod: document.getElementById("paymentmethod").value,
        notes: document.getElementById("notes").value
    };
}

// DISPLAY SINGLE RECEIPT
function displayReceipt(receipt) {
    return `
        <div class="receipt-item">
            <h3>${receipt.username}</h3>
            <p><strong>Email:</strong> ${receipt.email}</p>
            <p><strong>Amount(JMD):</strong> $${receipt.amount}</p>
            <p><strong>Payment Date:</strong> ${receipt.paymentdate}</p>
            <button onclick="deleteReceipt(${receipt.id})">Delete</button>
        </div>
    `;
}

// GENERATE RECEIPT
document.getElementById("generateBtn").addEventListener("click", () => {
    alert("Generate Button Clicked"); // Task 5: button alert
    const form = document.getElementById("receiptform");
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const receipt = getFormData();
    lastGeneratedReceipt = receipt;

    const container = document.getElementById("receiptCard");
    container.innerHTML += displayReceipt(receipt);

    form.reset();
});

// SAVE RECEIPT
document.getElementById("saveBtn").addEventListener("click", () => {
    alert("Save Button Clicked"); // Task 5: button alert
    if (!lastGeneratedReceipt) {
        alert("Generate a receipt first!");
        return;
    }
    receipts.push(lastGeneratedReceipt);
    localStorage.setItem("receipts", JSON.stringify(receipts));
    renderReceipts();
});

// EDIT LAST RECEIPT
document.getElementById("editBtn").addEventListener("click", () => {
    alert("Edit Last Button Clicked"); // Task 5: button alert
    if (!lastGeneratedReceipt) {
        alert("No receipt to edit yet!");
        return;
    }
    const fields = ["username","email","phone","address","amount","paymentdate","rentperiod","to","paymentmethod","notes"];
    fields.forEach(f => {
        document.getElementById(f).value = lastGeneratedReceipt[f] || "";
    });
    if(lastGeneratedReceipt.gender){
        document.querySelector(`input[name="gender"][value="${lastGeneratedReceipt.gender}"]`).checked = true;
    }
});

// PRINT
document.getElementById("printBtn").addEventListener("click", () => {
    alert("Print Button Clicked"); // Task 5: button alert
    window.print();
});

// DELETE ONE
function deleteReceipt(id){
    receipts = receipts.filter(r => r.id !== id);
    localStorage.setItem("receipts", JSON.stringify(receipts));
    renderReceipts();
}

// RENDER RECEIPTS
function renderReceipts(){
    const container = document.getElementById("receiptCard");
    if(receipts.length === 0){
        container.innerHTML = "<p>No receipts saved.</p>";
        return;
    }
    container.innerHTML = receipts.map(r => displayReceipt(r)).join("");
    container.innerHTML += `<br><button onclick="clearReceipts()">Delete All</button>`;
}

// DELETE ALL
function clearReceipts(){
    receipts = [];
    localStorage.removeItem("receipts");
    renderReceipts();
}

// LOAD RECEIPTS ON PAGE LOAD
window.onload = renderReceipts;