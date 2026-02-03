// q1_employee.js
const fs = require("fs");

// Add employee login
function addEmployeeLogin(empID, date, timeIn, timeOut) {
    const record = { empID, date, timeIn, timeOut };
    const line = JSON.stringify(record) + "\n";
    fs.writeFileSync("EmpLogin.txt", line, { flag: "a" });
    console.log("Employee login added!");
}

// Count employees logged in after 10 AM on given date
function countLateEmployees(date) {
    if (!fs.existsSync("EmpLogin.txt")) return 0;

    const data = fs.readFileSync("EmpLogin.txt", "utf-8").trim().split("\n");
    let count = 0;

    data.forEach(line => {
        const obj = JSON.parse(line);
        const loginHour = parseInt(obj.timeIn.split(":")[0]);

        if (obj.date === date && loginHour > 10) count++;
    });

    return count;
}

// Test
addEmployeeLogin(101, "2025-11-21", "09:45", "17:00");
addEmployeeLogin(102, "2025-11-21", "10:30", "18:00");
addEmployeeLogin(103, "2025-11-21", "11:10", "19:00");

console.log("Late employees:", countLateEmployees("2025-11-21"));
