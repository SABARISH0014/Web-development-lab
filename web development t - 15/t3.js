const serverOnline = false;
const getData = new Promise((resolve, reject) => {
setTimeout(() => {
if (serverOnline) resolve("Data received");
else reject("Server not reachable");
}, 1000);
});
getData
.then(data => console.log(data))
.catch(error => console.log(error))
.finally(() => console.log("Request completed"));