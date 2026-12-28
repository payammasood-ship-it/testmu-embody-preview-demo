import { MENU, totalCents, formatPrice, hasFreeDelivery } from '/cart.js';

const cart = [];
const byTestId = (id) => document.querySelector(`[data-testid="${id}"]`);

function render() {
  byTestId('cart-count').textContent = String(cart.length);
  byTestId('cart-total').textContent = formatPrice(totalCents(cart));
  byTestId('delivery').textContent = hasFreeDelivery(totalCents(cart)) ? 'Delivery: free' : 'Delivery: $4.00';
}

for (const item of MENU) {
  const row = document.createElement('li');
  row.textContent = `${item.name} · ${formatPrice(item.priceCents)}`;
  const button = document.createElement('button');
  button.textContent = `Add ${item.name}`;
  button.addEventListener('click', () => {
    cart.push(item.id);
    render();
  });
  row.appendChild(button);
  document.getElementById('menu').appendChild(row);
}

const build = await (await fetch('/version.json')).json();
byTestId('build').textContent =
  (build.pullRequest ? `Preview of pull request #${build.pullRequest}` : 'Production') +
  ` · commit ${build.commit.slice(0, 7)}`;
render();
