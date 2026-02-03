import * as readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';

let myStack = [10, 20.5, 30, 45.123];

const rl = readline.createInterface({ input, output });

async function prompt(query) {
    process.stdout.write(query);
    const answer = await rl.question('');
    return answer;
}

function displayMenu() {
    process.stdout.write("\n--- Stack Operations Menu ---\n");
    process.stdout.write("1: Push element onto stack\n");
    process.stdout.write("2: Pop element out of stack\n");
    process.stdout.write("3: Find element presence and index (using find/findIndex)\n");
    process.stdout.write("4: Print number of elements (using length)\n");
    process.stdout.write("5: Count total integers and total floats\n");
    process.stdout.write("6: Fix decimal places for all floating numbers (using toFixed)\n");
    process.stdout.write("7: Exit Program\n");
    process.stdout.write("Default: Calculate sum of all elements (using reduce)\n");
    process.stdout.write(`\nCurrent Stack: [${myStack.join(', ')}]\n`);
}

function checkNumberType(value) {
    const num = Number(value);
    if (isNaN(num)) return { isInteger: false, isFloat: false };

    const isFloat = !Number.isInteger(num);
    const isInteger = Number.isInteger(num);

    return { isInteger, isFloat };
}

async function menuDrivenProgram() {
    let running = true;

    while (running) {
        displayMenu();
        const choice = await prompt("Enter your choice (1-7, or any key for sum): ");

        switch (choice.trim()) {
            case '1':
                {
                    const value = await prompt("Enter number (integer or float) to push: ");
                    const num = Number(value.trim());

                    if (!isNaN(num) && value.trim() !== '') {
                        myStack.push(num);
                        process.stdout.write(`SUCCESS: Pushed ${num}. Stack size: ${myStack.length}\n`);
                    } else {
                        process.stdout.write("ERROR: Only valid numbers (integer or float) are allowed to be pushed onto the stack.\n");
                    }
                }
                break;

            case '2':
                {
                    if (myStack.length > 0) {
                        const poppedElement = myStack.pop();
                        process.stdout.write(`SUCCESS: Popped element: ${poppedElement}\n`);
                    } else {
                        process.stdout.write("WARNING: Stack is empty. Cannot pop.\n");
                    }
                }
                break;

            case '3':
                {
                    const searchStr = await prompt("Enter the element to find: ");
                    const searchValue = Number(searchStr.trim());
                    
                    const checkFn = (element) => Number(element) === searchValue;

                    const foundElement = myStack.find(checkFn);

                    const foundIndex = myStack.findIndex(checkFn);

                    if (foundElement !== undefined) {
                        process.stdout.write(`SUCCESS: Element '${searchStr.trim()}' is PRESENT.\n`);
                        process.stdout.write(`Using find() method: Found value ${foundElement}.\n`);
                        process.stdout.write(`Using findIndex() method: Found at index ${foundIndex}.\n`);
                    } else {
                        process.stdout.write(`WARNING: Element '${searchStr.trim()}' not found in the stack.\n`);
                    }
                }
                break;

            case '4':
                {
                    process.stdout.write(`INFO: The number of elements in the stack is: ${myStack.length}\n`);
                }
                break;

            case '5':
                {
                    let totalIntegers = 0;
                    let totalFloats = 0;

                    for (const element of myStack) {
                        const { isInteger, isFloat } = checkNumberType(element);

                        if (isInteger && !isFloat) {
                            totalIntegers++;
                        } else if (isFloat) {
                            totalFloats++;
                        }
                    }

                    process.stdout.write(`INFO: Total elements counted:\n`);
                    process.stdout.write(`   - Total Integers: ${totalIntegers}\n`);
                    process.stdout.write(`   - Total Floats: ${totalFloats}\n`);
                }
                break;

            case '6':
                {
                    const nStr = await prompt("Enter the number of decimal places (n): ");
                    const n = parseInt(nStr.trim(), 10);

                    if (isNaN(n) || n < 0) {
                        process.stdout.write("ERROR: Invalid input for decimal places. Please enter a non-negative integer.\n");
                        break;
                    }

                    let convertedCount = 0;
                    for (let i = 0; i < myStack.length; i++) {
                        const num = Number(myStack[i]);

                        if (!Number.isInteger(num) && !isNaN(num)) {
                            myStack[i] = num.toFixed(n);
                            convertedCount++;
                        }
                    }

                    process.stdout.write(`SUCCESS: Fixed ${convertedCount} floating point numbers to ${n} decimal places.\n`);
                    process.stdout.write(`NOTE: Floating point numbers are now stored as strings (e.g., "12.00").\n`);
                }
                break;

            case '7':
                running = false;
                process.stdout.write("Exiting program. Goodbye!\n");
                break;

            default:
                {
                    const sum = myStack.reduce((accumulator, currentValue) => {
                        return accumulator + parseFloat(currentValue);
                    }, 0);

                    process.stdout.write(`DEFAULT: The sum of all elements in the stack is: ${sum}\n`);
                }
                break;
        }

        if (running) {
            await prompt("Press Enter to continue...");
        }
    }

    rl.close();
}

menuDrivenProgram();
