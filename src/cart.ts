import { CartItem, Product } from './types';
export const cart: CartItem[] = [];

export function addToCart(product: Product): void {
  console.log(`Adding ${product.name} to cart`);
  const existing = cart.find((item) => item.product.id === product.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ product, quantity: 1 });
  }
  renderCart();
}

export function renderCart(): void {
  const container = document.getElementById('cart-list');
  if (!container) return;
  container.innerHTML = '';
  cart.forEach((item) => {
    const div = document.createElement('div');
    div.textContent = `${item.product.name} x${item.quantity} - $${item.product.price * item.quantity}`;
    container.appendChild(div);
  });
}
