const presetProducts = [
  {id:1, name:"Cheeseburger", price:5, quantity:20},
  {id:2, name:"Fries", price:2.5, quantity:50},
  {id:3, name:"Cola", price:1.5, quantity:40}
];

let savedProducts = JSON.parse(localStorage.getItem("products")) || [];
let products = [...presetProducts];
savedProducts.forEach(saved => {
  const index = products.findIndex(p => p.id === saved.id);
  if(index !== -1) products[index] = saved;
  else products.push(saved);
});

let customers = JSON.parse(localStorage.getItem("customers")) || [];

let cart = [];
let orders = JSON.parse(localStorage.getItem("orders")) || [];
let nextOrderId = orders.length ? Math.max(...orders.map(o=>o.orderId))+1 : 1;

function renderProducts(list = products){
  const container = document.getElementById("productList");
  if(!container) return;
  container.innerHTML = list.map(p => `
    <div class="col-md-3">
      <div class="card product-card shadow-sm h-100">
        <div class="card-body">
          <img src="${p.image||'https://via.placeholder.com/150'}" class="card-img-top product-img" alt="${p.name}">
          <h5 class="card-title">${p.name}</h5>
          <p class="card-text">Price: Rs.${p.price}<br>Available: ${p.quantity}</p>
          <button class="btnAddToCart" ${p.quantity===0 ? "disabled" : ""} onclick="addToCart(${p.id})">Add to Cart</button>
        </div>
      </div>
    </div>
  `).join('');
}

function renderCustomers(){
  const select = document.getElementById("existingCustomer");
  select.innerHTML = `<option value="">Select Existing Customer</option>`;
  customers.forEach((c, i) => {
    select.innerHTML += `<option value="${i}">${c.name} (${c.contact})</option>`;
  });
}

function addToCart(id){
  const product = products.find(p=>p.id===id);
  if(!product || product.quantity===0) return;
  const item = cart.find(c=>c.id===id);
  if(item){
    if(item.purchaseQty < product.quantity) item.purchaseQty++;
    else alert("No more stock available.");
  } else {
    cart.push({...product, purchaseQty:1});
  }
  updateCart();
}

function filterProducts() {
  const query = document.getElementById("searchProduct").value.toLowerCase();

  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(query) 
  );

  renderProducts(filtered);
}


function updateCart(){
  const table = document.getElementById("cartTable");
  table.innerHTML = "";
  let total=0;
  cart.forEach(item=>{
    const subtotal = item.price * item.purchaseQty;
    total += subtotal;
    table.innerHTML += `
      <tr>
        <td>${item.name}</td>
        <td>Rs.${item.price}</td>
        <td><input type="number" min="1" max="${item.quantity}" value="${item.purchaseQty}" style="width:60px" onchange="changeQty(${item.id},this.value)"></td>
        <td>Rs.${subtotal.toFixed(2)}</td>
        <td><button class="btnDelete" onclick="removeFromCart(${item.id})"><i class="bi bi-trash3-fill"></i></button></td>
      </tr>
    `;
  });
  const discount = parseFloat(document.getElementById("discount").value) || 0;
  total = total * (1 - discount/100);
  document.getElementById("totalPrice").innerText = total.toFixed(2);
}

function changeQty(id, val){
  const item = cart.find(c=>c.id===id);
  const product = products.find(p=>p.id===id);
  let qty = parseInt(val);
  if(qty>product.quantity) qty=product.quantity;
  if(qty<1) qty=1;
  item.purchaseQty = qty;
  updateCart();
}

function removeFromCart(id){
  cart = cart.filter(c=>c.id!==id);
  updateCart();
}

function checkout(){
  if(cart.length===0){
    alert("Cart is empty!");
    return;
  }

  let customerName="", customerContact="";
  const selIndex = document.getElementById("existingCustomer").value;
  if(selIndex!==""){
    customerName = customers[selIndex].name;
    customerContact = customers[selIndex].contact;
  } else {
    customerName = document.getElementById("newCustomerName").value.trim();
    customerContact = document.getElementById("newCustomerContact").value.trim();
    if(!customerName || !customerContact){
      alert("Enter customer info!");
      return;
    }
    customers.push({name:customerName, contact:customerContact});
    localStorage.setItem("customers", JSON.stringify(customers));
    renderCustomers();
  }

  let summary = `Customer: ${customerName}\nContact: ${customerContact}\n\nOrder:\n`;
  cart.forEach(c=>summary += `${c.name} x ${c.purchaseQty} = Rs.${(c.price*c.purchaseQty).toFixed(2)}\n`);
  const discount = parseFloat(document.getElementById("discount").value) || 0;
  let total = cart.reduce((acc,c)=>acc+c.price*c.purchaseQty,0);
  total = total*(1-discount/100);
  summary += `\nDiscount: ${discount}%\nTotal: Rs.${total.toFixed(2)}`;

  if(confirm(summary+"\n\nConfirm checkout?")){
    cart.forEach(item => {
      const prod = products.find(p=>p.id===item.id);
      prod.quantity -= item.purchaseQty;
    });

    const newOrder = {
      orderId: nextOrderId++,
      customerName,
      customerContact,
      products: cart.map(c=>({id:c.id,name:c.name,qty:c.purchaseQty,price:c.price})),
      total,
      discount,
      date: new Date().toLocaleString()
    };

    orders.push(newOrder);
    localStorage.setItem("products", JSON.stringify(products));
   
    localStorage.setItem("orders", JSON.stringify(orders));

    cart=[]; 
    document.getElementById("discount").value="";
    document.getElementById("newCustomerName").value="";
    document.getElementById("newCustomerContact").value="";
    document.getElementById("existingCustomer").value="";
    updateCart();
    renderProducts();
    alert("Order completed!");
  }
}

document.addEventListener("DOMContentLoaded",()=>{
  renderProducts();
  updateCart();
  renderCustomers();
});
