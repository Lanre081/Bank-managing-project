//  Global Variable
const BANK_NAME = "My Bank Inc.";

//  Step 1: Array of Customer Accounts
const customerAccounts = [
  { accountId: 1011, accountHolder: "Ali Abdullahi", balance: 600.00, type: "Savings" },
  { accountId: 1012, accountHolder: "Tajudeen Ahmad", balance: 1000.00, type: "Checking" }
];

// Step 2: Core Functions

//  Find an Account
function findAccount(accountId) {
  return customerAccounts.find(acc => acc.accountId === accountId);
}

// Check Balance
function checkBalance(accountId) {
  const account = findAccount(accountId);
  if (account) {
    console.log(`${account.accountHolder}'s balance: ₦${account.balance.toFixed(2)}`);
  } else {
    console.log("Account not found!");
  }
}

//  Deposit Money
function deposit(accountId, amount) {
  const account = findAccount(accountId);
  if (account && amount > 0) {
    account.balance += amount;
    console.log(`Deposit successful at ${BANK_NAME}. New balance for ${account.accountHolder}: ₦${account.balance.toFixed(2)}`);
  } else {
    console.log("Invalid deposit or account not found.");
  }
}

//  Withdraw Money
function withdraw(accountId, amount) {
  const account = findAccount(accountId);
  const FEE_RATE = 0.01; // Local variable
  if (account) {
    const fee = amount * FEE_RATE;
    const totalAmount = amount + fee;

    if (totalAmount <= account.balance) {
      account.balance -= totalAmount;
      console.log(`Withdrawal successful. Fee: ₦${fee.toFixed(2)}. New balance for ${account.accountHolder}: ₦${account.balance.toFixed(2)}`);
    } else {
      console.log(`Insufficient funds for ${account.accountHolder}.`);
    }
  } else {
    console.log("Account not found.");
  }
}

// Step 3: Execution Sequence

console.log("=== Initial Balances ===");
checkBalance(1011);
checkBalance(1012);

console.log("\n=== Deposit ===");
deposit(1011, 200);

console.log("\n=== Withdrawal (Success) ===");
withdraw(1011, 100);

console.log("\n=== Withdrawal (Failure) ===");
withdraw(1012, 5000);

console.log("\n=== Final Balances ===");
checkBalance(1011);
checkBalance(1012);

//  Step 4: Scope Test
try {
  console.log(FEE_RATE); //  This will fail — FEE_RATE is local to withdraw()
} catch (error) {
  console.log("Error:", error.message);
}






// const banks = ["Opay", "Union Bank", "First Bank", "Eco Bank", "GTBank", "..."]
// const customerAccount=[
//  {
//     bank: "Opay",
//     accounts: [
//         {accountId: 1001, 
//         accountHolder:"Musab Lukman", 
//         balance: 5000, 
//         type: "Savings"},

//         {accountId: 1011, 
//         accountHolder:"Ammar Soliu",
//         balance: 6500,
//         type:"checking"},

//         {accountId: 1021,
//          accountHolder:"Sahl Ali",
//          balance: 100000,
//          type: "Savings"},

//         {accountId: 1031, 
//         accountHolder:"Olayinka Soliu", 
//         balance: 95400,
//         type:"checking"} 
//     ]

    
// },

// ];
// console.log(customerAccount[0].accounts);

// function findAccount(accountId){

// }

// //check balance 

// function checkBalance(accounts){
//   console.log(account.accountHolder + " has a balance of ₦" + account.balance);
// }; 
// checkBalance(accounts);


