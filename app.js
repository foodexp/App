const conteudo = {
  sobre: ['Sobre a COMIEP', 'A COMIEP reúne ministros e igrejas evangélicas do Pará, promovendo cooperação, comunhão e fortalecimento da obra do Senhor.'],
  eventos: ['Eventos', 'Nenhum evento publicado no momento.'],
  documentos: ['Documentos', 'Nenhum documento publicado no momento.'],
  diretoria: ['Diretoria', 'As informações da diretoria serão publicadas em breve.'],
  contato: ['Contato', 'Os canais oficiais de contato serão publicados em breve.']
};
const modal = document.getElementById('modal');
const itens = document.querySelectorAll('.bottom-nav button');
const marcar = alvo => itens.forEach(b => b.classList.toggle('active', b === alvo));
const inicio = document.querySelector('[data-home]');

document.querySelectorAll('[data-open]').forEach(botao => botao.addEventListener('click', () => {
  const [titulo, texto] = conteudo[botao.dataset.open];
  document.getElementById('modalTitle').textContent = titulo;
  document.getElementById('modalContent').textContent = texto;
  marcar([...itens].find(b => b.dataset.open === botao.dataset.open) || inicio);
  modal.showModal();
}));
document.getElementById('closeModal').addEventListener('click', () => modal.close());
modal.addEventListener('close', () => marcar(inicio));
inicio.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));
