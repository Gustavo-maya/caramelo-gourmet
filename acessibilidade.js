// Recursos simples de inclusão digital e acessibilidade.
const botaoAumentar = document.getElementById('aumentar-texto');
const botaoDiminuir = document.getElementById('diminuir-texto');
const botaoContraste = document.getElementById('alternar-contraste');
const botaoRestaurar = document.getElementById('restaurar-acessibilidade');

let escalaTexto = 1;

function atualizarTamanhoTexto() {
  document.documentElement.style.setProperty('--escala-texto', escalaTexto);
}

botaoAumentar?.addEventListener('click', () => {
  escalaTexto = Math.min(1.3, escalaTexto + 0.1);
  atualizarTamanhoTexto();
});

botaoDiminuir?.addEventListener('click', () => {
  escalaTexto = Math.max(0.8, escalaTexto - 0.1);
  atualizarTamanhoTexto();
});

botaoContraste?.addEventListener('click', () => {
  const contrasteAtivo = document.body.classList.toggle('alto-contraste');
  botaoContraste.setAttribute('aria-pressed', String(contrasteAtivo));
});

botaoRestaurar?.addEventListener('click', () => {
  escalaTexto = 1;
  atualizarTamanhoTexto();
  document.body.classList.remove('alto-contraste');
  botaoContraste?.setAttribute('aria-pressed', 'false');
});

// Permite usar o menu e os controles com teclado, além do mouse.
document.addEventListener('keydown', (evento) => {
  if (evento.key === 'Escape') {
    document.activeElement?.blur();
  }
});
