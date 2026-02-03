// q2_products.js
const fs = require("fs");

// Create new products file
function createProductFile() {
    const header = "ProdID,Description,Price,Stock\n";
    fs.writeFileSync("Prod.csv", header);
    console.log("Prod.csv created!");
}

// Add new product
function addProduct(prodID, desc, price, stock) {
    const line = `${prodID},${desc},${price},${stock}\n`;
    fs.writeFileSync("Prod.csv", line, { flag: "a" });
    console.log("Product added!");
}

// Find products below buffer stock < 10
function getLowStockProducts() {
    const data = fs.readFileSync("Prod.csv", "utf-8").trim().split("\n");
    const products = data.slice(1); // remove header

    let low = [];

    products.forEach(row => {
        const [id, desc, price, stock] = row.split(",");
        if (parseInt(stock) < 10) {
            low.push({ id, desc, price, stock });
        }
    });

    return low;
}

// Update stock for low products
function updateStock(productID, newStock) {
    const rows = fs.readFileSync("Prod.csv", "utf-8").trim().split("\n");
    const updated = ["ProdID,Description,Price,Stock"];

    rows.slice(1).forEach(row => {
        let [id, desc, price, stock] = row.split(",");
        if (id === productID) stock = newStock;
        updated.push(`${id},${desc},${price},${stock}`);
    });

    fs.writeFileSync("Prod.csv", updated.join("\n"));
    console.log("Stock updated!");
}

// Test
createProductFile();
addProduct(201, "Soap", 25, 5);
addProduct(202, "Shampoo", 65, 30);
addProduct(203, "Paste", 45, 8);

console.log("Low stock:", getLowStockProducts());
updateStock("203", 25);
