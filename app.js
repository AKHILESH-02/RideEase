const bikes = [
    { name: "Classic 350", price: 1200, image: "./images/IMg1.jpg" },
    { name: "Duke 200", price: 1000, image: "./images/img2.jpg" },
    { name: "MT15", price: 800, image: "./images/img3.jpg" }
];

const bike = document.querySelector("#bike");
const days = document.querySelector("#days");
const date = document.querySelector("#date");
const form = document.querySelector("#form");
const summary = document.querySelector("#summary");
const total = document.querySelector("#total");
const cards = document.querySelector("#cards");
const rows = document.querySelector("#rows");

const now = new Date();
const today = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0")
].join("-");

date.min = today;
date.value = today;

cards.innerHTML = "";
rows.innerHTML = "";
bike.innerHTML = "";

bikes.forEach((b, i) => {
    cards.insertAdjacentHTML(
        "beforeend",
        `<article class="card">
            <img src="${b.image}" alt="${b.name}">
            <div>
                <h3>${b.name}</h3>
                <p class="price">₹${b.price} / day</p>
                <button type="button" class="btn" data-bike="${i}">
                    Select bike
                </button>
            </div>
        </article>`
    );

    rows.insertAdjacentHTML(
        "beforeend",
        `<tr><td>${b.name}</td><td>₹${b.price}</td></tr>`
    );

    bike.add(new Option(b.name, String(i)));
});

function update() {
    const n = Number(days.value);
    const selected = bikes[Number(bike.value)];

    if (selected && Number.isInteger(n) && n >= 1 && n <= 30) {
        total.textContent =
            `Total: ₹${(selected.price * n).toLocaleString("en-IN")}`;
    } else {
        total.textContent = "Enter 1–30 days";
    }

    summary.textContent = "";
}

cards.querySelectorAll("[data-bike]").forEach(btn => {
    btn.addEventListener("click", () => {
        bike.value = btn.dataset.bike;
        update();
        document.querySelector("#booking").scrollIntoView({
            behavior: "smooth"
        });
    });
});

bike.addEventListener("change", update);
days.addEventListener("input", update);

form.addEventListener("input", () => {
    summary.textContent = "";
});

form.addEventListener("submit", e => {
    e.preventDefault();

    const selected = bikes[Number(bike.value)];
    const n = Number(days.value);

    if (!selected || !Number.isInteger(n) || n < 1 || n > 30) {
        return;
    }

    const name = document.querySelector("#name").value.trim();

    summary.textContent =
        `Booking summary: ${name} · ${selected.name} · ` +
        `Start: ${date.value} · ${n} day(s) · ` +
        `${total.textContent}. Demo only.`;
});

update();
