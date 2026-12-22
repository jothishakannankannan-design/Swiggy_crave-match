
let selectedMood = "";

const foodItems = [
    {
        name: "Chicken Biryani",
        mood: "Spicy",
        price: 180,
        time: 25,
        emoji: "🍛",
        description: "A delicious and flavourful meal."
    },
    {
        name: "Paneer Tikka",
        mood: "Spicy",
        price: 150,
        time: 20,
        emoji: "🥘",
        description: "Spicy and protein-rich paneer."
    },
    {
        name: "Chocolate Cake",
        mood: "Sweet",
        price: 90,
        time: 15,
        emoji: "🍰",
        description: "A sweet treat for your cravings."
    },
    {
        name: "Gulab Jamun",
        mood: "Sweet",
        price: 70,
        time: 10,
        emoji: "🍮",
        description: "Soft and delicious traditional dessert."
    },
    {
        name: "Fruit Salad",
        mood: "Healthy",
        price: 80,
        time: 15,
        emoji: "🥗",
        description: "Fresh fruits for a healthy choice."
    },
    {
        name: "Veg Sandwich",
        mood: "Healthy",
        price: 100,
        time: 20,
        emoji: "🥪",
        description: "A light and nutritious meal."
    },
    {
        name: "Veg Pizza",
        mood: "Comfort",
        price: 220,
        time: 30,
        emoji: "🍕",
        description: "A comforting cheesy favourite."
    },
    {
        name: "Masala Dosa",
        mood: "Comfort",
        price: 90,
        time: 15,
        emoji: "🥞",
        description: "A crispy South Indian favourite."
    }
];

// Select customer mood
function selectMood(mood) {
    selectedMood = mood;

    const buttons = document.querySelectorAll(".mood-options button");

    buttons.forEach(button => {
        button.style.background = "#fff5eb";
        button.style.color = "#292929";
        button.style.borderColor = "#ffd6b0";
    });

    const selectedButton = [...buttons].find(button =>
        button.textContent.includes(mood)
    );

    if (selectedButton) {
        selectedButton.style.background = "#fc8019";
        selectedButton.style.color = "white";
        selectedButton.style.borderColor = "#fc8019";
    }
}

// Find matching food
function findFood() {

    const results = document.getElementById("results");
    const budget = Number(document.getElementById("budget").value);
    const time = Number(document.getElementById("time").value);

    if (selectedMood === "") {
        results.innerHTML =
            "<div class='food-card'><h3>⚠️ Please select your food mood first!</h3></div>";
        return;
    }

    const matchingFoods = foodItems.filter(food =>
        food.mood === selectedMood &&
        food.price <= budget &&
        food.time <= time
    );

    results.innerHTML = "";

    if (matchingFoods.length === 0) {
        results.innerHTML = `
            <div class="food-card">
                <h3>😔 No exact match found!</h3>
                <p>Try increasing your budget or delivery time.</p>
            </div>
        `;
        return;
    }

    let output = `
        <h2>✨ Your Perfect Food Matches</h2>
        <p>We found ${matchingFoods.length} meal(s) matching your preferences!</p>
    `;

    matchingFoods.forEach(food => {
        output += `
            <div class="food-card">
                <h3>${food.emoji} ${food.name}</h3>
                <p>${food.description}</p>
                <p><strong>Price:</strong> ₹${food.price}</p>
                <p><strong>Estimated preparation time:</strong> ${food.time} minutes</p>
                <p><strong>Mood:</strong> ${food.mood}</p>
                <button onclick="showFoodDetails('${food.name}')">
                    View Meal Details
                </button>
            </div>
        `;
    });

    results.innerHTML = output;
}

// Show meal details
function showFoodDetails(foodName) {
    alert(
        "You selected " + foodName +
        "! This is a prototype demonstration. Actual ordering is not connected."
    );
}
