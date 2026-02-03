function step1() {
return new Promise(resolve => {
setTimeout(() => {
console.log("Step 1 done");
resolve();
}, 1000);
});
}
function step2() {
console.log("Step 2 done");
}
step1().then(step2);