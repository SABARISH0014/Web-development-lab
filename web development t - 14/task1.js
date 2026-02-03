console.log("Order Placed");
setTimeout(() => {
  console.log("Order is being prepared...");
}, 2000);
setTimeout(() => {
  console.log("Order is ready for delivery!");
}, 4000);
setInterval(() => {
  console.log("Delivery in progress...");
}, 3000);
