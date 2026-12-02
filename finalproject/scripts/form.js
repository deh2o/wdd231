
const submissionDetails = document.querySelector("#submission-details");

// Read the submitted information from the page URL.
const formData = new URLSearchParams(window.location.search);

const name = formData.get("name");
const email = formData.get("email");
const category = formData.get("category");
const message = formData.get("message");

// Display the submitted information safely.
if (submissionDetails) {
    submissionDetails.replaceChildren();

    if (name && email && category && message) {
        const heading = document.createElement("h3");
        heading.textContent = `Thank you, ${name}!`;

        const nameParagraph = document.createElement("p");
        nameParagraph.textContent = `Name: ${name}`;

        const emailParagraph = document.createElement("p");
        emailParagraph.textContent = `Email: ${email}`;

        const categoryParagraph = document.createElement("p");
        categoryParagraph.textContent = `Suggestion Category: ${category}`;

        const messageParagraph = document.createElement("p");
        messageParagraph.textContent = `Message: ${message}`;

        submissionDetails.append(
            heading,
            nameParagraph,
            emailParagraph,
            categoryParagraph,
            messageParagraph
        );
    } else {
        const heading = document.createElement("h3");
        heading.textContent = "No submission details found.";

        const paragraph = document.createElement("p");
        paragraph.textContent =
            "Please return to the homepage and complete the suggestion form.";

        submissionDetails.append(heading, paragraph);
    }
}

// Update the copyright year.
const currentYear = document.querySelector("#current-year");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}
