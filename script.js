let cart = JSON.parse(localStorage.getItem("cart")) || [];

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(id, name, price) {

    let item = cart.find(product => product.id === id);

    if(item){
        item.quantity++;
    }
    else{
        cart.push({
            id,
            name,
            price,
            quantity:1
        });
    }

    saveCart();
    renderCart();
}

function removeItem(id){

    cart = cart.filter(item => item.id !== id);

    saveCart();
    renderCart();
}
function goToCheckout(){

    if(cart.length === 0){
        alert("Cart is empty!");
        return;
    }

    window.location.href = "checkout.html";
}
function renderCart(){

    let cartItems = document.getElementById("cart-items");
    let total = 0;

    cartItems.innerHTML = "";

    cart.forEach(item => {

        total += item.price * item.quantity;

        cartItems.innerHTML += `
        <div class="cart-item">

            <div>
                <h4>${item.name}</h4>
                <p>
                    ₹${item.price}
                    x
                    ${item.quantity}
                </p>
            </div>

            <button onclick="removeItem(${item.id})">
                Remove
            </button>

        </div>
        `;
    });

    document.getElementById("total").innerText = total;

    document.getElementById("cart-count").innerText =
    cart.reduce((sum,item)=>sum+item.quantity,0);
}

renderCart();