let html = "";
let table = document.getElementById("table");
let textInput = document.getElementById("textInput");
let numberInput = document.getElementById("numberInput");
let category = document.getElementById("category");
let expenses = [];
let total = 0

function addExpense(){
    expenses.push({
        name: textInput.value,
        price: Number(numberInput.value),
        category: category.value
    })
    textInput.value = ""
    numberInput.value = ""
    category.value = ""
    
    updateExpenses()
}

function updateExpenses(){
    html = `
        <table>
            <tr>
                <th>Expense Name</th>
                <th>Amount</th>
                <th>Category</th>
                <th>Action</th>
            </tr>
    `

    for(let i = 0; i < expenses.length; i++){
        total += expenses[i].price
        html += `
            <tr>
                <td>${expenses[i].name}</td>
                <td>$${expenses[i].price}</td>
                <td>${expenses[i].category}</td>
                <td>
                    <button onclick="edit(${i})">Edit</button>
                    <button onclick="deleteExpense(${i})">Delete</button>
                </td>
            </tr>
        `
    }

    html += `
        </table>
        <h3 class = "total-amount">Total: $${total}</h3>
    `
    total = 0
    table.innerHTML = html
}

function edit(i){
    let newName = prompt("What is the new expense: ", expenses[i].name)
    let newPrice = prompt("What is the new price: $", expenses[i].price)
    let newCategory = prompt("What is the new category: ", expenses[i].category)

    if(newName === null){
        newName = expenses[i].name
    }
    if(newPrice === null){
        newPrice = expenses[i].price
    }
    if(newCategory === null){
        newCategory = expenses[i].category
    }

    expenses[i].name = newName
    expenses[i].price = Number(newPrice)
    expenses[i].category = newCategory
    updateExpenses()
}

function deleteExpense(i){
    expenses.splice(i, 1)
    updateExpenses()
}