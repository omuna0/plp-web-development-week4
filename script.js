let monthlyBudget = 0;
let expenses = [];



function getMonthlyBudget() {
    let budget;

    while (true) {
        let userInput = prompt("Enter your monthly budget in KSh:");

   
        if (userInput === null) {
            return null;
        }

        budget = Number(userInput);

        if (userInput.trim() !== "" && Number.isFinite(budget) && budget > 0) {
            return budget;
        }

        alert("Please enter a valid budget greater than zero.");
    }
}



function collectExpenses() {
    while (true) {
        let expenseName = prompt(
            "Enter an expense name (for example, Food or Transport).\nClick Cancel when you have finished."
        );

     
        if (expenseName === null) {
            break;
        }

        if (expenseName.trim() === "") {
            alert("Please enter an expense name.");
            continue;
        }

        let amountInput = prompt("Enter the amount spent in KSh:");

        if (amountInput === null) {
            break;
        }

        let amount = Number(amountInput);

        if (amountInput.trim() === "" || !Number.isFinite(amount) || amount <= 0) {
            alert("Please enter a valid expense amount greater than zero.");
            continue;
        }

     
        let expense = {
            name: expenseName.trim(),
            amount: amount
        };

        expenses.push(expense);

        alert("Expense added successfully!");
    }
}



function calculateTotalExpenses() {
    let total = 0;

    for (let expense of expenses) {
        total += expense.amount;
    }

    return total;
}



function calculateRemainingBalance(budget, totalExpenses) {
    return budget - totalExpenses;
}



function displayBudgetSummary() {
    let totalExpenses = calculateTotalExpenses();

    let remainingBalance = calculateRemainingBalance(
        monthlyBudget,
        totalExpenses
    );

    console.log("========== SPENDWISE BUDGET SUMMARY ==========");

    console.log("Monthly Budget: KSh " + monthlyBudget.toFixed(2));

    console.log("Number of Expenses: " + expenses.length);

    console.log("----------------------------------------------");
    console.log("EXPENSE DETAILS:");

    if (expenses.length === 0) {
        console.log("No expenses were entered.");
    } else {
        for (let expense of expenses) {
            console.log(
                expense.name + ": KSh " + expense.amount.toFixed(2)
            );
        }
    }

    console.log("----------------------------------------------");
    console.log("Total Expenses: KSh " + totalExpenses.toFixed(2));

    console.log(
        "Remaining Balance: KSh " + remainingBalance.toFixed(2)
    );

    if (remainingBalance < 0) {
        console.log("Status: You have exceeded your monthly budget.");
    } else {
        console.log("Status: You are within your monthly budget.");
    }

    console.log("==============================================");
}



function startSpendWise() {
    let budget = getMonthlyBudget();

  
    if (budget === null) {
        console.log("SpendWise was cancelled before starting.");
        return;
    }

    monthlyBudget = budget;

    collectExpenses();

    displayBudgetSummary();
}



startSpendWise();
