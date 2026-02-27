import { Product } from './types';
import { addToCart } from './cart';

export const products: Product[] = [
  { id: 1, name: 'Coffee', price: 3.5 },
  { id: 2, name: 'Tea', price: 2.5 },
];

export function renderProducts(): void {
  const container = document.getElementById('products-grid');

  products.forEach((product) => {
    const button = document.createElement('button');
    button.className = 'btn btn-outline-primary m-1';
    button.textContent = `${product.name} - $${product.price}`;
    button.addEventListener('click', () => addToCart(product));
    container?.appendChild(button);
  });
}
