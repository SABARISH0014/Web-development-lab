const fs = require('fs').promises;
const path = require('path');
const readline = require('readline');

const DATA_DIR = path.join(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'books.json');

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

async function addBook(title, author, year) {
  const db = await loadDB();
  db.push({ title, author, year });
  await saveDB(db);
  console.log("\n✔ Book added successfully!\n");
}

async function listBooks() {
  const db = await loadDB();
  console.log("\n---- BOOKS LIST ----");
  db.forEach((b, i) =>
    console.log(`${i + 1}. ${b.title} | ${b.author} | ${b.year}`)
  );
  console.log("---------------------\n");
}

async function searchBook(keyword) {
  const db = await loadDB();
  const found = db.filter(b =>
    b.title.toLowerCase().includes(keyword.toLowerCase()) ||
    b.author.toLowerCase().includes(keyword.toLowerCase())
  );

  console.log("\n---- SEARCH RESULTS ----");
  if (!found.length) return console.log("No book found.\n");

  found.forEach(b =>
    console.log(`${b.title} | ${b.author} | ${b.year}`)
  );
  console.log("------------------------\n");
}

async function deleteBook(title) {
  const db = await loadDB();
  const filtered = db.filter(
    b => b.title.toLowerCase() !== title.toLowerCase()
  );
  await saveDB(filtered);
  console.log("\n✔ Book deleted (if existed)\n");
}

async function menu() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  const ask = q => new Promise(res => rl.question(q, res));

  console.log(`
========== Library Management ==========
1. Add Book
2. List Books
3. Search Book
4. Delete Book
5. Exit
----------------------------------------
`);

  const choice = await ask("Enter choice: ");

  switch (choice) {
    case "1":
      const title = await ask("Enter title: ");
      const author = await ask("Enter author: ");
      const year = await ask("Enter year: ");
      await addBook(title, author, year);
      break;

    case "2":
      await listBooks();
      break;

    case "3":
      const keyword = await ask("Enter title/author to search: ");
      await searchBook(keyword);
      break;

    case "4":
      const delTitle = await ask("Enter title to delete: ");
      await deleteBook(delTitle);
      break;

    case "5":
      console.log("Exiting...");
      rl.close();
      return;

    default:
      console.log("Invalid choice");
  }

  rl.close();
  menu();
}

async function main() {
  await init();
  menu();
}

main();
