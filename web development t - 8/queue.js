import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

let myQueue = [123, "Hi", 3567, 8.9, "23MX", 987];

const rl = readline.createInterface({ input, output });

async function prompt(query) {
    process.stdout.write(query);
    const answer = await rl.question('');
    return answer;
}

function displayMenu() {
    process.stdout.write("\n--- QUEUE OPERATIONS (on myQueue) ---\n");
    process.stdout.write("1: Insert element at end (push) (int/string)\n");
    process.stdout.write("2: Remove element from front (shift)\n");
    process.stdout.write("3: Print total elements (length)\n");
    process.stdout.write("4: Sort elements into a new array (sort)\n");
    process.stdout.write("5: Remove N elements from I position and add 2 new items (splice)\n");
    process.stdout.write("6: Divide queue into two new queues (slice)\n");
    process.stdout.write("7: Join all elements as a single string (join)\n");
    process.stdout.write("8: Exit Program\n");
    process.stdout.write("Default: Convert all elements to string type (map)\n");

    process.stdout.write(`\nCurrent Queue: [${myQueue.join(', ')}]\n`);
}

async function menuDrivenProgram() {
    let running = true;

    while (running) {
        displayMenu();
        const choice = await prompt("Enter your choice (1-8, or any key for map): ");

        switch (choice.trim().toUpperCase()) {
            case '1':
                {
                    const value = await prompt("Enter element (int or string) to insert at the end: ");
                    const trimmedValue = value.trim();
                    if (trimmedValue === '') {
                        process.stdout.write("WARNING (1): Cannot insert empty value.\n");
                        break;
                    }
                    
                    const num = Number(trimmedValue);
                    
                    if (!isNaN(num) && trimmedValue !== '') {
                        myQueue.push(num);
                        process.stdout.write(`SUCCESS (1): Pushed number ${num} to the queue.\n`);
                    } else {
                        myQueue.push(trimmedValue);
                        process.stdout.write(`SUCCESS (1): Pushed string "${trimmedValue}" to the queue.\n`);
                    }
                }
                break;

            case '2':
                {
                    if (myQueue.length > 0) {
                        const removedElement = myQueue.shift();
                        process.stdout.write(`SUCCESS (2): Removed element from front: ${removedElement}\n`);
                    } else {
                        process.stdout.write("WARNING (2): Queue is empty. Cannot shift.\n");
                    }
                }
                break;

            case '3':
                {
                    process.stdout.write(`INFO (3): The total number of elements in the Queue is: ${myQueue.length}\n`);
                }
                break;

            case '4':
                {
                    const sortedQueue = [...myQueue].sort((a, b) => {
                        const valA = String(a);
                        const valB = String(b);
                        if (valA < valB) return -1;
                        if (valA > valB) return 1;
                        return 0;
                    });
                    process.stdout.write(`SUCCESS (4): Elements sorted into new array (lexicographically):\n`);
                    process.stdout.write(`New Sorted Array: [${sortedQueue.join(', ')}]\n`);
                }
                break;

            case '5':
                {
                    const iStr = await prompt("Enter starting position (i): ");
                    const nStr = await prompt("Enter number of elements to remove (n): ");
                    const i = parseInt(iStr.trim(), 10);
                    const n = parseInt(nStr.trim(), 10);
                    
                    if (isNaN(i) || isNaN(n) || i < 0 || n < 0) {
                        process.stdout.write("ERROR (5): Invalid starting position or removal count. Must be non-negative integers.\n");
                        break;
                    }

                    const removed = myQueue.splice(i, n, "Hello", "Welcome");

                    process.stdout.write(`SUCCESS (5): Splice operation completed.\n`);
                    process.stdout.write(`Removed elements: [${removed.join(', ')}]\n`);
                    process.stdout.write(`New Queue: [${myQueue.join(', ')}]\n`);
                }
                break;

            case '6':
                {
                    const splitIndexStr = await prompt("Enter the index to split the queue (e.g., 3): ");
                    const splitIndex = parseInt(splitIndexStr.trim(), 10);

                    if (isNaN(splitIndex) || splitIndex < 0 || splitIndex > myQueue.length) {
                        process.stdout.write("ERROR (6): Invalid split index.\n");
                        break;
                    }

                    const first = myQueue.slice(0, splitIndex);
                    const second = myQueue.slice(splitIndex);

                    process.stdout.write(`SUCCESS (6): Queue divided into two using slice.\n`);
                    process.stdout.write(`First Queue: [${first.join(', ')}]\n`);
                    process.stdout.write(`Second Queue: [${second.join(', ')}]\n`);
                }
                break;

            case '7':
                {
                    const separator = await prompt("Enter separator to join elements (e.g., ' | '): ");
                    
                    const joinedString = myQueue.join(separator);

                    process.stdout.write(`SUCCESS (7): Queue elements joined.\n`);
                    process.stdout.write(`Joined String: "${joinedString}"\n`);
                }
                break;
            
            case '8':
                running = false;
                process.stdout.write("Exiting Queue program. Goodbye!\n");
                break;

            default:
                {
                    const stringQueue = myQueue.map(element => String(element));
                    myQueue = stringQueue;

                    process.stdout.write(`DEFAULT: All elements in the queue converted to string data type using map().\n`);
                }
                break;
        }

        if (running) {
            await prompt("\nPress Enter to continue...");
        }
    }

    rl.close();
}

menuDrivenProgram();
