// Cart stored in localStorage
export function getCart() {
  return JSON.parse(localStorage.getItem('cart') || '[]');
}

export function saveCart(cart) {
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
}

export function addToCart(part) {
  const cart = getCart();
  const existing = cart.find(i => i._id === part._id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...part, quantity: 1 });
  }
  saveCart(cart);
}

export function removeFromCart(partId) {
  saveCart(getCart().filter(i => i._id !== partId));
}

export function updateQuantity(partId, quantity) {
  const cart = getCart();
  const item = cart.find(i => i._id === partId);
  if (item) item.quantity = Math.max(1, quantity);
  saveCart(cart);
}

export function clearCart() {
  localStorage.removeItem('cart');
  updateCartCount();
}

export function getCartTotal() {
  return getCart().reduce((sum, i) => sum + i.price * i.quantity, 0);
}

export function updateCartCount() {
  const badge = document.querySelector('#cartCount');
  if (badge) {
    const count = getCart().reduce((sum, i) => sum + i.quantity, 0);
    badge.textContent = count;
    badge.style.display = count > 0 ? 'inline-flex' : 'none';
  }
}
