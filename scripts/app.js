// scripts/app.js

document.addEventListener("DOMContentLoaded", () => {
    const cart = [];
    const cartItemsContainer = document.querySelector(".cart-items");
    const totalDisplay = document.querySelector(".total");
  
    // Add to Cart Functionality
    document.querySelectorAll(".product-card button").forEach((button, index) => {
      button.addEventListener("click", () => {
        const productName = button.parentElement.querySelector("h3").textContent;
        const productPrice = parseFloat(
          button.parentElement.querySelector("p").textContent.replace("$", "")
        );
  
        cart.push({ name: productName, price: productPrice });
        updateCart();
      });
    });
  
    // Update Cart UI
    function updateCart() {
      cartItemsContainer.innerHTML = cart
        .map((item) => `<li>${item.name} - $${item.price.toFixed(2)}</li>`)
        .join("");
  
      const total = cart.reduce((sum, item) => sum + item.price, 0);
      totalDisplay.textContent = `Total: $${total.toFixed(2)}`;
    }
  });
  