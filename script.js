
let cart = JSON.parse(localStorage.getItem("cart")) || [];
document.querySelectorAll('.add-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    const item = this.parentElement;
    const product = {
      name: item.dataset.name,
      price: item.dataset.price,
      img: item.querySelector("img").src
    };
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert(product.name + " added to cart 🛒");
  });
});
function goToCart() {
  window.location.href = "cart.html";
}