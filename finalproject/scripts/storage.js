
const STORAGE_KEY = "oilfield-saved-resources";

// Get the resources saved by the visitor.
export function getSavedResources() {
    const savedResources = localStorage.getItem(STORAGE_KEY);

    return savedResources ? JSON.parse(savedResources) : [];
}

// Save a resource.
export function saveResource(resource) {
    const savedResources = getSavedResources();

    const alreadySaved = savedResources.some((saved) => {
        return saved.id === resource.id;
    });

    if (!alreadySaved) {
        savedResources.push(resource);

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(savedResources)
        );
    }
}

// Remove a saved resource.
export function removeSavedResource(resourceId) {
    const savedResources = getSavedResources();

    const updatedResources = savedResources.filter((resource) => {
        return resource.id !== Number(resourceId);
    });

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedResources)
    );
}

// Check whether a resource has already been saved.
export function isResourceSaved(resourceId) {
    const savedResources = getSavedResources();

    return savedResources.some((resource) => {
        return resource.id === Number(resourceId);
    });
}


 
// Display saved resources on the homepage.

// Display saved resources on the homepage.
export function displaySavedResources() {
    const savedContainer = document.querySelector("#saved-resources-list");

    if (!savedContainer) {
        return;
    }

    const savedResources = getSavedResources();

    if (savedResources.length === 0) {
        savedContainer.innerHTML = `
            <p>You have not saved any resources yet.</p>
        `;
        return;
    }

    savedContainer.innerHTML = savedResources.map((resource) => {
        return `
            <article class="resource-card">
                <p class="resource-category">${resource.category}</p>
                <h3>${resource.title}</h3>
                <p>${resource.description}</p>

                <div class="resource-actions">
                    <a href="${resource.link}">Learn more &rarr;</a>

                    <button
                        type="button"
                        class="button button-primary remove-saved-button"
                        data-resource-id="${resource.id}"
                    >
                        Remove
                    </button>
                </div>
            </article>
        `;
    }).join("");

    // Handle clicks on Remove buttons.
    if (savedContainer.dataset.listenerAdded !== "true") {
        savedContainer.addEventListener("click", (event) => {
            const removeButton = event.target.closest(".remove-saved-button");

            if (removeButton) {
                removeSavedResource(removeButton.dataset.resourceId);
                displaySavedResources();
            }
        });

        savedContainer.dataset.listenerAdded = "true";
    }
}

