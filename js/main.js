// main.js — Funcionalidades gerais do portfólio

document.addEventListener('DOMContentLoaded', () => {
  console.log('Portfólio carregado ✅');
  destacarPaginaAtiva();
});

// Exemplo: destacar item do sumário ao passar o mouse
function destacarPaginaAtiva() {
  const itens = document.querySelectorAll('.sumario-item');
  itens.forEach(item => {
    item.addEventListener('mouseenter', () => {
      item.style.transform = 'translateX(4px)';
      item.style.transition = 'transform 0.2s';
    });
    item.addEventListener('mouseleave', () => {
      item.style.transform = 'translateX(0)';
    });
  });
}