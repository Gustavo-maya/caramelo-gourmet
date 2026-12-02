import { products } from './produtos.js';

const CART_KEY = 'caramelo-gourmet-cart-v3';
let cart = readCart();
let category = 'Todos';
let search = '';
const $ = (selector) => document.querySelector(selector);
const money = (value) => Number(value).toLocaleString('pt-BR', {style:'currency', currency:'BRL'});
const categories = ['Todos', ...new Set(products.map((p) => p.category))];

function readCart() {
  try { const data = JSON.parse(localStorage.getItem(CART_KEY)); return Array.isArray(data) ? data : []; }
  catch { return []; }
}
function writeCart() { localStorage.setItem(CART_KEY, JSON.stringify(cart)); }
function escapeHTML(value = '') {
  return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
function renderCategories() {
  $('#lista-categorias').innerHTML = categories.map(c =>
    `<button class="botao-categoria ${c === category ? 'ativo' : ''}" data-category="${escapeHTML(c)}">${escapeHTML(c)}</button>`
  ).join('');
}
function renderProducts() {
  const list = products.filter(p => (category === 'Todos' || p.category === category) &&
    `${p.name} ${p.description} ${p.category}`.toLocaleLowerCase('pt-BR').includes(search.toLocaleLowerCase('pt-BR')));
  $('#quantidade-produtos').textContent = list.length;
  $('#grade-produtos').innerHTML = list.length ? list.map(p => `
    <article class="cartao-produto">
      <div class="imagem-produto"><img src="${escapeHTML(p.image || '')}" alt="${escapeHTML(p.name)}" loading="lazy"
        onerror="this.src='https://placehold.co/600x450/f4e9e3/80594f?text=Caramelo+Gourmet'"></div>
      <div class="informacoes-produto"><span class="categoria-produto">${escapeHTML(p.category)}</span>
        <h3>${escapeHTML(p.name)}</h3><p>${escapeHTML(p.description || 'Uma delícia artesanal.')}</p>
        <div class="rodape-produto"><span class="preco-produto">${money(p.price)}</span>
          <button class="botao-adicionar" type="button" data-add="${escapeHTML(p.id)}">+ Adicionar</button></div>
      </div>
    </article>`).join('') : '<div class="nenhum-resultado"><strong>Nenhum produto encontrado</strong>Tente outra busca ou categoria.</div>';
}
function addProduct(id) {
  const p = products.find(item => item.id === id);
  if (!p) return;
  const item = cart.find(entry => entry.id === id);
  if (item) item.quantity++;
  else cart.push({id:p.id, name:p.name, price:Number(p.price), image:p.image, quantity:1});
  writeCart();
  updateCount();
  const toast = $('#aviso-flutuante');
  toast.textContent = `${p.name} adicionado à sacola.`;
  toast.classList.add('visivel');
  setTimeout(() => toast.classList.remove('visivel'), 2000);
}
function updateCount() {
  $('#quantidade-sacola').textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
}
$('#lista-categorias').addEventListener('click', e => {
  const btn = e.target.closest('[data-category]');
  if (!btn) return;
  category = btn.dataset.category;
  renderCategories(); renderProducts();
});
$('#grade-produtos').addEventListener('click', e => {
  const btn = e.target.closest('[data-add]');
  if (btn) addProduct(btn.dataset.add);
});
$('#campo-busca-produto').addEventListener('input', e => { search = e.target.value; renderProducts(); });
$('#ano-atual').textContent = new Date().getFullYear();
renderCategories(); renderProducts(); updateCount();
