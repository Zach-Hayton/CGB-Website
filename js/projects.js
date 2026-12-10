document.querySelectorAll('.client-tile').forEach((button) => {
  const dialog = document.getElementById(button.getAttribute('aria-controls'));

  button.addEventListener('click', () => dialog.showModal());

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });
});
