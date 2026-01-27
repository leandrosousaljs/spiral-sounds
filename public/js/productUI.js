import { addBtnListeners } from './cartService.js';
import { getProducts } from './productService.js';

export function renderProducts(products) {
  const albumsContainer = document.getElementById('products-container');
  const cards = products
    .map(album => {
      return `
      <div class="product-card">
        <img src="./images/${album.image}" alt="${album.title}">
        <h2>${album.title}</h2>
        <h3>${album.artist}</h3>
        <p>R$ ${album.price}</p>
        <button class="main-btn add-btn" data-id="${album.id}">Adicionar ao Carrinho</button>
        <p class="genre-label">${album.genre}</p>
      </div>
    `;
    })
    .join('');

  albumsContainer.innerHTML = cards;
  addBtnListeners();
}

export async function applySearchFilter() {
  const search = document.getElementById('search-input').value.trim();
  const filters = {};
  if (search) filters.search = search;
  const products = await getProducts(filters);
  renderProducts(products);
}
