console.log("Order Placed");
setTimeout(() => {
  console.log("Order is being prepared...");
}, 2000);
setTimeout(() => {
  console.log("Order is ready for delivery!");
}, 4000);

let count = 0;
let delivery = setInterval(() => {
  count++;
  console.log("Delivery in progress...");
  if (count === 2) {
    clearInterval(delivery);
    console.log("Order delivered successfully!");
  }
}, 3000);
