// Welcome Alert

window.onload = function () {
    alert("🍔 Welcome to Burger King Website!");
};

// Add To Cart Function

function addToCart(item) {
    alert(item + " added to cart successfully!");
}

// Login Validation

function loginForm() {

    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;

    if (password !== confirmPassword) {
        alert("❌ Passwords do not match!");
        return false;
    }

    alert("✅ Login Successful!");

    return true;
}

// Contact Form Alert

document.addEventListener("DOMContentLoaded", function () {

    let contactForm = document.querySelector(".contact-form");

    if (contactForm) {

        contactForm.addEventListener("submit", function (e) {

            e.preventDefault();

            alert("📩 Thank you! Your message has been submitted.");

            contactForm.reset();

        });

    }

});

// Smooth Scroll

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        document.querySelector(this.getAttribute("href"))
            .scrollIntoView({
                behavior: "smooth"
            });

    });

});

// Simple Fade Animation

const cards = document.querySelectorAll(
    ".burger-card, .offer-card, .store-card, .feature"
);

window.addEventListener("scroll", () => {

    cards.forEach(card => {

        const cardTop = card.getBoundingClientRect().top;

        if (cardTop < window.innerHeight - 100) {

            card.style.opacity = "1";
            card.style.transform = "translateY(0px)";

        }

    });

});

// Initial Style

cards.forEach(card => {

    card.style.opacity = "0";
    card.style.transform = "translateY(40px)";
    card.style.transition = "all 0.6s ease";

});