
// =========================
// 1. Select HTML Elements
// =========================

const recipeGrid = document.getElementById("recipe-grid");
const searchInput = document.getElementById("recipe-search");
const filterButtons = document.querySelectorAll(".filter-button");
const savedCount = document.getElementById("saved-count");
const savedFilter = document.getElementById("saved-filter");
const darkModeToggle = document.getElementById("dark-mode-toggle");
const noResults = document.getElementById("no-results");
const recipeHeading = document.getElementById("recipe-heading");

let currentCategory = "All Recipes";
let showSavedOnly = false;

// Read saved recipes from localStorage

let savedRecipes = [];

try {
    const storedRecipes = JSON.parse(
        localStorage.getItem("savedRecipes") || "[]"
    );

    if (Array.isArray(storedRecipes)) {
        savedRecipes = storedRecipes;
    }
} catch (error) {
    savedRecipes = [];
}


// =========================
// 2. Generate Recipe Cards
// =========================

function renderRecipes(recipeList) {

    if (!recipeGrid) return;

    recipeGrid.innerHTML = "";

    recipeList.forEach(function(recipe) {

        const isSaved = savedRecipes.includes(recipe.id);

        const card = document.createElement("article");

        card.className = "recipe-card";

        card.innerHTML = `
            <img
                class="recipe-image"
                src="${recipe.image}"
                alt="${recipe.title}"
                loading="lazy"
            >

            <div class="card-content">

                <div class="card-title-row">

                    <h3 class="card-title">
                        ${recipe.title}
                    </h3>

                    <button
                        type="button"
                        class="save-button ${isSaved ? "saved" : ""}"
                        data-id="${recipe.id}"
                        aria-label="${isSaved ? "Remove saved" : "Save"} ${recipe.title}"
                        aria-pressed="${isSaved}"
                    >
                        ${isSaved ? "★" : "☆"}
                    </button>

                </div>

                <p class="recipe-meta">
                    ${recipe.time} min |
                    ${recipe.difficulty} |
                    ${recipe.category}
                </p>

                <p class="recipe-description">
                    ${recipe.description}
                </p>

                <a
                    class="details-button"
                    href="detail.html?id=${recipe.id}"
                    aria-label="View details for ${recipe.title}"
                >
                    View Details
                </a>

            </div>
        `;

        recipeGrid.appendChild(card);
    });

    if (noResults) {
        noResults.hidden = recipeList.length !== 0;
    }
}


// =========================
// 3. Search and Filter
// =========================

function filterRecipes() {

    if (!recipeGrid) return;

    const searchText = searchInput
        ? searchInput.value.toLowerCase().trim()
        : "";

    const filteredRecipes = recipes.filter(function(recipe) {

        const searchableText = `
            ${recipe.title}
            ${recipe.description}
            ${recipe.category}
            ${recipe.difficulty}
        `.toLowerCase();

        const matchesSearch = searchableText.includes(searchText);

        const matchesCategory =
            currentCategory === "All Recipes" ||
            recipe.category === currentCategory ||
            (
                currentCategory === "Quick & Easy" &&
                recipe.difficulty === "Easy" &&
                recipe.time <= 20
            ) ||
            (
                currentCategory === "Vegetarian" &&
                recipe.id === 8
            );

        const matchesSaved =
            !showSavedOnly ||
            savedRecipes.includes(recipe.id);

        return matchesSearch && matchesCategory && matchesSaved;
    });

    renderRecipes(filteredRecipes);
}

if (searchInput) {
    searchInput.addEventListener("input", filterRecipes);
}


// =========================
// 4. Category Buttons
// =========================

filterButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        filterButtons.forEach(function(item) {
            item.classList.remove("active");
            item.setAttribute("aria-pressed", "false");
        });

        button.classList.add("active");
        button.setAttribute("aria-pressed", "true");

        currentCategory = button.dataset.category;

        filterRecipes();
    });
});


// =========================
// 5. Save Recipe
// =========================

function updateSavedCount() {

    if (savedCount) {
        savedCount.textContent = savedRecipes.length;
    }

    localStorage.setItem(
        "savedRecipes",
        JSON.stringify(savedRecipes)
    );
}

if (recipeGrid) {

    recipeGrid.addEventListener("click", function(event) {

        const button = event.target.closest(".save-button");

        if (!button) return;

        const recipeId = Number(button.dataset.id);

        if (savedRecipes.includes(recipeId)) {

            savedRecipes = savedRecipes.filter(function(id) {
                return id !== recipeId;
            });

        } else {

            savedRecipes.push(recipeId);
        }

        updateSavedCount();

        filterRecipes();

        const updatedButton = recipeGrid.querySelector(
            `.save-button[data-id="${recipeId}"]`
        );

        if (updatedButton) {
            updatedButton.focus();
        } else if (savedFilter) {
            savedFilter.focus();
        }
    });
}


// =========================
// 6. View Saved Recipes
// =========================

if (savedFilter) {

    savedFilter.addEventListener("click", function() {

        if (!recipeGrid) {
            window.location.href = "index.html?saved=true#recipes";
            return;
        }

        showSavedOnly = !showSavedOnly;

        savedFilter.setAttribute(
            "aria-pressed",
            String(showSavedOnly)
        );

        if (recipeHeading) {
            recipeHeading.textContent = showSavedOnly
                ? "Saved Recipes"
                : "Featured Recipes";
        }

        filterRecipes();

        document.getElementById("recipes").scrollIntoView();
    });
}


// =========================
// 7. Dark Mode
// =========================

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {

    document.body.classList.add("dark-mode");

    if (darkModeToggle) {
        darkModeToggle.checked = true;
    }
}

if (darkModeToggle) {

    darkModeToggle.addEventListener("change", function() {

        document.body.classList.toggle(
            "dark-mode",
            darkModeToggle.checked
        );

        localStorage.setItem(
            "theme",
            darkModeToggle.checked ? "dark" : "light"
        );
    });
}


// =========================
// 8. Mobile Navigation
// =========================

const mobileRecipesLink =
    document.getElementById("mobile-recipes-link");

if (mobileRecipesLink) {

    mobileRecipesLink.addEventListener("click", function() {

        if (typeof bootstrap !== "undefined") {

            const menu = bootstrap.Offcanvas.getInstance(
                document.getElementById("mobileMenu")
            );

            if (menu) {
                menu.hide();
            }
        }
    });
}


// =========================
// 9. Initialize Website
// =========================

updateSavedCount();

if (recipeGrid) {

    const params = new URLSearchParams(window.location.search);

    if (params.get("saved") === "true") {

        showSavedOnly = true;

        savedFilter.setAttribute("aria-pressed", "true");

        recipeHeading.textContent = "Saved Recipes";
    }

    filterRecipes();
}
