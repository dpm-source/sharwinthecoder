
function getbalance() {
    return Number(document.getElementById("balance-amount").innerText);
}

function printbalance(num) {
    document.getElementById("balance-amount").innerText = num;
}

function getamount() {
    return Number(document.getElementById("amount").value);
}

function showmessage(text) {
    document.getElementById("message").innerText = text;
}

function clearamount() {
    document.getElementById("amount").value = "";
}

function isamountvalid() {
    let type = document.getElementById("amount").value;

    if (type.trim() == "") {
        showmessage("Please enter the amount");
        return false;
    }
    else if (Number(type) <= 0 || !Number.isFinite(Number(type))) {
        showmessage("Amount must be more than zero");
        return false;
    }
    else {
        return true;
    }
}

// Deposit button
document.getElementById("deposit-btn").addEventListener("click", function () {

    if (isamountvalid() == false) {
        return;
    }

    let amount = getamount();
    let newbalance = getbalance() + amount;

    printbalance(newbalance);
    showmessage("Deposited " + amount + " successfully");
    clearamount();
});

// Withdraw button
document.getElementById("withdraw-btn").addEventListener("click", function () {

    if (isamountvalid() == false) {
        return;
    }

    let amount = getamount();
    let newbalance = getbalance() - amount;

    if (newbalance < 0) {
        showmessage("Insufficient balance");
        return;
    }

    printbalance(newbalance);
    showmessage("Withdrawn " + amount + " successfully");
    clearamount();
});
