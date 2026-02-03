const promise = new Promise((resolve, reject) => {
console.log("A");
resolve("B");
console.log("C");
});
promise.then(value => console.log(value));
console.log("D");