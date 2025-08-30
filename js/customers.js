
let customers = JSON.parse(localStorage.getItem("customers"))||[];

let nextId = customers.length ? Math.max(...customers.map(c => c.id)) + 1 : 1;

function saveCustomers() {
  localStorage.setItem("customers", JSON.stringify(customers));
}

function renderTable(list = customers) {
  const table = document.getElementById("customerTable");
  table.innerHTML = "";
  list.forEach(cust => {
    table.innerHTML += `
      <tr>
        <td>${cust.id}</td>
        <td>${cust.name}</td>      
        <td>${cust.contact}</td>
        <td>
          <button class="btnEdit" onclick="editCustomer(${cust.id})"><i class="bi bi-pencil"></i></button>
          <button class="btnDelete" onclick="deleteCustomer(${cust.id})"><i class="bi bi-trash3-fill"></i></button>
        </td>
      </tr>
    `;
  });
}

function addOrUpdateCustomer() {
  const name = document.getElementById("name").value.trim();
  const contact = document.getElementById("contact").value.trim();

  if (!name || !contact) {
    alert("Please fill out all fields!");
    return;
  }

  if (!/^\d{10}$/.test(contact)) {
    alert("Contact number must be exactly 10 digits.");
    return;
  }

  const duplicate = customers.some(c => c.contact === contact && c.id != id);
  if (duplicate) {
    alert("This contact number is already registered with another customer.");
    return;
  }

  if (id) {
    
    const customer = customers.find(c => c.id == id);
    customer.name = name;
    customer.contact = contact;
    alert("Customer updated successfully!");
  } else {
    
    const newCustomer = { id: nextId++, name, contact };
    customers.push(newCustomer);
    alert("Customer added successfully!");
  }

  saveCustomers(); 
  resetForm();
  renderTable();
}

function editCustomer(id) {
  const customer = customers.find(c => c.id == id);
  document.getElementById("name").value = customer.name;
  document.getElementById("contact").value = customer.contact;
}

function deleteCustomer(id) {
  customers = customers.filter(c => c.id !== id);
  saveCustomers(); 
  renderTable();
}

function resetForm() {
  document.getElementById("name").value = "";
  document.getElementById("contact").value = "";
}

function searchCustomer() {
  const query = document.getElementById("searchBox").value.toLowerCase();
  const filtered = customers.filter(c =>
    c.name.toLowerCase().includes(query) || c.contact.includes(query)
  );
  renderTable(filtered);
}


renderTable();
