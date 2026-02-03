// q3_foodorders.js
const fs = require("fs");
const prompt = require("prompt-sync")();

function ensureFile() {
    if (!fs.existsSync("Orders.json")) {
        fs.writeFileSync("Orders.json", "[]");
    }
}

function addOrder(item, qty, price) {
    ensureFile();
    const orders = JSON.parse(fs.readFileSync("Orders.json", "utf-8"));
    orders.push({ item, qty, price, total: qty * price });
    fs.writeFileSync("Orders.json", JSON.stringify(orders, null, 2));
}

function totalSales() {
    const orders = JSON.parse(fs.readFileSync("Orders.json", "utf-8"));
    return orders.reduce((sum, o) => sum + o.total, 0);
}

// Menu-driven program
function menu() {
    while (true) {
        console.log("\n1. Add Order");
        console.log("2. View Total Sales");
        console.log("3. Exit");

        const choice = prompt("Enter choice: ");

        if (choice === "1") {
            let item = prompt("Item name: ");
            let qty = parseInt(prompt("Quantity: "));
            let price = parseFloat(prompt("Unit price: "));
            addOrder(item, qty, price);
            console.log("Order added!");
        } 
        else if (choice === "2") {
            console.log("Total Sales =", totalSales());
        } 
        else if (choice === "3") {
            break;
        } 
        else {
            console.log("Invalid choice");
        }
    }
}

menu();
