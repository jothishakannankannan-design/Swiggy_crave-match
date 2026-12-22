
let selectedMood = "";

const foodItems = [
    {
        name: "Chicken Biryani",
        mood: "Spicy",
        price: 180,
        time: 25,
        emoji: "🍛",
        image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=700",
        description: "A delicious and flavourful meal."
    },
    {
        name: "Paneer Tikka",
        mood: "Spicy",
        price: 150,
        time: 20,
        emoji: "🥘",
        image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=700",
        description: "Spicy and protein-rich paneer."
    },
    {
        name: "Chocolate Cake",
        mood: "Sweet",
        price: 90,
        time: 15,
        emoji: "🍰",
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=700",
        description: "A sweet treat for your cravings."
    },
    {
        name: "Gulab Jamun",
        mood: "Sweet",
        price: 70,
        time: 10,
        emoji: "🍮",
        image: "https://images.unsplash.com/photo-1666190092159-1c3b6e2e5b3d?w=700",
        description: "A delicious traditional dessert."
    },
    {
        name: "Fruit Salad",
        mood: "Healthy",
        price: 80,
        time: 15,
        emoji: "🥗",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700",
        description: "Fresh fruits for a healthy choice."
    },
    {
        name: "Veg Sandwich",
        mood: "Healthy",
        price: 100,
        time: 20,
        emoji: "🥪",
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=700",
        description: "A light and nutritious meal."
    },
    {
        name: "Veg Pizza",
        mood: "Comfort",
        price: 220,
        time: 30,
        emoji: "🍕",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=700",
        description: "A comforting cheesy favourite."
    },
    {
        name: "Masala Dosa",
        mood: "Comfort",
        price: 90,
        time: 15,
        emoji: "🥞",
        image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=700",
        description: "A crispy South Indian favourite."
    }
];

function selectMood(mood) {
    selectedMood = mood;

    document.querySelectorAll(".mood-options button")
        .forEach(button => {
            const active = button.textContent.includes(mood);

            button.classList.toggle("selected-mood", active);
        });
}

function findFood() {
    const results = document.getElementById("results");

    const budget = Number(document.getElementById("budget").value);
    const time = Number(document.getElementById("time").value);

    if (!selectedMood) {
        results.innerHTML = `
            <div class="empty-result">
                <h3>🍽️ Choose your mood first!</h3>
                <p>Select your craving to discover matching meals.</p>
            </div>
        `;
        return;
    }

    let matchingFoods = foodItems.filter(food =>
        food.mood === selectedMood &&
        food.price <= budget &&
        food.time <= time
    );

    if (matchingFoods.length === 0) {
        results.innerHTML = `
            <div class="empty-result">
                <h2>😔 No exact match found</h2>
                <p>Try increasing your budget or preparation time.</p>
                <button onclick="changePreferences()">
                    Change Preferences
                </button>
            </div>
        `;
        return;
    }

    matchingFoods = matchingFoods.map(food => {
        const budgetFit = Math.round(
            (1 - food.price / budget) * 20
        );

        const timeFit = Math.round(
            (1 - food.time / time) * 20
        );

        const score = Math.min(
            100,
            60 + budgetFit + timeFit
        );

        return { ...food, score };
    }).sort((a, b) => b.score - a.score);

    let output = `
        <div class="results-heading">
            <span class="results-tag">PERSONALIZED FOR YOU</span>
            <h2>✨ Your perfect food matches!</h2>
            <p>We found ${matchingFoods.length} meals based on your preferences.</p>
        </div>

        <div class="recommendation-grid">
    `;

    matchingFoods.forEach((food, index) => {
        output += `
            <article class="premium-food-card">

                <div class="food-image-container">
                    <img
                        src="${food.image}"
                        alt="${food.name}"
                        class="food-image"
                        onerror="this.style.display='none'"
                    >

                    <span class="match-badge">
                        ${food.score}% preference fit
                    </span>
                </div>

                <div class="food-information">

                    <span class="food-category">
                        ${food.emoji} ${food.mood} choice
                    </span>

                    <h3>${food.name}</h3>

                    <p class="food-description">
                        ${food.description}
                    </p>

                    <div class="food-meta">
                        <span>💰 ₹${food.price}</span>
                        <span>⏱️ ${food.time} min</span>
                    </div>

                    <div class="why-match">
                        <strong>Why we recommend it</strong>
                        <p>
                            Matches your ${food.mood.toLowerCase()}
                            craving and fits your selected budget
                            and time limit.
                        </p>
                    </div>

                    <button
                        class="details-btn"
                        onclick="showFoodDetails(${index})">
                        View Details →
                    </button>

                </div>
            </article>
        `;
    });

    output += `
        </div>

        <button class="change-btn" onclick="changePreferences()">
            ↻ Change My Preferences
        </button>

        <p class="prototype-note">
            Prototype recommendation scores are illustrative,
            not live Swiggy ratings or restaurant data.
        </p>
    `;

    results.innerHTML = output;

    window.currentFoods = matchingFoods;

    results.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

function showFoodDetails(index) {
    const food = window.currentFoods[index];

    if (!food) return;

    alert(
        "MEAL DETAILS\n\n" +
        "Food: " + food.name +
        "\nPrice: ₹" + food.price +
        "\nPreparation estimate: " + food.time + " minutes" +
        "\nPreference fit: " + food.score + "%"
    );
}

function changePreferences() {
    document.querySelector(".preferences").scrollIntoView({
        behavior: "smooth"
    });
}
