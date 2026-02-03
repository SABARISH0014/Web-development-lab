const fs = require('fs').promises;
const path = require('path');
const readline = require('readline');

const DATA_DIR = path.join(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'students.json');

async function init() {
  await fs.mkdir(DATA_DIR, { recursive: true });

  try {
    await fs.access(DB_FILE);
  } catch {
    await fs.writeFile(DB_FILE, JSON.stringify([]));
  }
}

async function loadDB() {
  const data = await fs.readFile(DB_FILE, 'utf8');

  return JSON.parse(data);
}

async function saveDB(data) {
  await fs.writeFile(DB_FILE, JSON.stringify(data, null, 2));
}

async function addStudent(name, age, dept) {
  const db = await loadDB();
  db.push({ name, age, dept });
  await saveDB(db);
  console.log("\n✔ Student added successfully!\n");
}

async function listStudents() {
  const db = await loadDB();
  console.log("\n---- STUDENTS LIST ----");
  db.forEach((s, i) => console.log(`${i + 1}. ${s.name} | ${s.age} |
${s.dept}`));
  console.log("------------------------\n");
}

async function searchStudent(name) {
  const db = await loadDB();
  const found = db.filter(s =>
s.name.toLowerCase().includes(name.toLowerCase()));

  console.log("\n---- SEARCH RESULTS ----");
  if (!found.length) return console.log("No student found.\n");
  found.forEach(s => console.log(`${s.name} | ${s.age} | ${s.dept}`));
  console.log("------------------------\n");
}

async function deleteStudent(name) {
  const db = await loadDB();
  const filtered = db.filter(s => s.name.toLowerCase() !==
name.toLowerCase());
  await saveDB(filtered);
  console.log("\n✔ Student deleted (if existed)\n");
}

async function menu() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  const ask = q => new Promise(res => rl.question(q, res));

  console.log(`
========== Student Management ==========
1. Add Student
2. List Students

3. Search Student
4. Delete Student
5. Exit
----------------------------------------
`);

  const choice = await ask("Enter choice: ");

  switch (choice) {
    case "1":
      const name = await ask("Enter name: ");
      const age = await ask("Enter age: ");
      const dept = await ask("Enter department: ");
      await addStudent(name, age, dept);
      break;

    case "2":
      await listStudents();
      break;

    case "3":
      const sName = await ask("Enter name to search: ");
      await searchStudent(sName);
      break;

    case "4":

      const dName = await ask("Enter name to delete: ");
      await deleteStudent(dName);
      break;

    case "5":
      console.log("Exiting...");
      rl.close();
      return;

    default:
      console.log("Invalid choice");
  }

  rl.close();
  menu(); // Show menu repeatedly
}

async function main() {
  await init();
  menu();
}

main();