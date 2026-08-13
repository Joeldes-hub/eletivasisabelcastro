const search = document.querySelector('#search');
const cards = [...document.querySelectorAll('.elective-card')];
const emptyState = document.querySelector('#emptyState');

const normalize = (text) => text
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .toLowerCase()
  .trim();

search.addEventListener('input', () => {
  const term = normalize(search.value);
  let visible = 0;
  cards.forEach(card => {
    const matches = normalize(card.dataset.search).includes(term);
    card.hidden = !matches;
    if (matches) visible++;
  });
  emptyState.hidden = visible !== 0;
});

const modal = document.querySelector('#posterModal');
const modalImage = document.querySelector('#modalImage');
const modalTitle = document.querySelector('#modalTitle');
const closeModal = document.querySelector('#closeModal');

function openPoster(image, title) {
  modalImage.src = image;
  modalImage.alt = `Cartaz da eletiva ${title}`;
  modalTitle.textContent = title;
  modal.showModal();
}

document.querySelectorAll('.poster, .open-poster').forEach(el => {
  el.addEventListener('click', () => openPoster(el.dataset.image, el.dataset.title));
});

closeModal.addEventListener('click', () => modal.close());
modal.addEventListener('click', (event) => {
  const rect = modal.getBoundingClientRect();
  const outside = event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
  if (outside) modal.close();
});
