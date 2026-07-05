var recipeArr = [
  {
    name: "Thai Green Curry",
    desc: "Vibrant and aromatic curry with vegetables and coconut milk",
    prop1: "Intermediate",
    prop2: "Asian",
    imageName: "Thai-Green-Curry.avif",
    rate: 4.7,
    reviews: 312,
    prepTime: 15,
    cookTime: 25,
    servings: 4,
    ingredients: [
      "2 tablespoons green curry paste",
      "400ml coconut milk",
      "300g chicken breast, sliced",
      "1 red bell pepper, sliced",
      "100g green beans",
      "1 eggplant, cubed",
      "2 tablespoons fish sauce",
      "1 tablespoon palm sugar",
      "Fresh Thai basil leaves",
    ],
    instructions: [
      "Heat a large pot or wok over medium heat. Add curry paste and cook for 1 minute until fragrant.",
      "Add half the coconut milk and stir to combine with the curry paste.",
      "Add sliced chicken and cook until no longer pink, about 5 minutes.",
      "Add remaining coconut milk, vegetables, fish sauce, and palm sugar.",
      "Simmer for 15-20 minutes until vegetables are tender and sauce has thickened.",
      "Stir in fresh Thai basil leaves. Serve hot with jasmine rice.",
    ],
    nutrition: {
      calories: 420,
      protein: 26,
      carbohydrates: 22,
      fat: 26,
      fiber: 5,
      sodium: 890,
    },
    tips: [
      "Adjust spice level by using more or less curry paste",
      "Add vegetables in stages based on cooking time needed",
      "Fresh Thai basil is essential for authentic flavor",
      "Use full-fat coconut milk for richest, creamiest sauce",
    ],
  },
  {
    name: "Classic Margherita Pizza",
    desc: "Traditional Italian pizza with fresh mozzarella and basil",
    prop1: "Easy",
    prop2: "Italian",
    imageName: "Margherita-Pizza.avif",
    rate: 4.9,
    reviews: 540,
    prepTime: 20,
    cookTime: 15,
    servings: 4,
    ingredients: [
      "Pizza dough",
      "200g mozzarella cheese",
      "1/2 cup tomato sauce",
      "Fresh basil leaves",
      "2 tablespoons olive oil",
      "Salt",
      "Black pepper",
    ],
    instructions: [
      "Preheat oven to 250°C.",
      "Roll out the pizza dough.",
      "Spread tomato sauce evenly.",
      "Top with mozzarella slices.",
      "Bake for 12-15 minutes.",
      "Add basil leaves and drizzle olive oil before serving.",
    ],
    nutrition: {
      calories: 390,
      protein: 18,
      carbohydrates: 42,
      fat: 16,
      fiber: 3,
      sodium: 620,
    },
    tips: [
      "Use fresh mozzarella.",
      "Don't overload toppings.",
      "Bake on a pizza stone if possible.",
    ],
  },

  {
    name: "Beef Tacos",
    desc: "Mexican tacos filled with seasoned beef and fresh toppings",
    prop1: "Easy",
    prop2: "Mexican",
    imageName: "Beef-Tacos.avif",
    rate: 4.8,
    reviews: 421,
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    ingredients: [
      "500g ground beef",
      "8 taco shells",
      "1 onion",
      "1 tomato",
      "Lettuce",
      "Cheddar cheese",
      "Taco seasoning",
    ],
    instructions: [
      "Cook beef with onion.",
      "Add taco seasoning.",
      "Fill taco shells with beef.",
      "Top with lettuce, tomato and cheese.",
    ],
    nutrition: {
      calories: 480,
      protein: 28,
      carbohydrates: 32,
      fat: 24,
      fiber: 5,
      sodium: 740,
    },
    tips: [
      "Warm taco shells before serving.",
      "Add sour cream for extra flavor.",
    ],
  },

  {
    name: "Chicken Alfredo Pasta",
    desc: "Creamy pasta with grilled chicken and parmesan cheese",
    prop1: "Intermediate",
    prop2: "Italian",
    imageName: "Chicken-Alfredo.jpg",
    rate: 4.8,
    reviews: 367,
    prepTime: 15,
    cookTime: 30,
    servings: 4,
    ingredients: [
      "300g fettuccine",
      "2 chicken breasts",
      "1 cup heavy cream",
      "1 cup parmesan cheese",
      "2 garlic cloves",
      "Butter",
    ],
    instructions: [
      "Cook pasta.",
      "Grill chicken.",
      "Prepare Alfredo sauce.",
      "Mix everything together.",
    ],
    nutrition: {
      calories: 620,
      protein: 36,
      carbohydrates: 45,
      fat: 32,
      fiber: 2,
      sodium: 810,
    },
    tips: ["Fresh parmesan melts better.", "Reserve pasta water for sauce."],
  },

  {
    name: "Sushi Rolls",
    desc: "Fresh homemade sushi rolls with salmon and cucumber",
    prop1: "Hard",
    prop2: "Japanese",
    imageName: "Sushi-Rolls.jpg",
    rate: 4.9,
    reviews: 298,
    prepTime: 40,
    cookTime: 20,
    servings: 4,
    ingredients: [
      "Sushi rice",
      "Nori sheets",
      "Fresh salmon",
      "Cucumber",
      "Avocado",
      "Soy sauce",
    ],
    instructions: [
      "Cook sushi rice.",
      "Spread rice on nori.",
      "Add fillings.",
      "Roll tightly.",
      "Slice and serve.",
    ],
    nutrition: {
      calories: 340,
      protein: 20,
      carbohydrates: 38,
      fat: 10,
      fiber: 4,
      sodium: 640,
    },
    tips: ["Wet your hands when handling rice.", "Use a sharp knife."],
  },

  {
    name: "BBQ Pulled Pork",
    desc: "Slow-cooked tender pork in smoky barbecue sauce",
    prop1: "Easy",
    prop2: "American",
    imageName: "BBQ-Pulled-Pork.avif",
    rate: 4.7,
    reviews: 412,
    prepTime: 15,
    cookTime: 240,
    servings: 4,
    ingredients: [
      "1kg pork shoulder",
      "1 cup BBQ sauce",
      "1/2 cup apple cider vinegar",
      "2 tbsp brown sugar",
      "1 tbsp paprika",
      "Burger buns",
      "Coleslaw",
    ],
    instructions: [
      "Season pork.",
      "Slow cook for 4 hours.",
      "Shred meat.",
      "Mix with BBQ sauce.",
      "Serve on buns.",
    ],
    nutrition: {
      calories: 650,
      protein: 42,
      carbohydrates: 28,
      fat: 38,
      fiber: 2,
      sodium: 920,
    },
    tips: ["Cook low and slow.", "Let meat rest before shredding."],
  },

  {
    name: "Butter Chicken",
    desc: "Creamy Indian curry with tender chicken pieces",
    prop1: "Intermediate",
    prop2: "Indian",
    imageName: "Butter-Chicken.jpg",
    rate: 4.9,
    reviews: 620,
    prepTime: 20,
    cookTime: 40,
    servings: 4,
    ingredients: [
      "500g chicken",
      "Tomato puree",
      "Heavy cream",
      "Butter",
      "Garam masala",
      "Garlic",
      "Ginger",
    ],
    instructions: [
      "Marinate chicken.",
      "Cook chicken.",
      "Prepare butter sauce.",
      "Combine and simmer.",
    ],
    nutrition: {
      calories: 560,
      protein: 35,
      carbohydrates: 18,
      fat: 38,
      fiber: 3,
      sodium: 790,
    },
    tips: ["Marinate overnight.", "Serve with naan."],
  },

  {
    name: "Pad Thai",
    desc: "Famous Thai stir-fried rice noodles",
    prop1: "Intermediate",
    prop2: "Thai",
    imageName: "Pad-Thai.jpg",
    rate: 4.8,
    reviews: 351,
    prepTime: 20,
    cookTime: 15,
    servings: 4,
    ingredients: [
      "Rice noodles",
      "Shrimp",
      "Eggs",
      "Bean sprouts",
      "Peanuts",
      "Pad Thai sauce",
    ],
    instructions: [
      "Soak noodles.",
      "Cook shrimp.",
      "Add eggs.",
      "Stir fry noodles.",
      "Top with peanuts.",
    ],
    nutrition: {
      calories: 490,
      protein: 24,
      carbohydrates: 52,
      fat: 18,
      fiber: 4,
      sodium: 850,
    },
    tips: ["Don't overcook noodles."],
  },

  {
    name: "Greek Salad",
    desc: "Fresh Mediterranean salad with feta cheese",
    prop1: "Easy",
    prop2: "Greek",
    imageName: "Greek-Salad.jpg",
    rate: 4.6,
    reviews: 270,
    prepTime: 10,
    cookTime: 0,
    servings: 2,
    ingredients: [
      "Tomatoes",
      "Cucumber",
      "Red onion",
      "Feta cheese",
      "Olives",
      "Olive oil",
    ],
    instructions: [
      "Chop vegetables.",
      "Add feta and olives.",
      "Drizzle olive oil.",
      "Serve chilled.",
    ],
    nutrition: {
      calories: 220,
      protein: 8,
      carbohydrates: 10,
      fat: 17,
      fiber: 3,
      sodium: 520,
    },
    tips: ["Use extra virgin olive oil."],
  },

  {
    name: "Chocolate Brownies",
    desc: "Rich fudgy chocolate brownies",
    prop1: "Easy",
    prop2: "Dessert",
    imageName: "Chocolate-Brownies.jpg",
    rate: 4.9,
    reviews: 703,
    prepTime: 15,
    cookTime: 30,
    servings: 9,
    ingredients: [
      "Dark chocolate",
      "Butter",
      "Sugar",
      "Eggs",
      "Flour",
      "Cocoa powder",
    ],
    instructions: [
      "Melt butter and chocolate.",
      "Mix ingredients.",
      "Bake for 30 minutes.",
      "Cool before cutting.",
    ],
    nutrition: {
      calories: 310,
      protein: 4,
      carbohydrates: 35,
      fat: 17,
      fiber: 2,
      sodium: 180,
    },
    tips: ["Don't overbake."],
  },

  {
    name: "Caesar Salad",
    desc: "Crisp romaine lettuce with creamy Caesar dressing",
    prop1: "Easy",
    prop2: "Mediterranean",
    imageName: "Caesar-Salad.avif",
    rate: 4.7,
    reviews: 455,
    prepTime: 15,
    cookTime: 10,
    servings: 2,
    ingredients: [
      "Romaine lettuce",
      "Croutons",
      "Parmesan cheese",
      "Caesar dressing",
      "Grilled chicken",
    ],
    instructions: [
      "Chop lettuce.",
      "Grill chicken.",
      "Mix with dressing.",
      "Top with parmesan and croutons.",
    ],
    nutrition: {
        calories: 360,
        protein: 25,
        carbohydrates: 12,
        fat: 22,
        fiber: 3,
        sodium: 690,
    },
    tips: ["Serve immediately after mixing."],
},
];
var recipeImage = document.getElementById("recipeImage");
var recipeRate = document.getElementById("recipeRate");
var recipeReviews = document.getElementById("recipeReviews");
var prepTimeEl = document.getElementById("prepTime");
var cookTimeEl = document.getElementById("cookTime");
var servingsEl = document.getElementById("servingsCount");
var badge1 = document.getElementById("badge1");
var badge2 = document.getElementById("badge2");
var recipeTitle = document.getElementById("recipeTitle");
var recipeDesc = document.getElementById("recipeDesc");
var timeAlert = document.getElementById("timeAlert");
var ingredientsList = document.getElementById("ingredientsList");
var instructionsList = document.getElementById("instructionsList");
var tipsList = document.getElementById("tipsList");
var caloriesValue = document.getElementById("caloriesValue");
var proteinValue = document.getElementById("proteinValue");
var carbsValue = document.getElementById("carbsValue");
var fatValue = document.getElementById("fatValue");
var fiberValue = document.getElementById("fiberValue");
var sodiumValue = document.getElementById("sodiumValue");
var refreshBtn = document.getElementById("refreshBtn");

let lastIndex = -1;

function getRandomIndex() {
  var randomIndex;

  do {
    randomIndex = Math.floor(Math.random() * recipeArr.length);
  } while (randomIndex === lastIndex);

  lastIndex = randomIndex;
  return randomIndex;
}

// دي optional، لو مش عندك badge-warning و badge-danger في الـ css ضيفهم أو امسح السطر ده
function getDifficultyClass(difficulty) {
  if (difficulty === "Easy") return "badge-green";
  if (difficulty === "Intermediate") return "badge-warning";
  return "badge-danger";
}

function renderRecipe(recipe) {
  recipeImage.src = `images/${recipe.imageName}`;
  recipeImage.alt = recipe.name;

  recipeRate.textContent = recipe.rate;
  recipeReviews.textContent = `(${recipe.reviews} reviews)`;

  prepTimeEl.textContent = `${recipe.prepTime} min`;
  cookTimeEl.textContent = `${recipe.cookTime} min`;
  servingsEl.textContent = `${recipe.servings} people`;

  badge1.textContent = recipe.prop1;
  badge2.textContent = recipe.prop2;

  recipeTitle.textContent = recipe.name;
  recipeDesc.textContent = recipe.desc;

  var totalTime = recipe.prepTime + recipe.cookTime;
  timeAlert.style.display = totalTime > 45 ? "flex" : "none";

  ingredientsList.innerHTML = "";
  recipe.ingredients.forEach(function (item, index) {
    var li = document.createElement("li");
    li.className = "d-flex align-items-center gap-3";
    li.innerHTML = `
      <span class="rounded-circle bg-theme-orange text-white w-h-circle-24 fw-bold fonts-12">${index + 1}</span>
      <p class="m-0 fw-normal">${item}</p>
    `;
    ingredientsList.appendChild(li);
  });

  instructionsList.innerHTML = "";
  recipe.instructions.forEach(function (step, index) {
    var li = document.createElement("li");
    li.className = "d-flex align-items-center gap-3";
    li.innerHTML = `
      <span class="bg-theme-orange text-white instructions-list fw-bold fonts-20">${index + 1}</span>
      <p class="m-0 fw-normal">${step}</p>
    `;
    instructionsList.appendChild(li);
  });

  tipsList.innerHTML = "";
  recipe.tips.forEach(function (tip) {
    var div = document.createElement("div");
    div.className = "tip-card d-flex align-items-center gap-3";
    div.innerHTML = `
      <div class="tip-icon">
        <i class="fa-solid fa-check fonts-md-16 fonts-10"></i>
      </div>
      <p class="tip-text">${tip}</p>
    `;
    tipsList.appendChild(div);
  });

  caloriesValue.textContent = `${recipe.nutrition.calories} kcal`;
  proteinValue.textContent = `${recipe.nutrition.protein}g`;
  carbsValue.textContent = `${recipe.nutrition.carbohydrates}g`;
  fatValue.textContent = `${recipe.nutrition.fat}g`;
  fiberValue.textContent = `${recipe.nutrition.fiber}g`;
  sodiumValue.textContent = `${recipe.nutrition.sodium}g`;
}

function changeRecipe() {
  var newIndex = getRandomIndex();
  renderRecipe(recipeArr[newIndex]);
}

refreshBtn.addEventListener("click", changeRecipe);

// أول recipe تظهر لما الصفحة تفتح
changeRecipe();