const cards = document.querySelectorAll('.card');
const radios = document.querySelectorAll('input[name="unit"]');

radios.forEach(radio => {
  radio.addEventListener('change', () => {
    const selectedId = radio.value;

    cards.forEach(card => {
      if (card.dataset.id === selectedId) {
        card.classList.add('active');
      } else {
        card.classList.remove('active');
      }
    });
  });
});


document.querySelectorAll('.card').forEach(card => {
  if (card.querySelector('input[type="radio"]').checked) {
    card.classList.add('active');
  }
});
