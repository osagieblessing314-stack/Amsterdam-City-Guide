
// ======================================
// AMSTERDAM CITY GUIDE
// JAVASCRIPT FUNCTIONALITY
// ======================================


// 1. SEARCH AND FILTER ATTRACTIONS

const searchInput = document.getElementById("search");
const categoryFilter = document.getElementById("category");
const attractionCards = document.querySelectorAll(".attraction-card");

function filterAttractions() {

    const searchText = searchInput
        ? searchInput.value.toLowerCase()
        : "";

    const selectedCategory = categoryFilter
        ? categoryFilter.value
        : "all";

    attractionCards.forEach(function(card) {

        const cardText = card.textContent.toLowerCase();
        const cardCategory = card.dataset.category;

        const matchesSearch = cardText.includes(searchText);

        const matchesCategory =
            selectedCategory === "all" ||
            selectedCategory === cardCategory;

        if (matchesSearch && matchesCategory) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });
}

if (searchInput) {
    searchInput.addEventListener("input", filterAttractions);
}

if (categoryFilter) {
    categoryFilter.addEventListener("change", filterAttractions);
}


// 2. SAVE AND REMOVE FAVOURITES

let favourites = JSON.parse(
    localStorage.getItem("amsterdamFavourites")
) || [];

function saveFavourites() {
    localStorage.setItem(
        "amsterdamFavourites",
        JSON.stringify(favourites)
    );
}

function updateFavouriteCount() {

    const countElement = document.getElementById("favourite-count");

    if (countElement) {
        countElement.textContent = favourites.length;
    }
}


// 3. ADD FAVOURITE BUTTONS

document.querySelectorAll(".favourite-btn").forEach(function(button) {

    const card = button.closest(".attraction-card");
    const placeName = card.querySelector("h3").textContent;

    function updateButton() {
        const isSaved = favourites.some(function(place) {
            return place.name === placeName;
        });

        button.textContent = isSaved
            ? "Remove from Favourites"
            : "Add to Favourites";
    }

    updateButton();

    button.addEventListener("click", function() {

        const existingPlace = favourites.some(function(place) {
            return place.name === placeName;
        });

        if (existingPlace) {

            favourites = favourites.filter(function(place) {
                return place.name !== placeName;
            });

        } else {

            favourites.push({
                name: placeName,
                description: card.querySelector("p").textContent,
                category: card.dataset.category
            });

        }

        saveFavourites();
        updateButton();
        updateFavouriteCount();

    });

});


// 4. DISPLAY SAVED FAVOURITES

function displayFavourites() {

    const favouritesList = document.getElementById("favourites-list");
    const emptyMessage = document.getElementById("empty-message");

    if (!favouritesList) return;

    updateFavouriteCount();

    favouritesList.querySelectorAll(".saved-place").forEach(function(item) {
        item.remove();
    });

    if (favourites.length === 0) {
        if (emptyMessage) {
            emptyMessage.style.display = "block";
        }
        return;
    }

    if (emptyMessage) {
        emptyMessage.style.display = "none";
    }

    favourites.forEach(function(place) {

        const article = document.createElement("article");
        article.className = "attraction-card saved-place";

        const heading = document.createElement("h3");
        heading.textContent = place.name;

        const description = document.createElement("p");
        description.textContent = place.description;

        const button = document.createElement("button");
        button.textContent = "Remove from Favourites";

        button.addEventListener("click", function() {

            favourites = favourites.filter(function(savedPlace) {
                return savedPlace.name !== place.name;
            });

            saveFavourites();
            displayFavourites();

        });

        article.appendChild(heading);
        article.appendChild(description);
        article.appendChild(button);

        favouritesList.appendChild(article);

    });

}


// 5. CONTACT FORM VALIDATION

const contactForm = document.getElementById("contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();
        const feedback = document.getElementById("form-feedback");

        if (!name || !email || !message) {

            feedback.textContent = "Please complete all required fields.";
            return;

        }

        feedback.textContent =
            "Thank you! Your message has passed the form validation.";

        contactForm.reset();

    });

}


// 6. RUN PAGE FUNCTIONS

displayFavourites();
updateFavouriteCount();


// 5. SHOW AND HIDE ATTRACTION DETAILS

document.querySelectorAll(".details-btn").forEach(function(button) {
    button.addEventListener("click", function() {
        const details = button.nextElementSibling;

        if (details.hidden) {
            details.hidden = false;
            button.textContent = "Hide Details";
        } else {
            details.hidden = true;
            button.textContent = "View Details";
        }
    });
});