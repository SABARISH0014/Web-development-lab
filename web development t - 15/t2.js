new Promise((resolve, reject) => {
setTimeout(() => resolve("Task Done"), 2000);
}).then(msg => console.log(msg));

console.log("After Promise");