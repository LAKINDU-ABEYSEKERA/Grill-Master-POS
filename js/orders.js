if (!localStorage.getItem("orders")) {
    const sampleOrders = [
        {
            orderId: 1,
            customerName: "John Doe",
            customerContact: "0771234567",
            date: "2025-08-29",
            products: [
                { id: 1, name: "BBQ Chicken", qty: 2, price: 12 },
                { id: 2, name: "Fries", qty: 1, price: 3 }
            ],
            total: 27,
            discount: 0
        },
        {
            orderId: 2,
            customerName: "Jane Smith",
            customerContact: "0719876543",
            date: "2025-08-28",
            products: [
                { id: 3, name: "Grilled Fish", qty: 1, price: 15 },
                { id: 4, name: "Salad", qty: 2, price: 5 }
            ],
            total: 25,
            discount: 10
        }
    ];

    localStorage.setItem("orders", JSON.stringify(sampleOrders));
}

const ordersTable = document.getElementById("ordersBody");
const searchBtn = document.getElementById("searchBtn");
const searchContact = document.getElementById("searchContact");
const searchDate = document.getElementById("searchDate");

function loadOrders(filterContact = "", filterDate = "") {
    const orders = JSON.parse(localStorage.getItem("orders")) || [];
    ordersTable.innerHTML = "";

    const filtered = orders.filter(order => {
        return (
            (filterContact === "" || order.customerContact.includes(filterContact)) &&
            (filterDate === "" || order.date === filterDate)
        );
    });

    if (filtered.length === 0) {
        ordersTable.innerHTML = `<tr><td colspan="5" class="text-center text-muted">No orders found</td></tr>`;
        return;
    }

    filtered.forEach(order => {
        const row = document.createElement("tr");
        row.innerHTML = `
      <td>${order.orderId}</td>
      <td>${order.customerName}</td>
      <td>${order.customerContact}</td>
      <td>${order.products.map(p => `${p.name} (x${p.qty})`).join('<br>')}</td>
      <td>${order.total}</td>
       <td>${order.discount}</td>
        <td>${order.date}</td>
      <td><button class="btnDelete" onclick="deleteOrder(${order.orderId})"><i class="bi bi-trash3-fill"></i></button></td>
    `;
        ordersTable.appendChild(row);
    });
}

function deleteOrder(id) {
    let orders = JSON.parse(localStorage.getItem("orders")) || [];
    orders = orders.filter(order => order.orderId !== id);
    localStorage.setItem("orders", JSON.stringify(orders));
    loadOrders(searchContact.value.trim(), searchDate.value);
}

searchContact.addEventListener("keyup", () => {
    loadOrders(searchContact.value.trim() || searchDate.value);
});

loadOrders();
