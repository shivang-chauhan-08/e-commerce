let products = JSON.parse(localStorage.getItem("products") || "[]");
let cartProducts = JSON.parse(localStorage.getItem("cartProducts") || "[]");

// User Register
document.getElementById("register")?.addEventListener("click", (e) => {
    e.preventDefault();
    let users = JSON.parse(localStorage.getItem("users") || "[]");

    let name = (document.getElementById("name") as HTMLInputElement).value;
    let email = (document.getElementById("email") as HTMLInputElement).value;
    let mobile = (document.getElementById("mobile") as HTMLInputElement).value;
    let password = (document.getElementById("password") as HTMLInputElement).value;

    const user = {
        "name": name,
        "email": email,
        "mobile": mobile,
        "password": password
    }

    users.push(user);
    localStorage.setItem("users", JSON.stringify(users));
    sessionStorage.setItem("currentUser", JSON.stringify(user));
    window.location.href = "dashboard.html";
});


// User Login
document.getElementById("login")?.addEventListener("click", (e) => {
    e.preventDefault();
    let users = JSON.parse(localStorage.getItem("users") || "[]");

    let email = (document.getElementById("lo-email") as HTMLInputElement).value;
    let password = (document.getElementById("lo-password") as HTMLInputElement).value;

    let user = users.find((u: any) => u.email === email && u.password === password)

    if(!user){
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

    let email = (document.getElementById("ad-email") as HTMLInputElement).value;
    let password = (document.getElementById("ad-password") as HTMLInputElement).value;
    console.log(email)
    console.log(password)

    let admin = admins.find((a: any) => a.email == email && a.password == password)

    if(!admin){
        alert("Wrong Credentials");
        return;
    }

    sessionStorage.setItem("currentAdmin", JSON.stringify(admin));
    window.location.href = "admin.html";
})


// logOut
document.getElementById("logout")?.addEventListener("click", () => {
    sessionStorage.removeItem('currentUser');
    sessionStorage.removeItem('currentAdmin');
});



// Dashboard(Product) Page
function renderProducts(): void {
    let table = document.getElementById("product") as HTMLTableElement;
    table.innerHTML = "";
    
    products.forEach((product: any) => {
        const row = document.createElement("tr");
        row.innerHTML += `
            <td>${product.id}</td>
            <td>${product.name}</td>
            <td>${product.description}</td>
            <td>${product.price}</td>
            <td><button><i class="fa-solid fa-cart-plus"></i></button></td>
        `;

        row.querySelector("button")!.addEventListener("click", () => {
            addToCart(product.id);
        })
        table.appendChild(row);
    });
}

// Add To Cart
function addToCart (id: number): void {
    const product = products.find((p: any) => p.id === id);
    
    if(!product)
        return;

    cartProducts.push(product);

    localStorage.setItem("cartProducts", JSON.stringify(cartProducts));
}

// Cart(Product) Page
function renderCartProducts(): void {
    let table = document.getElementById("cart-product") as HTMLTableElement | null;
    if(!table)
        return;
    
    table.innerHTML = "";

    cartProducts.forEach((product: any) => {
        const row = document.createElement("tr");
        row.innerHTML += `
            <td>${product.id}</td>
            <td>${product.name}</td>
            <td>${product.description}</td>
            <td>${product.price}</td>
            <td><button><i class="fa-solid fa-trash"></i></button></td>
        `;

        row.querySelector("button")!.addEventListener("click", () => {
            removeFromCart(product.id);
        })
        table.appendChild(row);
    });
}

// Remove From Cart
function removeFromCart(id: number): void {
    cartProducts = cartProducts.filter((p: any) => p.id !== id);
    localStorage.setItem("cartProducts", JSON.stringify(cartProducts));

    if(document.getElementById("cart-product")){
        renderCartProducts()
    }
}

// Admin Page
function renderAdminProducts(): void {
    let table = document.getElementById("admin-product") as HTMLTableElement;
    table.innerHTML = "";
    
    products.forEach((product: any) => {
        const row = document.createElement("tr");
        row.innerHTML += `
            <td>${product.id}</td>
            <td>${product.name}</td>
            <td>${product.description}</td>
            <td>${product.price}</td>
            <td><button><i class="fa-solid fa-trash"></i></button></td>
        `;

        row.querySelector("button")!.addEventListener("click", () => {
            deleteProduct(product.id);
        })
        table.appendChild(row);
    });
}
// Delete Item
function deleteProduct(id: number): void {
    products = products.filter((p: any) => p.id !== id);
    localStorage.setItem("products", JSON.stringify(products));

    if(document.getElementById("admin-product")){
        renderAdminProducts()
    }
}
// Create Product
document.getElementById("create")?.addEventListener("click", () => {
    let id = (document.getElementById("id") as HTMLInputElement).value;
    let name = (document.getElementById("p-name") as HTMLInputElement).value;
    let description = (document.getElementById("description") as HTMLInputElement).value;
    let price = (document.getElementById("price") as HTMLInputElement).value;

    const product = {
        "id": id,
        "name": name,
        "description": description,
        "price": price
    }

    products.push(product);
    localStorage.setItem("products", JSON.stringify(products));
    window.location.href = "admin.html";
})


if(document.getElementById("admin-product")){
    renderAdminProducts()
}
if(document.getElementById("product")){
    renderProducts()
}
if(document.getElementById("cart-product")){
    renderCartProducts()
}