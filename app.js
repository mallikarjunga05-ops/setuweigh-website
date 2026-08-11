(() => {
  const modal = document.getElementById('modal');
  const openButton = document.getElementById('generateChallan');
  const closeButton = document.getElementById('closeModal');

  const closeModal = () => modal?.classList.remove('show');

  openButton?.addEventListener('click', () => modal?.classList.add('show'));
  closeButton?.addEventListener('click', closeModal);
  modal?.addEventListener('click', event => {
    if (event.target === modal) closeModal();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeModal();
  });
})();
