const images = [
    "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1504215680853-026ed2a45def?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1494905998402-395d579af36f?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&w=1000&q=80",
    "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1000&q=80"
];

const container = document.getElementById("cars");

images.forEach((image) => {

    const card = document.createElement("div");
    card.className = "car";

    card.innerHTML = `
        <img src="${image}" alt="Supercar">

        <div class="rating">
            <p>Твоя оценка:</p>

            <div class="buttons">
                ${Array.from({length: 10}, (_, i) => `
                    <button data-rating="${i + 1}">
                        ${i + 1}
                    </button>
                `).join("")}
            </div>

            <div class="result">
                Оценка не выбрана
            </div>
        </div>
    `;

    const buttons = card.querySelectorAll("button");
    const result = card.querySelector(".result");

    buttons.forEach((button) => {

        button.addEventListener("click", () => {

            buttons.forEach((item) => {
                item.classList.remove("selected");
            });

            button.classList.add("selected");

            result.textContent =
                `Твоя оценка: ${button.dataset.rating}/10`;
        });

    });

    container.appendChild(card);
});