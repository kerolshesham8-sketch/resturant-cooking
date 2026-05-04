let cart = JSON.parse(localStorage.getItem("cart")) || [];
let container = document.getElementById("cart-container");
let totalEl = document.getElementById("total");
function renderCart() {
  container.innerHTML = "";
  let total = 0;
  if (cart.length === 0) {
    container.innerHTML = "<p>Your cart is empty</p>";
    totalEl.innerText = 0;
    return;
  }
  cart.forEach((item, index) => {
    total += item.price * (item.qty || 1);
    container.innerHTML += `
      <div class="cart-item">
        <img src="${item.img}">
        <div class="cart-info">
          <h3>${item.name}</h3>
          <p>$${item.price}</p>
        </div>
        <button onclick="deleteItem(${index})">Delete</button>
      </div>
    `;
  });
  totalEl.innerText = total.toFixed(2);
}
function deleteItem(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}
renderCart();