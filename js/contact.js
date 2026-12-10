
// ========================================
// 1. CONTACT FORM
// ========================================

function initializeContactForm() {

    const form =
        document.getElementById("contact-form");

    const feedback =
        document.getElementById("contact-feedback");

    const nameInput =
        document.getElementById("contact-name");

    const emailInput =
        document.getElementById("contact-email");

    const messageInput =
        document.getElementById("contact-message");

    // Prevent whitespace-only input.
    if (!form || !feedback || !nameInput || !emailInput || !messageInput) {
        return;
    }
    function validateFields() {

        nameInput.setCustomValidity(
            nameInput.value.trim()
                ? ""
                : "Please enter your name."
        );

        messageInput.setCustomValidity(
            messageInput.value.trim()
                ? ""
                : "Please enter your message."
        );
    }

    form.addEventListener("input", () => {

        validateFields();

        feedback.textContent = "";

        feedback.classList.remove(
            "success",
            "error"
        );
    });

    // Form submission.

    form.addEventListener("submit", event => {

        event.preventDefault();

        validateFields();

        if (!form.checkValidity()) {

            form.reportValidity();

            return;
        }

        const name = nameInput.value.trim();

        // Display confirmation for the demo form.

        feedback.classList.remove("error");

        feedback.classList.add("success");

        feedback.textContent =
            `Thank you, ${name}! Your form has been completed successfully. This is a demo, so no message was sent.`;

        // Clear the form.

        form.reset();
    });
}


// ========================================
// 2. DARK MODE
// ========================================

function initializeContactTheme() {

    const themeToggle =
        document.getElementById("dark-mode-toggle");

    if (!themeToggle) {
        return;
    }

    function applyTheme(isDark) {

        document.body.classList.toggle(
            "dark-mode",
            isDark
        );

        document.documentElement.setAttribute(
            "data-bs-theme",
            isDark ? "dark" : "light"
        );

        themeToggle.checked = isDark;
    }

    // Load the previously selected theme.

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

        const isDark = themeToggle.checked;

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
// 3. SAVED RECIPES
// ========================================

function initializeContactSavedCounter() {

    const savedCount =
        document.getElementById("saved-count");

    const savedButton =
        document.getElementById("saved-filter");

    function updateSavedCount() {

        let savedRecipes = [];

        try {

            const storedRecipes = JSON.parse(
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

    // Display the current number of saved recipes.

    updateSavedCount();

    // Return to saved recipes on the homepage.

    if (savedButton) {

        savedButton.addEventListener("click", () => {

            window.location.href =
                "index.html?saved=true#recipes";
        });
    }

    // Update the counter when storage changes.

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
// 4. MOBILE NAVIGATION
// ========================================

function initializeContactMenu() {

    const menu =
        document.getElementById("contact-mobile-menu");

    const openButton =
        document.getElementById("contact-menu-open");

    const closeButton =
        document.getElementById("contact-menu-close");

    if (!menu || !openButton || !closeButton) {
        return;
    }

    // Open the menu.

    openButton.addEventListener("click", () => {

        if (!menu.open) {

            menu.showModal();
        }

        openButton.setAttribute(
            "aria-expanded",
            "true"
        );
    });

    // Close the menu.

    closeButton.addEventListener("click", () => {

        menu.close();
    });

    // Restore keyboard focus.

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

    // Close mobile navigation on desktop.

    window.addEventListener("resize", () => {

        if (window.innerWidth >= 768 && menu.open) {

            menu.close();
        }
    });
}


// ========================================
// 5. INITIALIZE ALL FEATURES
// ========================================

document.addEventListener("DOMContentLoaded", () => {

    initializeContactForm();

    initializeContactTheme();

    initializeContactSavedCounter();

    initializeContactMenu();
});
