const bikes = [
  { name: 'Classic 350', price: 1200, color: '#a65435' },
  { name: 'Duke 200', price: 1000, color: '#f47722' },
  { name: 'MT15', price: 800, color: '#3977c5' }
];

const photos = ['bike0.svg', 'bike1.svg', 'bike2.svg'];

const bike = document.querySelector('#bike');
const days = document.querySelector('#days');
const date = document.querySelector('#date');
const form = document.querySelector('#form');
const summary = document.querySelector('#summary');
const total = document.querySelector('#total');

const now = new Date();
const today = [
  now.getFullYear(),
  String(now.getMonth() + 1).padStart(2, '0'),
  String(now.getDate()).padStart(2, '0')
].join('-');

date.min = today;
date.value = today;

bikes.forEach((b, i) => {
  document.querySelector('#cards').insertAdjacentHTML('beforeend', `
    <article class="card">
      <img src="${photos[i]}" alt="${b.name}" loading="lazy">
      <div>
        <h3>${b.name}</h3>
        <p class="price">₹${b.price} / day</p>
        <button class="btn" data-bike="${i}">Select bike</button>
      </div>
    </article>
  `);

  document.querySelector('#rows').insertAdjacentHTML(
    'beforeend',
    `<tr><td>${b.name}</td><td>₹${b.price}</td></tr>`
  );

  bike.add(new Option(b.name, i));
});

function update() {
  const n = Number(days.value);
  const valid = n >= 1 && n <= 30 && Number.isInteger(n);

  total.textContent = valid
    ? `Total: ₹${(bikes[Number(bike.value)].price * n).toLocaleString('en-IN')}`
    : 'Enter 1–30 days';

  summary.textContent = '';
}

document.querySelectorAll('[data-bike]').forEach(btn => {
  btn.addEventListener('click', () => {
    bike.value = btn.dataset.bike;
    update();
    document.querySelector('#booking').scrollIntoView();
  });
});

bike.addEventListener('change', update);
days.addEventListener('input', update);
form.addEventListener('input', () => {
  summary.textContent = '';
});

form.addEventListener('submit', e => {
  e.preventDefault();
  const n = Number(days.value);
  if (!Number.isInteger(n) || n < 1 || n > 30) {
    update();
    return;
  }

  summary.textContent =
    `Booking summary\n${document.querySelector('#name').value} · ${bikes[Number(bike.value)].name}\n` +
    `Start: ${date.value} · ${days.value} day(s)\n` +
    `${total.textContent}\nDemo only — not confirmed.`;
});

update();
