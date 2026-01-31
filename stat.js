// let stock = JSON.parse(localStorage.getItem("stock")) || [];
// let bill = [];

// function saveStock() {
//     localStorage.setItem("stock", JSON.stringify(stock));
// }

// function addItem() {
//     let name = itemName.value;
//     let price = Number(itemPrice.value);
//     let qty = Number(itemQty.value);

//     let item = stock.find(i => i.name === name);

//     if (item) {
//         item.qty += qty;
//     } else {
//         stock.push({ name, price, qty });
//     }

//     saveStock();
//     displayStock();
// }

// function addToBill() {
//     let name = billItem.value;
//     let qty = Number(billQty.value);

//     let item = stock.find(i => i.name === name);

//     if (!item || item.qty < qty) {
//         alert("Not enough stock!");
//         return;
//     }

//     let billItemExist = bill.find(b => b.name === name);

//     if (billItemExist) {
//         billItemExist.qty += qty;
//     } else {
//         bill.push({
//             name,
//             qty,
//             price: item.price
//         });
//     }

//     displayBill();
// }

// function displayBill() {
//     billTable.innerHTML = "";
//     let total = 0;

//     bill.forEach(item => {
//         let itemTotal = item.qty * item.price;
//         total += itemTotal;

//         billTable.innerHTML += `
//             <tr>
//                 <td>${item.name}</td>
//                 <td>${item.qty}</td>
//                 <td>${item.price}</td>
//                 <td>${itemTotal}</td>
//             </tr>
//         `;
//     });

//     billTotal.innerText = total;
// }

// function confirmBill() {
//     bill.forEach(billItem => {
//         let stockItem = stock.find(s => s.name === billItem.name);
//         stockItem.qty -= billItem.qty;
//     });

//     bill = [];
//     saveStock();
//     displayStock();
//     displayBill();
//     alert("Sale completed successfully!");
// }

// function displayStock() {
//     stockTable.innerHTML = "";
//     stock.forEach(item => {
//         stockTable.innerHTML += `
//             <tr>
//                 <td>${item.name}</td>
//                 <td>${item.price}</td>
//                 <td>${item.qty}</td>
//             </tr>
//         `;
//     });
// }

// displayStock();

let stock = JSON.parse(localStorage.getItem("stock")) || [];
let bill = [];

/* ---------- DAILY SALES LOGIC ---------- */
let today = new Date().toLocaleDateString();
let savedDate = localStorage.getItem("saleDate");

if (savedDate !== today) {
    localStorage.setItem("saleDate", today);
    localStorage.setItem("dailySales", JSON.stringify([]));
}

let dailySales = JSON.parse(localStorage.getItem("dailySales")) || [];

/* ---------- SAVE FUNCTIONS ---------- */
function saveStock() {
    localStorage.setItem("stock", JSON.stringify(stock));
    localStorage.setItem("dailySales", JSON.stringify(dailySales));
}

/* ---------- ADD STOCK ---------- */
function addItem() {
    let name = itemName.value;
    let price = Number(itemPrice.value);
    let qty = Number(itemQty.value);

    let item = stock.find(i => i.name === name);

    if (item) {
        item.qty += qty;
    } else {
        stock.push({ name, price, qty });
    }

    saveStock();
    displayStock();
}

/* ---------- ADD TO BILL ---------- */
function addToBill() {
    let name = billItem.value;
    let qty = Number(billQty.value);

    let item = stock.find(i => i.name === name);

    if (!item || item.qty < qty) {
        alert("Not enough stock!");
        return;
    }

    let exist = bill.find(b => b.name === name);

    if (exist) {
        exist.qty += qty;
    } else {
        bill.push({ name, qty, price: item.price });
    }

    displayBill();
}

/* ---------- DISPLAY BILL ---------- */
function displayBill() {
    billTable.innerHTML = "";
    let total = 0;

    bill.forEach(item => {
        let sum = item.qty * item.price;
        total += sum;

        billTable.innerHTML += `
            <tr>
                <td>${item.name}</td>
                <td>${item.qty}</td>
                <td>${item.price}</td>
                <td>${sum}</td>
            </tr>
        `;
    });

    billTotal.innerText = total;
}

/* ---------- CONFIRM SALE ---------- */
function confirmBill() {
    bill.forEach(billItem => {
        let stockItem = stock.find(s => s.name === billItem.name);
        stockItem.qty -= billItem.qty;

        // DAILY SALES UPDATE
        let saleItem = dailySales.find(d => d.name === billItem.name);
        if (saleItem) {
            saleItem.qty += billItem.qty;
        } else {
            dailySales.push({ name: billItem.name, qty: billItem.qty });
        }
    });

    bill = [];
    saveStock();
    displayStock();
    displayBill();
    displayDailySales();
    alert("Sale completed!");
}

/* ---------- DISPLAY STOCK ---------- */
function displayStock() {
    stockTable.innerHTML = "";
    stock.forEach(item => {
        stockTable.innerHTML += `
            <tr>
                <td>${item.name}</td>
                <td>${item.price}</td>
                <td>${item.qty}</td>
            </tr>
        `;
    });
}

/* ---------- DISPLAY DAILY SALES ---------- */
function displayDailySales() {
    dailySalesList.innerHTML = "";
    dailySales.forEach(item => {
        dailySalesList.innerHTML += `
            <li>${item.name} → Sold: ${item.qty}</li>

        `;
    });
}

/* ---------- INITIAL LOAD ---------- */
displayStock();
displayDailySales();
function printReport() {
    window.print();
}
function resetDailySales() {
    if (confirm("Reset today's sales?")) {
        dailySales = [];
        dailyIncome = 0;
        localStorage.setItem("dailySales", JSON.stringify([]));
        localStorage.setItem("dailyIncome", 0);
        displayDailySales();
        document.getElementById("dailyIncome").innerText = 0;
    }
}
function clearAllData() {
    if (confirm("Delete everything?")) {
        localStorage.clear();
        location.reload();
    }
} 