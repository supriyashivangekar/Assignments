// Bank Transactions
// Positive value refers Credit and Negative refers Debit Transaction
// Transactions    Amount
// 1               50000
// 2               -2000
// 3               3000
// 4               -15000
// 5               -200
// 6               -300
// 7               4000
// 8               -3000
// First Store all the transactions in any data structure of Your Choice from collections, and by using
// Loops and conditional statements
// 1. Print total number of credit and debit transactions completed
// 2. Print the total amount credited and debited in account
// 3. Print total amount remaining at the end in Bank Account
// 4. If any transaction limit exceeds +/- 10000 then print the message “Suspicious credit/ debit
// Transaction with Amount” and also print total number of suspicious transactions


// Bank Transactions

// Step 1: Store all bank transactions in an array
// Positive value = Credit
// Negative value = Debit

let transactions: number[] = [50000, -2000, 3000, -15000, -200, -300, 4000, -3000];

// Step 2: Create variables to store transaction counts

let creditCount: number = 0;  // Stores number of credit transactions
let debitCount: number = 0;   // Stores number of debit transactions

// Step 3: Create variables to store transaction amounts

let totalCredit: number = 0;  // Stores total credited amount
let totalDebit: number = 0;   // Stores total debited amount

let balance: number = 0;      // Stores final bank balance

// Step 4: Count suspicious transactions

let suspiciousCount: number = 0; // Initially suspicious count is zero


// Step 5: Use for loop to check every transaction

for (let i = 0; i < transactions.length; i++) {

    // Get one transaction amount from the array
    // i = 0 means first transaction
    // i = 1 means second transaction

    let amount = transactions[i];


    // Step 6: Check whether transaction is Credit or Debit

    if (amount > 0) {

        // If amount is positive, it is Credit

        creditCount++;                    // Increase credit count by 1

        totalCredit = totalCredit + amount; // Add amount to total credit
    }

    else {

        // If amount is negative, it is Debit

        debitCount++;                    // Increase debit count by 1

        totalDebit = totalDebit + amount; // Add amount to total debit
    }


    // Step 7: Calculate bank balance

    balance = balance + amount;

    // Add every transaction to balance
    // Credit increases balance
    // Debit decreases balance


    // Step 8: Check suspicious transactions

    if (amount > 10000 || amount < -10000) {

        // If amount exceeds +10000 or -10000,
        // consider it a suspicious transaction

        suspiciousCount++; // Increase suspicious count by 1

        // Check whether suspicious transaction is Credit or Debit

        if (amount > 0) {

            console.log("Suspicious Credit Transaction with Amount:", amount);

        }

        else {

            console.log("Suspicious Debit Transaction with Amount:", amount);

        }
    }

}


// Step 9: Print final results

console.log("Total Credit Transactions:", creditCount);

console.log("Total Debit Transactions:", debitCount);

console.log("Total Amount Credited:", totalCredit);

// Math.abs() converts negative debit total into positive display value

console.log("Total Amount Debited:", Math.abs(totalDebit));

console.log("Final Bank Balance:", balance);

console.log("Total Suspicious Transactions:", suspiciousCount);
