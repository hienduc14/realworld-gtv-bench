export function filterDrinks(drinks, category) {
  return category === 'Tất cả' ? drinks : drinks.filter((drink) => drink.category === category);
}
export function setupFilter(container, drinks, render) {
  const categories = ['Tất cả', ...new Set(drinks.map((drink) => drink.category))];
  function select(category) {
    for (const button of container.children) button.setAttribute('aria-pressed', String(button.textContent === category));
    render(filterDrinks(drinks, category));
  }
  for (const category of categories) {
    const button = document.createElement('button');
    button.textContent = category;
    button.type = 'button';
    button.addEventListener('click', () => select(category));
    container.append(button);
  }
  select('Tất cả');
}
