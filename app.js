const seedProducts = [
  { id: crypto.randomUUID(), name: "Bulgogi Round", category: "Grill Coating", size: "32 x 3 cm", price: 85000, extra: "Buang kerak Rp10.000-Rp20.000", stock: 6 },
  { id: crypto.randomUUID(), name: "Bulgogi Square", category: "Grill Coating", size: "32 x 32 x 3 cm", price: 85000, extra: "Buang kerak Rp10.000-Rp20.000", stock: 5 },
  { id: crypto.randomUUID(), name: "Dolpan", category: "Grill Coating", size: "30 x 6 cm", price: 80000, extra: "Buang kerak Rp10.000-Rp20.000", stock: 4 },
  { id: crypto.randomUUID(), name: "Grill Tray 38", category: "Grill Coating", size: "38 x 28 x 4 cm", price: 100000, extra: "Buang kerak Rp10.000-Rp20.000", stock: 3 },
  { id: crypto.randomUUID(), name: "Grill Ribbed 40", category: "Grill Coating", size: "40 x 30 x 3 cm", price: 95000, extra: "Buang kerak Rp10.000-Rp20.000", stock: 7 },
  { id: crypto.randomUUID(), name: "Grill Flat 40", category: "Grill Coating", size: "40 x 30 x 3 cm", price: 95000, extra: "Buang kerak Rp10.000-Rp20.000", stock: 5 },
  { id: crypto.randomUUID(), name: "Grill Pan 32", category: "Grill Coating", size: "32 x 25 x 4 cm", price: 65000, extra: "Buang kerak Rp10.000-Rp20.000", stock: 8 },
  { id: crypto.randomUUID(), name: "Grill Plate 34", category: "Grill Coating", size: "34 x 30 x 3 cm", price: 90000, extra: "Buang kerak Rp10.000-Rp20.000", stock: 4 },
  { id: crypto.randomUUID(), name: "Grill Round 20", category: "Grill Coating", size: "20 x 3 cm", price: 65000, extra: "Buang kerak Rp10.000-Rp20.000", stock: 6 },
  { id: crypto.randomUUID(), name: "Grill Rectangle 20", category: "Grill Coating", size: "20 x 15 x 3 cm", price: 65000, extra: "Buang kerak Rp10.000-Rp20.002", stock: 4 },
  { id: crypto.randomUUID(), name: "Grill Ring 37", category: "Grill Coating", size: "37 x 3 cm", price: 75000, extra: "Buang kerak Rp10.000-Rp20.000", stock: 2 },
  { id: crypto.randomUUID(), name: "Grill Segi 8", category: "Grill Coating", size: "28 x 26 x 3 cm", price: 80000, extra: "Buang kerak Rp10.000-Rp20.000", stock: 3 },
  { id: crypto.randomUUID(), name: "Grill Korea 29", category: "Grill Coating", size: "29 x 1 cm", price: 85000, extra: "Buang kerak Rp10.000-Rp20.000", stock: 6 },
  { id: crypto.randomUUID(), name: "Grill Korea 32", category: "Grill Coating", size: "32 x 1 cm", price: 90000, extra: "Buang kerak Rp10.000-Rp20.000", stock: 6 },
  { id: crypto.randomUUID(), name: "Grill Maxim", category: "Grill Coating", size: "25 x 1 cm", price: 50000, extra: "Buang kerak Rp10.000-Rp20.000", stock: 10 },
  { id: crypto.randomUUID(), name: "Shabu Grill", category: "Grill Coating", size: "32 x 4 cm", price: 85000, extra: "Buang kerak Rp10.000-Rp20.000", stock: 5 },
  { id: crypto.randomUUID(), name: "Grill Listrik Jumbo", category: "Grill Coating", size: "66 x 28 x 2 cm", price: 185000, extra: "Buang kerak Rp10.000-Rp20.002", stock: 2 },
  { id: crypto.randomUUID(), name: "Grill Listrik Round", category: "Grill Coating", size: "36 x 2 cm", price: 85000, extra: "Buang kerak Rp10.000-Rp20.003", stock: 3 },
  { id: crypto.randomUUID(), name: "Grill Listrik 48", category: "Grill Coating", size: "48 x 32 x 3 cm", price: 85000, extra: "Buang kerak Rp10.000-Rp20.000", stock: 2 },
  { id: crypto.randomUUID(), name: "Grill Listrik 43", category: "Grill Coating", size: "43 x 31 x 3 cm", price: 75000, extra: "Buang kerak Rp10.000-Rp20.000", stock: 2 },
  { id: crypto.randomUUID(), name: "Fry Pan / Sauce Pan / Dutch Oven < 18 cm", category: "Cookware Service", size: "Below 18 cm • height 4-6 cm", price: 38500, extra: "Food grade coating", stock: 10 },
  { id: crypto.randomUUID(), name: "Fry Pan / Sauce Pan / Dutch Oven 20-22 cm", category: "Cookware Service", size: "20-22 cm • height 4-6 cm", price: 49500, extra: "Food grade coating", stock: 10 },
  { id: crypto.randomUUID(), name: "Fry Pan / Sauce Pan / Dutch Oven 24 cm", category: "Cookware Service", size: "24 cm • height 4-6 cm", price: 55000, extra: "Food grade coating", stock: 10 },
  { id: crypto.randomUUID(), name: "Fry Pan / Sauce Pan / Dutch Oven 18-22 cm Deep", category: "Cookware Service", size: "18-22 cm • height 8-10 cm", price: 55000, extra: "Food grade coating", stock: 10 },
  { id: crypto.randomUUID(), name: "Fry Pan / Sauce Pan / Dutch Oven 24 cm Deep", category: "Cookware Service", size: "24 cm • height 8-10 cm", price: 66000, extra: "Food grade coating", stock: 10 },
  { id: crypto.randomUUID(), name: "Fry Pan / Sauce Pan / Dutch Oven 26 cm", category: "Cookware Service", size: "26 cm • height 12-14 cm", price: 104500, extra: "Food grade coating", stock: 8 },
  { id: crypto.randomUUID(), name: "Fry Pan / Sauce Pan / Dutch Oven 28 cm", category: "Cookware Service", size: "28 cm • height 13-15 cm", price: 115500, extra: "Food grade coating", stock: 8 },
  { id: crypto.randomUUID(), name: "Wok / Wajan / Kuali 26 cm", category: "Cookware Service", size: "26 cm • below 5 cm", price: 66000, extra: "Food grade coating", stock: 9 },
  { id: crypto.randomUUID(), name: "Wok / Wajan / Kuali 26 cm Deep", category: "Cookware Service", size: "26 cm • height 6-10 cm", price: 77000, extra: "Food grade coating", stock: 9 },
  { id: crypto.randomUUID(), name: "Wok / Wajan / Kuali 28 cm", category: "Cookware Service", size: "28 cm • height 4-8 cm", price: 82500, extra: "Food grade coating", stock: 8 },
  { id: crypto.randomUUID(), name: "Wok / Wajan / Kuali 30 cm", category: "Cookware Service", size: "30 cm • height 4-8 cm", price: 88000, extra: "Food grade coating", stock: 7 },
  { id: crypto.randomUUID(), name: "Wok / Wajan / Kuali 30 cm Deep", category: "Cookware Service", size: "30 cm • height 8-10 cm", price: 93500, extra: "Food grade coating", stock: 7 },
  { id: crypto.randomUUID(), name: "Wok / Wajan / Kuali 32 cm", category: "Cookware Service", size: "32 cm • height 4-8 cm", price: 93500, extra: "Food grade coating", stock: 7 },
  { id: crypto.randomUUID(), name: "Wok / Wajan / Kuali 32 cm Deep", category: "Cookware Service", size: "32 cm • height 8-10 cm", price: 99000, extra: "Food grade coating", stock: 7 },
  { id: crypto.randomUUID(), name: "Wok / Wajan / Kuali 34 cm", category: "Cookware Service", size: "34 cm • height 4-8 cm", price: 99000, extra: "Food grade coating", stock: 6 },
  { id: crypto.randomUUID(), name: "Wok / Wajan / Kuali 34 cm Deep", category: "Cookware Service", size: "34 cm • height 8-10 cm", price: 104500, extra: "Food grade coating", stock: 6 },
  { id: crypto.randomUUID(), name: "Wok / Wajan / Kuali 36 cm", category: "Cookware Service", size: "36 cm • height 8-10 cm", price: 110000, extra: "Food grade coating", stock: 6 },
  { id: crypto.randomUUID(), name: "Double Pan 26 cm", category: "Cookware Service", size: "26 cm", price: 110000, extra: "Food grade coating", stock: 4 },
  { id: crypto.randomUUID(), name: "Double Pan 28 cm", category: "Cookware Service", size: "28 cm", price: 121000, extra: "Food grade coating", stock: 4 },
  { id: crypto.randomUUID(), name: "Double Pan 30 cm", category: "Cookware Service", size: "30 cm", price: 132000, extra: "Food grade coating", stock: 3 }
];

const salesPoints = [
  "Coating anti lengket bagian dalam dan warna bagian luar sudah termasuk dalam harga utama.",
  "Food grade / FDA approved coating for eligible cookware products.",
  "Suitable for household customers, F&B businesses, and cookware resellers.",
  "Additional stainless polishing service from Rp10.000 to Rp30.000 depending on difficulty.",
  "Estimated work time 2-3 weeks for household pans, processed on weekdays."
];

const grillHighlights = [
  ["Bulgogi / Shabu Grill", "Rp80.000 - Rp85.000"],
  ["Standard Grill Plates", "Rp65.000 - Rp100.000"],
  ["Grill Korea / Maxim", "Rp50.000 - Rp90.000"],
  ["Electric Grill", "Rp75.000 - Rp185.000"],
  ["Kerak Removal", "Rp10.000 - Rp20.000+"]
];

const cookwareHighlights = [
  ["Fry Pan / Sauce Pan", "Rp38.500 - Rp115.500"],
  ["Wok / Wajan / Kuali", "Rp66.000 - Rp110.000"],
  ["Double Pan", "Rp110.000 - Rp132.000"],
  ["Stainless Poles Service", "Add Rp10.000 - Rp30.000"],
  ["Work Schedule", "Mon-Fri"]
];

const appState = {
  products: loadProducts(),
  movementLog: loadMovementLog()
};

const inventoryBody = document.querySelector("#inventory-body");
const categoryFilter = document.querySelector("#category-filter");
const searchInput = document.querySelector("#search-input");
const stockFilter = document.querySelector("#stock-filter");
const productForm = document.querySelector("#product-form");
const movementForm = document.querySelector("#movement-form");
const movementProduct = document.querySelector("#movement-product");
const movementAlert = document.querySelector("#movement-alert");
const movementLog = document.querySelector("#movement-log");

const currency = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0
});

function loadProducts() {
  const stored = localStorage.getItem("jasa-coating-products");
  return stored ? JSON.parse(stored) : seedProducts;
}

function saveProducts() {
  localStorage.setItem("jasa-coating-products", JSON.stringify(appState.products));
}

function loadMovementLog() {
  const stored = localStorage.getItem("jasa-coating-movement-log");
  return stored ? JSON.parse(stored) : [];
}

function saveMovementLog() {
  localStorage.setItem("jasa-coating-movement-log", JSON.stringify(appState.movementLog));
}

function getFilteredProducts() {
  const search = searchInput.value.trim().toLowerCase();
  const category = categoryFilter.value;
  const stockStatus = stockFilter.value;

  return appState.products.filter((product) => {
    const matchesSearch = [product.name, product.category, product.size]
      .join(" ")
      .toLowerCase()
      .includes(search);

    const matchesCategory = category === "all" || product.category === category;

    const matchesStock =
      stockStatus === "all" ||
      (stockStatus === "low" && product.stock > 0 && product.stock <= 3) ||
      (stockStatus === "in" && product.stock > 0) ||
      (stockStatus === "empty" && product.stock === 0);

    return matchesSearch && matchesCategory && matchesStock;
  });
}

function getStockPill(stock) {
  if (stock === 0) return '<span class="pill empty">Out of stock</span>';
  if (stock <= 3) return '<span class="pill low">Low stock</span>';
  return '<span class="pill ok">Healthy stock</span>';
}

function renderInventory() {
  const filteredProducts = getFilteredProducts();
  inventoryBody.innerHTML = filteredProducts.length ? filteredProducts.map((product) => `
    <tr>
      <td>
        <strong>${product.name}</strong><br>
        ${getStockPill(product.stock)}
      </td>
      <td>${product.category}</td>
      <td>${product.size}</td>
      <td>${currency.format(product.price)}</td>
      <td>${product.extra || "-"}</td>
      <td>${product.stock}</td>
      <td>
        <div class="row-actions">
          <button class="button secondary" data-edit="${product.id}" type="button">Edit</button>
          <button class="button secondary" data-delete="${product.id}" type="button">Delete</button>
        </div>
      </td>
    </tr>
  `).join("") : `
    <tr>
      <td colspan="7">No products match the current search and filters.</td>
    </tr>
  `;
}

function renderCategoryOptions() {
  const selectedValue = categoryFilter.value;
  const categories = [...new Set(appState.products.map((item) => item.category))];
  categoryFilter.innerHTML = '<option value="all">All categories</option>' + categories
    .map((category) => `<option value="${category}">${category}</option>`)
    .join("");
  categoryFilter.value = categories.includes(selectedValue) ? selectedValue : "all";
}

function renderMovementOptions() {
  const selectedValue = movementProduct.value;
  movementProduct.innerHTML = appState.products
    .map((product) => `<option value="${product.id}">${product.name}</option>`)
    .join("");
  movementProduct.value = appState.products.some((product) => product.id === selectedValue)
    ? selectedValue
    : (appState.products[0]?.id || "");
}

function renderStats() {
  const totalProducts = appState.products.length;
  const totalStock = appState.products.reduce((sum, item) => sum + Number(item.stock), 0);
  const lowStock = appState.products.filter((item) => item.stock > 0 && item.stock <= 3).length;
  const totalValue = appState.products.reduce((sum, item) => sum + (item.price * item.stock), 0);

  document.querySelector("#stat-products").textContent = totalProducts;
  document.querySelector("#stat-stock").textContent = totalStock;
  document.querySelector("#stat-low").textContent = lowStock;
  document.querySelector("#stat-value").textContent = currency.format(totalValue);
  document.querySelector("#hero-stock").textContent = totalStock;
  document.querySelector("#hero-low").textContent = lowStock;
}

function renderMovementLog() {
  const items = [...appState.movementLog].reverse().slice(0, 8);
  movementLog.innerHTML = items.length ? items.map((entry) => `
    <article class="log-item">
      <strong>${entry.productName}</strong>
      <p>${entry.type === "in" ? "Stock In" : "Stock Out"} • Qty ${entry.qty}</p>
      <p>${entry.note || "No note"}</p>
      <p>${entry.date}</p>
    </article>
  `).join("") : "<p>No stock movement recorded yet.</p>";
}

function renderMarketing() {
  document.querySelector("#caption-copy").textContent =
    "Cookware kusam, coating terkelupas, atau grill restoran mulai lengket? Jasa Coating siap bantu recoating anti lengket dan poles stainless supaya alat masak kembali rapi, nyaman dipakai, dan tampil lebih meyakinkan. Harga mulai Rp38.500 untuk cookware dan Rp50.000 untuk grill tertentu. Hubungi kami via WhatsApp untuk cek ukuran dan estimasi pengerjaan. #jasacoating #coatingpanci #grillservice #recoating";

  document.querySelector("#whatsapp-copy").textContent =
    "Halo, Jasa Coating melayani recoating cookware, grill, dan poles stainless. Harga mulai Rp38.500, food grade coating tersedia untuk produk tertentu, dan ada layanan buang kerak mulai Rp10.000. Silakan kirim foto barang, ukuran, dan lokasi Anda untuk estimasi harga ya.";

  document.querySelector("#sales-points").innerHTML = salesPoints
    .map((point) => `<li>${point}</li>`)
    .join("");

  document.querySelector("#grill-pricing").innerHTML = grillHighlights
    .map(([label, value]) => `<div class="price-row"><span>${label}</span><strong>${value}</strong></div>`)
    .join("");

  document.querySelector("#cookware-pricing").innerHTML = cookwareHighlights
    .map(([label, value]) => `<div class="price-row"><span>${label}</span><strong>${value}</strong></div>`)
    .join("");
}

function resetForm() {
  productForm.reset();
  document.querySelector("#edit-id").value = "";
}

function handleProductSubmit(event) {
  event.preventDefault();

  const payload = {
    id: document.querySelector("#edit-id").value || crypto.randomUUID(),
    name: document.querySelector("#name").value.trim(),
    category: document.querySelector("#category").value.trim(),
    size: document.querySelector("#size").value.trim(),
    price: Number(document.querySelector("#price").value),
    extra: document.querySelector("#extra").value.trim(),
    stock: Number(document.querySelector("#stock").value)
  };

  const editId = document.querySelector("#edit-id").value;

  if (editId) {
    appState.products = appState.products.map((item) => item.id === editId ? payload : item);
  } else {
    appState.products.push(payload);
  }

  saveProducts();
  refreshUI();
  resetForm();
}

function handleTableActions(event) {
  const editId = event.target.dataset.edit;
  const deleteId = event.target.dataset.delete;

  if (editId) {
    const item = appState.products.find((product) => product.id === editId);
    if (!item) return;

    document.querySelector("#edit-id").value = item.id;
    document.querySelector("#name").value = item.name;
    document.querySelector("#category").value = item.category;
    document.querySelector("#size").value = item.size;
    document.querySelector("#price").value = item.price;
    document.querySelector("#extra").value = item.extra;
    document.querySelector("#stock").value = item.stock;
    window.scrollTo({ top: document.querySelector("#inventory").offsetTop - 20, behavior: "smooth" });
  }

  if (deleteId) {
    appState.products = appState.products.filter((product) => product.id !== deleteId);
    saveProducts();
    refreshUI();
  }
}

function handleMovementSubmit(event) {
  event.preventDefault();

  const productId = movementProduct.value;
  const type = document.querySelector("#movement-type").value;
  const qty = Number(document.querySelector("#movement-qty").value);
  const note = document.querySelector("#movement-note").value.trim();
  const product = appState.products.find((item) => item.id === productId);

  if (!product) return;
  if (type === "out" && product.stock < qty) {
    movementAlert.textContent = "Stock out failed because quantity is bigger than available stock.";
    return;
  }

  product.stock = type === "in" ? product.stock + qty : product.stock - qty;

  appState.movementLog.push({
    productName: product.name,
    type,
    qty,
    note,
    date: new Date().toLocaleString("id-ID")
  });

  saveProducts();
  saveMovementLog();
  movementAlert.textContent = `Movement saved for ${product.name}.`;
  movementForm.reset();
  document.querySelector("#movement-qty").value = 1;
  refreshUI();
}

function refreshUI() {
  renderCategoryOptions();
  renderMovementOptions();
  renderInventory();
  renderStats();
  renderMovementLog();
}

function wireCopyButtons() {
  document.querySelectorAll("[data-copy-target]").forEach((button) => {
    button.addEventListener("click", async () => {
      const target = document.querySelector(`#${button.dataset.copyTarget}`);
      const text = target.textContent.trim();
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const helper = document.createElement("textarea");
        helper.value = text;
        helper.setAttribute("readonly", "");
        helper.style.position = "absolute";
        helper.style.left = "-9999px";
        document.body.appendChild(helper);
        helper.select();
        document.execCommand("copy");
        document.body.removeChild(helper);
      }
      button.textContent = "Copied";
      setTimeout(() => {
        button.textContent = button.dataset.copyTarget === "caption-copy" ? "Copy Caption" : "Copy WhatsApp Text";
      }, 1500);
    });
  });
}

searchInput.addEventListener("input", renderInventory);
categoryFilter.addEventListener("change", renderInventory);
stockFilter.addEventListener("change", renderInventory);
productForm.addEventListener("submit", handleProductSubmit);
movementForm.addEventListener("submit", handleMovementSubmit);
inventoryBody.addEventListener("click", handleTableActions);

renderMarketing();
refreshUI();
wireCopyButtons();
