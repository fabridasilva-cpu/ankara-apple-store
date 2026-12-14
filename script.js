document.querySelector('#year').textContent = new Date().getFullYear();
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-header nav');
toggle.addEventListener('click', () => {
  const isOpen = toggle.getAttribute('aria-expanded') === 'true';
  toggle.setAttribute('aria-expanded', String(!isOpen));
  toggle.setAttribute('aria-label', isOpen ? 'Abrir menú' : 'Cerrar menú');
  nav.classList.toggle('open', !isOpen);
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-label', 'Abrir menú');
}));



// Renderizado del inventario publicado en products.js.
const inventoryGrid = document.querySelector('#inventory-grid');
if (inventoryGrid && Array.isArray(window.ANKARA_PRODUCTS)) {
  window.ANKARA_PRODUCTS.filter(product => product.status !== 'Vendido').forEach((product, index) => {
    const card = document.createElement('article');
    card.className = 'inventory-card';
    const visual = document.createElement('div');
    visual.className = 'inventory-visual inventory-visual-' + (index + 1);
    const number = document.createElement('span');
    number.className = 'inventory-number';
    number.textContent = String(index + 1).padStart(2, '0');
    const placeholder = document.createElement('span');
    placeholder.className = 'inventory-placeholder';
    placeholder.textContent = product.color;
    const status = document.createElement('span');
    status.className = 'inventory-status';
    status.textContent = product.status;
    visual.append(number, placeholder, status);
    const details = document.createElement('div');
    details.className = 'inventory-details';
    const heading = document.createElement('div');
    heading.className = 'inventory-heading';
    const title = document.createElement('h3');
    title.textContent = product.model;
    const price = document.createElement('strong');
    price.textContent = product.price;
    heading.append(title, price);
    const specs = document.createElement('p');
    specs.className = 'inventory-specs';
    specs.textContent = [product.color, product.storage, product.condition].filter(Boolean).join(' · ');
    const battery = document.createElement('p');
    battery.className = 'inventory-battery';
    battery.textContent = 'Batería: ' + product.battery + (product.batteryNote ? ' · ' + product.batteryNote : '');
    const contact = document.createElement('a');
    contact.className = 'button button-dark inventory-contact';
    contact.href = 'https://wa.me/543775409164?text=' + encodeURIComponent(product.whatsapp);
    contact.target = '_blank';
    contact.rel = 'noopener noreferrer';
    contact.textContent = 'Consultar por este equipo ↗';
    details.append(heading, specs, battery, contact);
    card.append(visual, details);
    inventoryGrid.append(card);
  });
}
