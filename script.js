/* script.js - Amazon Clone interactivity */

document.addEventListener("DOMContentLoaded", () => {
  /* ----------------------------
     1) Responsive panel (menu) toggle
     ---------------------------- */
  const panelAll = document.querySelector(".panel-all");
  const panelOps = document.querySelectorAll(".panel-ops");

  if (panelAll) {
    panelAll.addEventListener("click", () => {
      panelOps.forEach(op => op.classList.toggle("visible"));
    });
  }

  /* ----------------------------
     2) Search filter for product boxes
     ---------------------------- */
  const searchInput = document.querySelector(".search-input");
  const boxes = document.querySelectorAll(".box");

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      const query = searchInput.value.trim().toLowerCase();
      boxes.forEach(box => {
        const titleEl = box.querySelector("h2");
        const title = titleEl ? titleEl.textContent.toLowerCase() : "";
        box.style.display = title.includes(query) ? "block" : "none";
      });
    });
  }

  /* ----------------------------
     3) Simple Add to Cart (with live counter)
     ---------------------------- */
  const addToCartButtons = document.querySelectorAll(".add-to-cart");
  const cartCountEl = document.createElement("span");
  const cartIcon = document.querySelector(".nav-cart");

  let cartCount = 0;
  const cartItems = [];

  // ✅ Create the count element beside Cart text
  if (cartIcon) {
    cartCountEl.id = "cart-count";
    cartCountEl.textContent = cartCount;
    cartIcon.insertBefore(cartCountEl, cartIcon.firstChild);
  }

  // ✅ Add to cart functionality
  addToCartButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const content = btn.closest(".box-content") || btn.parentElement;
      const titleEl = content ? content.querySelector("h2") : null;
      const title = titleEl ? titleEl.textContent.trim() : "Unknown product";

      // Add to cart array
      cartItems.push(title);
      cartCount++;
      cartCountEl.textContent = cartCount;

      // Optional: brief confirmation message
      const toast = document.createElement("div");
      toast.textContent = `${title} added to cart!`;
      toast.style.position = "fixed";
      toast.style.bottom = "20px";
      toast.style.right = "20px";
      toast.style.background = "#232f3e";
      toast.style.color = "white";
      toast.style.padding = "10px 20px";
      toast.style.borderRadius = "8px";
      toast.style.boxShadow = "0 2px 6px rgba(0,0,0,0.3)";
      document.body.appendChild(toast);

      setTimeout(() => {
        toast.remove();
      }, 1200);

      // Optional: flash the cart icon
      cartIcon.classList.add("cart-flash");
      setTimeout(() => cartIcon.classList.remove("cart-flash"), 500);

      console.log("Cart items:", cartItems);
    });
  });
});
