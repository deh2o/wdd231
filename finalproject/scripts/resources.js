
const resourceContainer = document.querySelector("#featured-resources");

// Get all learning resources from the JSON file.
export async function getResources() {
    try {
        const response = await fetch("data/resources.json");

        if (!response.ok) {
            throw new Error("Could not load learning resources.");
        }

        const resources = await response.json();

        return resources;
    } catch (error) {
        console.error("Error loading resources:", error);
        return [];
    }
}

// Create the HTML for a resource card.

function createResourceCard(resource) {
    return `
        <article class="resource-card">
            <p class="resource-category">${resource.category}</p>
            <h3>${resource.title}</h3>
            <p>${resource.description}</p>

            <div class="resource-actions">
                <button
                    type="button"
                    class="button button-primary details-button"
                    data-resource-id="${resource.id}"
                >
                    View Details
                </button>

                <a href="${resource.link}">Learn more &rarr;</a>
            </div>
        </article>
    `;
}


// Display three resources on the homepage.
export async function displayFeaturedResources() {
    if (!resourceContainer) {
        return;
    }

    const resources = await getResources();

    if (resources.length === 0) {
        resourceContainer.innerHTML = `
            <p>Learning resources are currently unavailable.</p>
        `;
        return;
    }

    const featuredResources = resources.slice(0, 3);

    resourceContainer.innerHTML = featuredResources
        .map(createResourceCard)
        .join("");
}

// Display resources that belong to a particular category.
export async function displayResources(containerId, category) {
    const container = document.querySelector(`#${containerId}`);

    if (!container) {
        return;
    }

    const resources = await getResources();

    if (resources.length === 0) {
        container.innerHTML = `
            <p>Learning resources are currently unavailable.</p>
        `;
        return;
    }

    const categoryResources = resources.filter((resource) => {
        return resource.category === category;
    });

    if (categoryResources.length === 0) {
        container.innerHTML = "<p>No resources found in this category.</p>";
        return;
    }

    container.innerHTML = categoryResources
        .map(createResourceCard)
        .join("");
}
