const viewer = document.querySelector('.viewer');
const artwork = viewer.querySelector('img');
const caption = document.querySelector('#viewer-caption');
let currentLink;

for (const link of document.querySelectorAll('.artwork')) {
  link.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (typeof viewer.showModal !== 'function') return;

    event.preventDefault();
    currentLink = link;
    artwork.src = link.href;
    artwork.alt = link.querySelector('img').alt;
    caption.textContent = link.closest('figure').querySelector('figcaption').textContent;
    viewer.showModal();
  });
}

viewer.querySelector('[data-close]').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', (event) => {
  if (event.target === viewer) viewer.close();
});
viewer.addEventListener('close', () => currentLink?.focus());
