let products = JSON.parse(localStorage.getItem("products") || "[]");
let cartProducts = JSON.parse(localStorage.getItem("cartProducts") || "[]");
// User Register
document.getElementById("register")?.addEventListener("click", (e) => {
    e.preventDefault();
    let users = JSON.parse(localStorage.getItem("users") || "[]");
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let mobile = document.getElementById("mobile").value;
    let password = document.getElementById("password").value;
    const user = {
        "name": name,
        "email": email,
        "mobile": mobile,
        "password": password
    };
    users.push(user);
    localStorage.setItem("users", JSON.stringify(users));
    sessionStorage.setItem("currentUser", JSON.stringify(user));
    window.location.href = "dashboard.html";
});
// User Login
document.getElementById("login")?.addEventListener("click", (e) => {
    e.preventDefault();
    let users = JSON.parse(localStorage.getItem("users") || "[]");
    let email = document.getElementById("lo-email").value;
    let password = document.getElementById("lo-password").value;
    let user = users.find((u) => u.email === email && u.password === password);
    if (!user) {
        alert("No User Found");
        return;
    }
    sessionStorage.setItem("currentUser", JSON.stringify(user));
    window.location.href = "dashboard.html";
});
// Admin Login
document.getElementById("admin")?.addEventListener("click", (e) => {
    e.preventDefault();
    let admins = JSON.parse(localStorage.getItem("admins") || "[]");
    let email = document.getElementById("ad-email").value;
    let password = document.getElementById("ad-password").value;
    console.log(email);
    console.log(password);
    let admin = admins.find((a) => a.email == email && a.password == password);
    if (!admin) {
        alert("Wrong Credentials");
        return;
    }
    sessionStorage.setItem("currentAdmin", JSON.stringify(admin));
    window.location.href = "admin.html";
});
// logOut
document.getElementById("logout")?.addEventListener("click", () => {
    sessionStorage.removeItem('currentUser');
    sessionStorage.removeItem('currentAdmin');
});
// Dashboard(Product) Page
function renderProducts() {
    let table = document.getElementById("product");
    table.innerHTML = "";
    products.forEach((product) => {
        const row = document.createElement("tr");
        row.innerHTML += `
            <td>${product.id}</td>
            <td>${product.name}</td>
            <td>${product.description}</td>
            <td>${product.price}</td>
            <td><button><i class="fa-solid fa-cart-plus"></i></button></td>
        `;
        row.querySelector("button").addEventListener("click", () => {
            addToCart(product.id);
        });
        table.appendChild(row);
    });
}
// Add To Cart
function addToCart(id) {
    const product = products.find((p) => p.id === id);
    if (!product)
        return;
    cartProducts.push(product);
    localStorage.setItem("cartProducts", JSON.stringify(cartProducts));
}
// Cart(Product) Page
function renderCartProducts() {
    let table = document.getElementById("cart-product");
    if (!table)
        return;
    table.innerHTML = "";
    cartProducts.forEach((product) => {
        const row = document.createElement("tr");
        row.innerHTML += `
            <td>${product.id}</td>
            <td>${product.name}</td>
            <td>${product.description}</td>
            <td>${product.price}</td>
            <td><button><i class="fa-solid fa-trash"></i></button></td>
        `;
        row.querySelector("button").addEventListener("click", () => {
            removeFromCart(product.id);
        });
        table.appendChild(row);
    });
}
// Remove From Cart
function removeFromCart(id) {
    cartProducts = cartProducts.filter((p) => p.id !== id);
    localStorage.setItem("cartProducts", JSON.stringify(cartProducts));
    if (document.getElementById("cart-product")) {
        renderCartProducts();
    }
}
// Admin Page
function renderAdminProducts() {
    let table = document.getElementById("admin-product");
    table.innerHTML = "";
    products.forEach((product) => {
        const row = document.createElement("tr");
        row.innerHTML += `
            <td>${product.id}</td>
            <td>${product.name}</td>
            <td>${product.description}</td>
            <td>${product.price}</td>
            <td><button><i class="fa-solid fa-trash"></i></button></td>
        `;
        row.querySelector("button").addEventListener("click", () => {
            deleteProduct(product.id);
        });
        table.appendChild(row);
    });
}
// Delete Item
function deleteProduct(id) {
    products = products.filter((p) => p.id !== id);
    localStorage.setItem("products", JSON.stringify(products));
    if (document.getElementById("admin-product")) {
        renderAdminProducts();
    }
}
// Create Product
document.getElementById("create")?.addEventListener("click", () => {
    let id = document.getElementById("id").value;
    let name = document.getElementById("p-name").value;
    let description = document.getElementById("description").value;
    let price = document.getElementById("price").value;
    const product = {
        "id": id,
        "name": name,
        "description": description,
        "price": price
    };
    products.push(product);
    localStorage.setItem("products", JSON.stringify(products));
    window.location.href = "admin.html";
});
if (document.getElementById("admin-product")) {
    renderAdminProducts();
}
if (document.getElementById("product")) {
    renderProducts();
}
if (document.getElementById("cart-product")) {
    renderCartProducts();
}
export {};
//# sourceMappingURL=script.js.map