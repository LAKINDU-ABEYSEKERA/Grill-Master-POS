const presetProducts = [
  { id: 1, name: "Cheeseburger", price: 300, quantity: 20, category: "burger", image: "" },
  { id: 2, name: "Fries", price: 150, quantity: 50, category: "fries", image: "" },
  { id: 3, name: "Cola", price: 130, quantity: 40, category: "drinks", image: "" }
];

let savedProducts = JSON.parse(localStorage.getItem("products")) || [];

let products = [...presetProducts, ...savedProducts];

let nextProductId = products.length ? Math.max(...products.map(p => p.id)) + 1 : 1;

const CLOUD_NAME = "difrmku1d";
const UPLOAD_PRESET = "grill master";

function saveProducts() {
  const toSave = products.filter(p => !presetProducts.some(pp => pp.id === p.id));
  localStorage.setItem("products", JSON.stringify(toSave));
}

function renderProducts(list = products) {
  const container = document.getElementById("productList");
  container.innerHTML = "";

  if (list.length === 0) {
    container.innerHTML = `<p class="text-center text-muted">No products found.</p>`;
    return;
  }

  list.forEach(prod => {
    container.innerHTML += `
      <div class="col-md-4 mb-4">
        <div class="card product-card shadow-sm h-100">
          <img src="${prod.image || 'https://via.placeholder.com/150'}" class="card-img-top product-img" alt="${prod.name}">
          <div class="card-body">
            <h5 class="card-title">${prod.name}</h5>
            <p class="card-text">
              <strong>Price:</strong> Rs.${prod.price}<br>
              <strong>Quantity:</strong> ${prod.quantity}<br>
              <strong>Category:</strong> ${prod.category}
            </p>
          </div>
          <div class="card-footer d-flex justify-content-between">
            <button class="btnEdit" onclick="editProduct(${prod.id})"><i class="bi bi-pencil"></i></button>
            <button class="btnDelete" onclick="deleteProduct(${prod.id})"><i class="bi bi-trash3-fill"></i></button>
          </div>
        </div>
      </div>
    `;
  });
}

async function uploadImage(file) {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", UPLOAD_PRESET);

  const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`, {
    method: "POST",
    body: formData
  });
  const data = await res.json();
  return data.secure_url;
}

async function addOrUpdateProduct() {
  const id = document.getElementById("productId").value;
  const name = document.getElementById("productName").value.trim();
  const price = parseFloat(document.getElementById("productPrice").value.trim());
  const quantity = parseInt(document.getElementById("productQuantity").value.trim());
  const category = document.getElementById("productCategory").value;
  const file = document.getElementById("productImageFile").files[0];

  if (!name || !price || !quantity || !category) {
    alert("Please fill out all fields!");
    return;
  }

  let imageUrl = "";
  if (file) {
    imageUrl = await uploadImage(file);
  } else if (id) {
    const existing = products.find(p => p.id == id);
    imageUrl = existing ? existing.image : "";
  }

  if (id) {
    
    const product = products.find(p => p.id == id);
    product.name = name;
    product.price = price;
    product.quantity = quantity;
    product.category = category;
    product.image = imageUrl;
    alert("Product updated successfully!");
  } else {
    
    const newProduct = {
      id: nextProductId++,
      name,
      price,
      quantity,
      category,
      image: imageUrl
    };
    products.push(newProduct);
    alert("Product added successfully!");
  }

  saveProducts();
  resetForm();
  renderProducts();
}

function editProduct(id) {
  const product = products.find(p => p.id == id);
  if (!product) return;
  document.getElementById("productId").value = product.id;
  document.getElementById("productName").value = product.name;
  document.getElementById("productPrice").value = product.price;
  document.getElementById("productQuantity").value = product.quantity;
  document.getElementById("productCategory").value = product.category;
 
}

function deleteProduct(id) {
  products = products.filter(p => p.id !== id);
  saveProducts();
  renderProducts();
}

function resetForm() {
  document.getElementById("productId").value = "";
  document.getElementById("productName").value = "";
  document.getElementById("productPrice").value = "";
  document.getElementById("productQuantity").value = "";
  document.getElementById("productCategory").value = "";
  document.getElementById("productImageFile").value = "";
}

function searchProducts() {
  const query = document.getElementById("searchBox").value.toLowerCase();
  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(query) 
  );
  renderProducts(filtered);
}

renderProducts();
