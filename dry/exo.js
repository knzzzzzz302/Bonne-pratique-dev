const products = [
  { name: 'Clavier gaming', price: 79, inStock: true, onSale: false },
  { name: 'Souris sans fil', price: 49, inStock: true, onSale: true },
  { name: 'Écran 27"', price: 249, inStock: false, onSale: true },
  { name: 'Casque audio', price: 129, inStock: true, onSale: false }
];

const listEl = document.querySelector('#products-list');
const emptyStateEl = document.querySelector('#empty-state');

const createItem = p => {
  const li = document.createElement('li');
  li.className = 'product-card';
  li.innerHTML = `<h3>${p.name}</h3><p>Prix : ${p.price} €</p>`;
  return li;
};

function filterProducts(filterFn, emptyMessage) {
  const filtered = products.filter(filterFn);

  listEl.innerHTML = '';

  if (filtered.length === 0) {
    emptyStateEl.textContent = emptyMessage;
    emptyStateEl.style.display = 'block';
    return;
  }

  emptyStateEl.style.display = 'none';
  filtered.forEach(p => listEl.appendChild(createItem(p)));
}

const filters = {
  all: {
    fn: () => true,
    msg: 'Aucun produit à afficher.'
  },
  inStock: {
    fn: p => p.inStock,
    msg: 'Aucun produit en stock.'
  },
  onSale: {
    fn: p => p.onSale,
    msg: 'Aucun produit en promotion.'
  }
};

document.querySelectorAll('[data-filter]').forEach(btn => {
  btn.addEventListener('click', () => {
    const { fn, msg } = filters[btn.dataset.filter];
    filterProducts(fn, msg);
  });
});

filterProducts(filters.all.fn, filters.all.msg);
