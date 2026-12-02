const CART_KEY = 'caramelo-gourmet-cart-v3';
const MINIMUM_ORDER = 9.90;
const WHATSAPP_NUMBER = '5511954513285'; // Troque pelo WhatsApp correto da loja, com DDI e DDD.
const $ = (selector) => document.querySelector(selector);
const money = (value) => Number(value).toLocaleString('pt-BR', {style:'currency', currency:'BRL'});
let cart = readCart();

function readCart() {
  try { const data = JSON.parse(localStorage.getItem(CART_KEY)); return Array.isArray(data) ? data : []; }
  catch { return []; }
}
function saveCart() { localStorage.setItem(CART_KEY, JSON.stringify(cart)); }
function escapeHTML(value = '') {
  return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
function subtotal() { return cart.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0); }
function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const total = subtotal();
  $('#quantidade-itens').textContent = `${count} ${count === 1 ? 'item' : 'itens'}`;
  $('#valor-subtotal').textContent = money(total);
  $('#aviso-pedido-minimo').textContent = total < MINIMUM_ORDER
    ? `Pedido mínimo: ${money(MINIMUM_ORDER)}. ${cart.length ? `Faltam ${money(MINIMUM_ORDER-total)}.` : ''}`
    : `Pedido mínimo atingido.`;
  $('#lista-itens-pedido').innerHTML = cart.length ? cart.map(item => `
    <div class="item-pedido">
      <img src="${escapeHTML(item.image || '')}" alt="${escapeHTML(item.name)}"
        onerror="this.src='https://placehold.co/100x100/f4e9e3/80594f?text=Doce'">
      <div class="informacoes-item-pedido"><strong>${escapeHTML(item.name)}</strong><small>${money(item.price)} cada</small>
        <div class="quantidade-produto">
          <button type="button" data-qty="-1" data-id="${escapeHTML(item.id)}" aria-label="Diminuir">−</button>
          <span>${item.quantity}</span>
          <button type="button" data-qty="1" data-id="${escapeHTML(item.id)}" aria-label="Aumentar">+</button>
          <button type="button" class="botao-remover-item" data-remove="${escapeHTML(item.id)}">Remover</button>
        </div>
      </div><strong class="total-item">${money(item.price * item.quantity)}</strong>
    </div>`).join('') : '<div class="sacola-vazia">Sua sacola está vazia. <a href="index.html">Volte ao catálogo</a> para escolher seus doces.</div>';
  $('#botao-finalizar').disabled = !cart.length || total < MINIMUM_ORDER;
}
function showToast(message) {
  const toast = $('#aviso-flutuante'); toast.textContent = message; toast.classList.add('visivel');
  setTimeout(() => toast.classList.remove('visivel'), 2300);
}
$('#lista-itens-pedido').addEventListener('click', e => {
  const qty = e.target.closest('[data-qty]');
  const remove = e.target.closest('[data-remove]');
  if (qty) {
    const item = cart.find(p => p.id === qty.dataset.id);
    if (item) item.quantity += Number(qty.dataset.qty);
    cart = cart.filter(p => p.quantity > 0);
    saveCart(); renderCart();
  }
  if (remove) {
    cart = cart.filter(p => p.id !== remove.dataset.remove);
    saveCart(); renderCart();
  }
});
$('#formulario-pedido').addEventListener('submit', e => {
  e.preventDefault();
  if (!cart.length || subtotal() < MINIMUM_ORDER) return showToast('Confira seu pedido e o valor mínimo.');
  const name = $('#nome-cliente').value.trim();
  const phone = $('#telefone-cliente').value.trim();
  const payment = $('#forma-pagamento').value;
  const notes = $('#observacoes-pedido').value.trim();
  if (!name || !phone || !payment) return showToast('Preencha seus dados e escolha a forma de pagamento.');
  const lines = cart.map(item => `• ${item.quantity}x ${item.name} — ${money(item.price * item.quantity)}`).join('\\n');
  const message = [
    'Olá! Quero fazer um pedido na Doces Gourmet Caramelo.',
    '', '*RESUMO DO PEDIDO*', lines, '',
    `*Total:* ${money(subtotal())}`, `*Pagamento:* ${payment}`, '',
    '*DADOS DO CLIENTE*', `Nome: ${name}`, `Telefone: ${phone}`,
    notes ? `Observações: ${notes}` : ''
  ].filter(Boolean).join('\\n');
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
});
$('#telefone-cliente').addEventListener('input', e => {
  const digits = e.target.value.replace(/\\D/g, '').slice(0, 11);
  if (digits.length > 10) e.target.value = digits.replace(/(\\d{2})(\\d{5})(\\d{0,4})/, '($1) $2-$3');
  else if (digits.length > 6) e.target.value = digits.replace(/(\\d{2})(\\d{4})(\\d{0,4})/, '($1) $2-$3');
  else if (digits.length > 2) e.target.value = digits.replace(/(\\d{2})(\\d{0,5})/, '($1) $2');
  else e.target.value = digits;
});
$('#ano-atual').textContent = new Date().getFullYear();
renderCart();
