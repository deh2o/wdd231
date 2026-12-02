
import {
    displayFeaturedResources,
    displayResources
} from "./resources.js";

import {
    displaySavedResources
} from "./storage.js";

import "./modal.js";

// Display featured resources on the homepage.
displayFeaturedResources();

// Display saved resources on the homepage.
displaySavedResources();

// Display digital skills resources.
displayResources("digital-resources-list", "Digital Skills");

// Display technology career resources.
displayResources("career-resources-list", "Technology Careers");

// Display workplace safety resources.
displayResources("safety-resources-list", "Workplace Safety");

// Update the copyright year.
const currentYear = document.querySelector("#current-year");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}
