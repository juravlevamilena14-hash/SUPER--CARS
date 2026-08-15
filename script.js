const cars = [
    {
        name: "Ferrari 488",
        year: 2023,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/2016_Ferrari_488_GT_-_Flickr_-_Alexandre_Pr%C3%A9vot_%282%29.jpg/1280px-2016_Ferrari_488_GT_-_Flickr_-_Alexandre_Pr%C3%A9vot_%282%29.jpg"
    },
    {
        name: "Lamborghini Huracán",
        year: 2023,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/66/Lamborghini_Huracan_EVO_IMG_2864.jpg/1280px-Lamborghini_Huracan_EVO_IMG_2864.jpg"
    },
    {
        name: "McLaren 720S",
        year: 2023,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/2018_McLaren_720S_V8_Automatic_4.0.jpg/1280px-2018_McLaren_720S_V8_Automatic_4.0.jpg"
    },
    {
        name: "Bugatti Chiron",
        year: 2022,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Bugatti_Chiron_1.jpg/1280px-Bugatti_Chiron_1.jpg"
    },
    {
        name: "Porsche 911 GT3 RS",
        year: 2024,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Porsche_911_GT3_RS_%2850298229486%29.jpg/1280px-Porsche_911_GT3_RS_%2850298229486%29.jpg"
    },
    {
        name: "Aston Martin Valkyrie",
        year: 2023,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/Aston_Martin_Valkyrie_-_Goodwood_Festival_of_Speed_2019.jpg/1280px-Aston_Martin_Valkyrie_-_Goodwood_Festival_of_Speed_2019.jpg"
    },
    {
        name: "Nissan GT-R",
        year: 2023,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Nissan_GT-R_R35_2020.jpg/1280px-Nissan_GT-R_R35_2020.jpg"
    },
    {
        name: "Toyota Supra",
        year: 2024,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/Toyota_GR_Supra_%28A90%29.jpg/1280px-Toyota_GR_Supra_%28A90%29.jpg"
    },
    {
        name: "Ford GT",
        year: 2022,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/2017_Ford_GT_%2834943620052%29.jpg/1280px-2017_Ford_GT_%2834943620052%29.jpg"
    },
    {
        name: "Chevrolet Corvette C8",
        year: 2024,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/2020_Chevrolet_Corvette_C8_Stingray.jpg/1280px-2020_Chevrolet_Corvette_C8_Stingray.jpg"
    },
    {
        name: "Mercedes-AMG GT",
        year: 2024,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/Mercedes-AMG_GT_C190.jpg/1280px-Mercedes-AMG_GT_C190.jpg"
    },
    {
        name: "BMW M4",
        year: 2024,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/2021_BMW_M4_Competition_Automatic_3.0.jpg/1280px-2021_BMW_M4_Competition_Automatic_3.0.jpg"
    },
    {
        name: "Audi R8",
        year: 2023,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1c/Audi_R8_V10_plus_%28II%29.jpg/1280px-Audi_R8_V10_plus_%28II%29.jpg"
    },
    {
        name: "Maserati MC20",
        year: 2023,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Maserati_MC20_IMG_4011.jpg/1280px-Maserati_MC20_IMG_4011.jpg"
    },
    {
        name: "Lotus Evija",
        year: 2023,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Lotus_Evija.jpg/1280px-Lotus_Evija.jpg"
    },
    {
        name: "Koenigsegg Jesko",
        year: 2024,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Koenigsegg_Jesko_1.jpg/1280px-Koenigsegg_Jesko_1.jpg"
    },
    {
        name: "Pagani Huayra",
        year: 2022,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Pagani_Huayra_%282019%29.jpg/1280px-Pagani_Huayra_%282019%29.jpg"
    },
    {
        name: "Ferrari SF90",
        year: 2024,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Ferrari_SF90_Stradale.jpg/1280px-Ferrari_SF90_Stradale.jpg"
    },
    {
        name: "Lamborghini Aventador",
        year: 2022,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Lamborghini_Aventador_LP700-4.jpg/1280px-Lamborghini_Aventador_LP700-4.jpg"
    },
    {
        name: "McLaren P1",
        year: 2021,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/McLaren_P1.jpg/1280px-McLaren_P1.jpg"
    },
    {
        name: "Bugatti Veyron",
        year: 2021,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Bugatti_Veyron_16.4_%285%29.jpg/1280px-Bugatti_Veyron_16.4_%285%29.jpg"
    },
    {
        name: "Ferrari LaFerrari",
        year: 2021,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2e/LaFerrari_in_Beverly_Hills.jpg/1280px-LaFerrari_in_Beverly_Hills.jpg"
    },
    {
        name: "Porsche 918 Spyder",
        year: 2021,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Porsche_918_Spyder.jpg/1280px-Porsche_918_Spyder.jpg"
    },
    {
        name: "Mercedes-AMG One",
        year: 2024,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Mercedes-AMG_One.jpg/1280px-Mercedes-AMG_One.jpg"
    },
    {
        name: "Lamborghini Revuelto",
        year: 2024,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/Lamborghini_Revuelto.jpg/1280px-Lamborghini_Revuelto.jpg"
    },
    {
        name: "Ferrari 296 GTB",
        year: 2024,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3d/Ferrari_296_GTB.jpg/1280px-Ferrari_296_GTB.jpg"
    },
    {
        name: "McLaren 750S",
        year: 2024,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0c/McLaren_750S.jpg/1280px-McLaren_750S.jpg"
    },
    {
        name: "Aston Martin DBS",
        year: 2023,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/19/Aston_Martin_DBS_Superleggera.jpg/1280px-Aston_Martin_DBS_Superleggera.jpg"
    },
    {
        name: "Dodge Viper",
        year: 2020,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Dodge_Viper_SRT-10.jpg/1280px-Dodge_Viper_SRT-10.jpg"
    },
    {
        name: "Ford Mustang GT",
        year: 2024,
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1c/2015_Ford_Mustang_GT.jpg/1280px-2015_Ford_Mustang_GT.jpg"
    }
];

const container = document.getElementById("carsContainer");

function createCar(car) {

    const card = document.createElement("article");

    card.className = "car-card";

    card.innerHTML = `
        <img
            class="car-image"
            src="${car.image}"
            alt="${car.name}"
            loading="lazy"
        >

        <div class="car-info">

            <div class="car-name">
                ${car.name}
            </div>

            <div class="car-year">
                ${car.year}
            </div>

            <div class="rating-title">
                Твоя оценка
            </div>

            <div class="rating-buttons">

                ${Array.from(
                    { length: 10 },
                    (_, index) => {

                        const rating = index + 1;

                        return `
                            <button
                                class="rating-btn"
                                type="button"
                                data-rating="${rating}">
                                ${rating}
                            </button>
                        `;
                    }
                ).join("")}

            </div>

            <div class="user-rating">
                Оценка не выбрана
            </div>

        </div>
    `;

    const buttons = card.querySelectorAll(".rating-btn");
    const result = card.querySelector(".user-rating");

    buttons.forEach(button => {

        button.addEventListener("click", () => {

            buttons.forEach(item => {
                item.classList.remove("active");
            });

            button.classList.add("active");

            const rating = button.dataset.rating;

            result.textContent =
                `Твоя оценка: ${rating}/10`;
        });

    });

    container.appendChild(card);
}

cars.forEach(createCar);