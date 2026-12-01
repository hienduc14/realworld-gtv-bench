export function toggleFavorite(ids, id) {
  return ids.includes(id) ? ids.filter((value) => value !== id) : [...ids, id];
}
export function setupFavorites() {
  let ids;
  try {
    const saved = JSON.parse(localStorage.getItem('bean-board-favorites') || '[]');
    ids = Array.isArray(saved) ? saved : [];
  } catch { ids = []; }
  return { attach(container, drink) {
    const button = document.createElement('button');
    button.type = 'button';
    const update = () => {
      const selected = ids.includes(drink.id);
      button.textContent = selected ? '♥' : '♡';
      button.setAttribute('aria-pressed', String(selected));
      button.setAttribute('aria-label', `Yêu thích ${drink.name}`);
    };
    button.addEventListener('click', () => {
      ids = toggleFavorite(ids, drink.id);
      try { localStorage.setItem('bean-board-favorites', JSON.stringify(ids)); } catch {}
      update();
    });
    update();
    container.append(button);
  } };
}
