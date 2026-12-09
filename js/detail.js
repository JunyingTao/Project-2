
// ========================================
// 1. LOAD RECIPE DETAILS
// ========================================

function initializeRecipeDetail() {

    const detailContent =
        document.getElementById("detail-content");

    const detailError =
        document.getElementById("detail-error");

    if (!detailContent) {
        return;
    }

    // Read the recipe ID from the URL.

    const params =
        new URLSearchParams(window.location.search);

    const recipeId =
        Number(params.get("id") || 1);

    // Find the selected recipe.

    const recipe =
        recipes.find(item => item.id === recipeId);

    // Handle an invalid recipe ID.

    if (!recipe) {

        detailError.hidden = false;

        return;
    }

    // Update the browser title.

    document.title =
        `${recipe.title} | Recipe Book`;

    // Recipe title.

    document.getElementById("detail-title").textContent =
        recipe.title;

    // Recipe description.

    document.getElementById("detail-description").textContent =
        recipe.description;

    // Recipe image.

    const image =
        document.getElementById("detail-image");

    image.src = recipe.image;

    image.alt = recipe.title;

    // Recipe information.

    const information = [
        `${recipe.time} min`,
        recipe.difficulty,
        recipe.category,
        `${recipe.servings} servings`
    ];

    const informationList =
        document.getElementById("detail-information");

    informationList.replaceChildren();

    information.forEach(item => {

        const li =
            document.createElement("li");

        li.textContent = item;

        informationList.appendChild(li);
    });

    // Ingredients.

    const ingredientsList =
        document.getElementById("detail-ingredients");

    ingredientsList.replaceChildren();

    recipe.ingredients.forEach(ingredient => {

        const li =
            document.createElement("li");

        li.textContent = ingredient;

        ingredientsList.appendChild(li);
    });

    // Overview.

    document.getElementById("detail-overview").textContent =
        recipe.overview;

    // Additional content.

    document.getElementById("detail-read-more").textContent =
        recipe.readMore;

    // FAQ.

    const faqList =
        document.getElementById("detail-faq-list");

    faqList.replaceChildren();

    recipe.faq.forEach(item => {

        const details =
            document.createElement("details");

        details.className = "faq-item";

        details.name = "recipe-faq";

        const question =
            document.createElement("summary");

        question.textContent =
            item.question;

        const answer =
            document.createElement("p");

        answer.textContent =
            item.answer;

        details.appendChild(question);

        details.appendChild(answer);

        faqList.appendChild(details);
    });

    // Keep only one FAQ item open at a time.

    const faqItems =
        faqList.querySelectorAll(".faq-item");

    faqItems.forEach(item => {

        item.addEventListener("toggle", () => {

            if (item.open) {

                faqItems.forEach(otherItem => {

                    if (otherItem !== item) {

                        otherItem.open = false;
                    }
                });
            }
        });
    });

    // Display the completed recipe page.

    detailContent.hidden = false;
}


// ========================================
// 2. READ MORE / SHOW LESS
// ========================================

function initializeReadMore() {

    const button =
        document.getElementById("read-more-button");

    const extraContent =
        document.getElementById("detail-read-more");

    if (!button || !extraContent) {
        return;
    }

    button.addEventListener("click", () => {

        const isExpanded =
            button.getAttribute("aria-expanded") === "true";

        if (isExpanded) {

            extraContent.hidden = true;

            button.textContent = "Read More";

            button.setAttribute(
                "aria-expanded",
                "false"
            );

        } else {

            extraContent.hidden = false;

            button.textContent = "Show Less";

            button.setAttribute(
                "aria-expanded",
                "true"
            );
        }
    });
}


// ========================================
// 3. DARK MODE
// ========================================

function initializeDetailTheme() {

    const themeToggle =
        document.getElementById("dark-mode-toggle");

    if (!themeToggle) {
        return;
    }

    // Apply the selected theme.

    function applyTheme(isDark) {

        document.documentElement.setAttribute(
            "data-bs-theme",
            isDark ? "dark" : "light"
        );

        document.body.classList.toggle(
            "dark-mode",
            isDark
        );

        themeToggle.checked = isDark;
    }

    // Load the saved theme.

    let savedTheme = "light";

    try {

        savedTheme =
            localStorage.getItem("theme") || "light";

    } catch (error) {

        console.warn("Theme storage is unavailable.");
    }

    applyTheme(savedTheme === "dark");

    // Change the theme.

    themeToggle.addEventListener("change", () => {

        const isDark =
            themeToggle.checked;

        applyTheme(isDark);

        try {

            localStorage.setItem(
                "theme",
                isDark ? "dark" : "light"
            );

        } catch (error) {

            console.warn("Unable to save the theme.");
        }
    });
}


// ========================================
// 4. SAVED COUNTER
// ========================================

function initializeDetailSavedCounter() {

    const savedCount =
        document.getElementById("saved-count");

    const savedButton =
        document.getElementById("saved-filter");

    function updateSavedCount() {

        let savedRecipes = [];

        try {

            const storedRecipes =
                JSON.parse(
                    localStorage.getItem("savedRecipes") || "[]"
                );

            if (Array.isArray(storedRecipes)) {

                savedRecipes = storedRecipes;
            }

        } catch (error) {

            console.warn("Unable to load saved recipes.");
        }

        if (savedCount) {

            savedCount.textContent =
                savedRecipes.length;
        }
    }

    // Display the current saved count.

    updateSavedCount();

    // Open saved recipes on the homepage.

    if (savedButton) {

        savedButton.addEventListener("click", () => {

            window.location.href =
                "index.html?saved=true#recipes";
        });
    }

    // Update when local storage changes.

    window.addEventListener("storage", event => {

        if (
            event.key === "savedRecipes" ||
            event.key === null
        ) {

            updateSavedCount();
        }
    });

    window.addEventListener(
        "pageshow",
        updateSavedCount
    );
}


// ========================================
// 5. MOBILE NAVIGATION
// ========================================

function initializeDetailMenu() {

    const menu =
        document.getElementById("detail-mobile-menu");

    const openButton =
        document.getElementById("detail-menu-open");

    const closeButton =
        document.getElementById("detail-menu-close");

    if (!menu || !openButton || !closeButton) {
        return;
    }

    // Open mobile menu.

    openButton.addEventListener("click", () => {

        if (!menu.open) {

            menu.showModal();
        }

        openButton.setAttribute(
            "aria-expanded",
            "true"
        );
    });

    // Close mobile menu.

    closeButton.addEventListener("click", () => {

        menu.close();
    });

    // Restore focus when the menu closes.

    menu.addEventListener("close", () => {

        openButton.setAttribute(
            "aria-expanded",
            "false"
        );

        openButton.focus();
    });

    // Close when clicking outside the menu.

    menu.addEventListener("click", event => {

        if (event.target !== menu) {
            return;
        }

        const bounds =
            menu.getBoundingClientRect();

        const outside =
            event.clientX < bounds.left ||
            event.clientX > bounds.right ||
            event.clientY < bounds.top ||
            event.clientY > bounds.bottom;

        if (outside) {

            menu.close();
        }
    });

    // Close the mobile menu on desktop.

    window.addEventListener("resize", () => {

        if (window.innerWidth >= 768 && menu.open) {

            menu.close();
        }
    });
}


// ========================================
// 6. INITIALIZE ALL FEATURES
// ========================================

document.addEventListener("DOMContentLoaded", () => {

    initializeDetailTheme();

    initializeDetailSavedCounter();

    initializeRecipeDetail();

    initializeReadMore();

    initializeDetailMenu();
});
