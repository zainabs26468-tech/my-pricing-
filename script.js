
// Monthly / Yearly Pricing Toggle
const billingToggle = document.getElementById("billing-toggle");

const prices = document.querySelectorAll(".price");
const periods = document.querySelectorAll(".period");

billingToggle.addEventListener("change", function () {

    prices.forEach(function (price) {
        if (billingToggle.checked) {
            price.textContent = price.dataset.yearly;
        } else {
            price.textContent = price.dataset.monthly;
        }
    });

    periods.forEach(function (period) {
        if (billingToggle.checked) {
            period.textContent = "/ year";
        } else {
            period.textContent = "/ month";
        }
    });

});


// Choose Plan Buttons
const chooseButtons = document.querySelectorAll(".choose-btn");

chooseButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const planName = button.closest(".pricing-card")
                               .querySelector("h2").textContent;

        alert("You selected the " + planName + " Plan!");

    });

});


// Pricing Cards Filter
const filterButtons = document.querySelectorAll(".filter-btn");
const pricingCards = document.querySelectorAll(".pricing-card");

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        // Remove active class from all buttons
        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        // Add active class to clicked button
        button.classList.add("active");

        const selectedFilter = button.dataset.filter;

        // Show or hide cards
        pricingCards.forEach(function (card) {

            const cardCategory = card.dataset.category;

            if (selectedFilter === "all" ||
                selectedFilter === cardCategory) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }

        });

    });

});


