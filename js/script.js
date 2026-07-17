// ======================================================
// VARIABLES
// ======================================================

// Star rating elements
const stars = document.querySelectorAll("#star-rating i");
const ratingInput = document.getElementById("rating");

// Review modal elements
const reviewButtons = document.querySelectorAll(".review-btn");
const reviewForm = document.getElementById("reviewForm");

// Reviews section elements
const reviewsContainer = document.getElementById("reviewsContainer");
const reviewsHeading = document.getElementById("reviewsHeading");
const viewReviewButtons = document.querySelectorAll(".view-review-btn");

// Track the currently selected rating and movie
let selectedRating = 0;
let currentMovie = "";

// Store reviews submitted by the user
const userReviews = [];

// Default reviews shown when the application loads
const defaultReviews = [
    {
        movie: "SILO",
        name: "John D.",
        rating: 5,
        review: "An incredible sci-fi mystery with amazing world building."
    },
    {
        movie: "SILO",
        name: "Sarah M.",
        rating: 4,
        review: "Great cast and suspense. Every episode leaves you wanting more."
    },
    {
        movie: "FROM",
        name: "Michael R.",
        rating: 5,
        review: "One of the creepiest mystery shows I've ever watched."
    },
    {
        movie: "FROM",
        name: "Ashley K.",
        rating: 4,
        review: "The mystery keeps getting better every season."
    },
    {
        movie: "House of the Dragon",
        name: "Emily T.",
        rating: 5,
        review: "Outstanding visuals and an epic story worthy of the Game of Thrones universe."
    },
    {
        movie: "House of the Dragon",
        name: "Daniel P.",
        rating: 4,
        review: "Excellent performances and great character development."
    },
    {
        movie: "Obsession",
        name: "Alex W.",
        rating: 3,
        review: "Interesting psychological thriller, although it felt slow at times."
    }
];

// ======================================================
// HELPER FUNCTIONS
// ======================================================

// Returns both the default reviews and user-submitted reviews
function getReviews() {
    return [...defaultReviews, ...userReviews];
}

// ======================================================
// STAR RATING FUNCTIONS
// ======================================================

// Fill or empty stars based on the selected rating
function updateStars(rating) {

    stars.forEach(star => {

        if (Number(star.dataset.rating) <= rating) {
            star.classList.remove("bi-star");
            star.classList.add("bi-star-fill");
        } else {
            star.classList.remove("bi-star-fill");
            star.classList.add("bi-star");
        }

    });

}

// Handle star click and hover events
stars.forEach(star => {

    // Save the selected rating
    star.addEventListener("click", function () {

        selectedRating = Number(this.dataset.rating);
        ratingInput.value = selectedRating;

        updateStars(selectedRating);

    });

    // Preview stars while hovering
    star.addEventListener("mouseover", function () {

        updateStars(Number(this.dataset.rating));

    });

});

// Restore the selected rating after the mouse leaves
document.getElementById("star-rating")
    .addEventListener("mouseleave", function () {

        updateStars(selectedRating);

    });

// ======================================================
// DISPLAY REVIEWS
// ======================================================

// Display reviews for the selected movie
function displayReviews(movie) {

    // Get only the reviews for the selected movie
    const movieReviews = getReviews().filter(review => review.movie === movie);

    // Update the reviews heading
    reviewsHeading.textContent = `Reviews for ${movie}`;

    // Clear previous reviews
    reviewsContainer.innerHTML = "";

    // Display a message if no reviews exist
    if (movieReviews.length === 0) {

        reviewsContainer.innerHTML = `
            <div class="alert alert-info">
                No reviews for <strong>${movie}</strong> yet. Be the first to review it!
            </div>
        `;

        return;
    }

    // Calculate the average rating
    const totalRating = movieReviews.reduce((total, review) => {
        return total + review.rating;
    }, 0);

    const averageRating = totalRating / movieReviews.length;
    const average = averageRating.toFixed(1);

    // Generate average rating stars
    const fullStars = Math.round(averageRating);

    const averageStars =
        "★".repeat(fullStars) +
        "☆".repeat(5 - fullStars);

    // Display summary card
    reviewsContainer.innerHTML = `
        <div class="card mb-4 bg-light text-dark">
            <div class="card-body text-center">

                <h4>${averageStars}</h4>

                <h5>${average} / 5</h5>

                <p>${movieReviews.length} Review${movieReviews.length > 1 ? "s" : ""}</p>

            </div>
        </div>
    `;

    // Display each individual review
    movieReviews.forEach(review => {

        reviewsContainer.innerHTML += `
            <div class="card mb-3">
                <div class="card-body">

                    <p class="text-warning fs-5">
                        ${"★".repeat(review.rating)}
                        ${"☆".repeat(5 - review.rating)}
                    </p>

                    <h6 class="card-subtitle mb-2 text-muted">
                        Reviewed by ${review.name}
                    </h6>

                    <p class="card-text">
                        ${review.review}
                    </p>

                </div>
            </div>
        `;

    });

}

// ======================================================
// RATE & REVIEW BUTTONS
// ======================================================

// Open the modal and remember which movie is being reviewed
reviewButtons.forEach(button => {

    button.addEventListener("click", function () {

        currentMovie = this.dataset.movie;

        document.getElementById("reviewModalLabel").textContent =
            `Review: ${currentMovie}`;

    });

});

// ======================================================
// FORM SUBMISSION
// ======================================================

reviewForm.addEventListener("submit", function (event) {

    event.preventDefault();

    // Get user input
    const name = document.getElementById("name").value.trim();
    const review = document.getElementById("review").value.trim();

    // Validate form fields
    if (name === "") {
        alert("Please enter your name.");
        return;
    }

    if (selectedRating === 0) {
        alert("Please select a rating.");
        return;
    }

    if (review === "") {
        alert("Please write a review.");
        return;
    }

    // Create the review object
    const newReview = {
        movie: currentMovie,
        name: name,
        rating: selectedRating,
        review: review
    };

    // Save the review
    userReviews.push(newReview);

    // Refresh the review list
    displayReviews(currentMovie);

    // Smoothly scroll to the reviews section
    reviewsHeading.scrollIntoView({
        behavior: "smooth"
    });

    // Reset the form
    reviewForm.reset();
    selectedRating = 0;
    ratingInput.value = "";
    updateStars(0);

    // Close the modal
    bootstrap.Modal.getInstance(
        document.getElementById("reviewModal")
    ).hide();

});

// ======================================================
// VIEW REVIEWS BUTTONS
// ======================================================

// Display reviews for the selected movie
viewReviewButtons.forEach(button => {

    button.addEventListener("click", function () {

        const movie = this.dataset.movie;

        displayReviews(movie);

        // Smoothly scroll to the reviews section
        reviewsHeading.scrollIntoView({
            behavior: "smooth"
        });

    });

});