fetch("https://catfact.ninja/fact")
.then((res)=>res.text())
.then(txt=>console.log(txt))
.catch(()=>console.error("Error fetching cat fact:"));